import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSdkContext } from "../hooks/useSdkContext";
import { useSession } from "../context/SessionContext";
import { callInit } from "../utils/api";

export default function Login() {
  useSdkContext("login_screen");
  const navigate = useNavigate();
  const { startSession, markInitDone } = useSession();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState(null); // { type: "loading"|"success"|"error", msg }

  async function handleLogin(e) {
    e.preventDefault();
    if (!username.trim()) return;

    setStatus({ type: "loading", msg: "Authenticating…" });

    // 1. Start session: generates CSID, calls cdApi.setCustomerSessionId
    const csid = startSession(username.trim());

    // 2. Fire init API call with the new CSID
    try {
      const res = await callInit(csid);
      markInitDone();
      setStatus({ type: "success", msg: `Login successful — attempt: ${res.attempt ?? res.id ?? "ok"}` });
      setTimeout(() => navigate("/account"), 800);
    } catch (err) {
      setStatus({ type: "error", msg: `API error: ${err.message}` });
    }
  }

  return (
    <div className="page">
      <div className="card">
        <h2>Sign In</h2>
        <p className="subtitle">Enter any credentials to simulate login</p>

        <form onSubmit={handleLogin} className="form">
          <div className="field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="e.g. john.doe"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="off"
            />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="any value"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {status && (
            <div className={`status status-${status.type}`}>{status.msg}</div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={status?.type === "loading"}
          >
            {status?.type === "loading" ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
