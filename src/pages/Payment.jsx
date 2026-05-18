import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSdkContext } from "../hooks/useSdkContext";
import { useSession } from "../context/SessionContext";
import { callGetScore } from "../utils/api";

export default function Payment() {
  useSdkContext("payment_screen");
  const navigate = useNavigate();
  const { csid, initDone } = useSession();

  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState(null);
  const [scoreResult, setScoreResult] = useState(null);

  async function handlePayment(e) {
    e.preventDefault();
    if (!recipient.trim() || !amount) return;

    if (!initDone) {
      setStatus({ type: "error", msg: "Session not initialised — please login first." });
      return;
    }

    setStatus({ type: "loading", msg: "Requesting risk score…" });
    setScoreResult(null);

    try {
      const res = await callGetScore(csid);
      setScoreResult(res);
      setStatus({ type: "success", msg: "Payment authorised — score received." });
    } catch (err) {
      setStatus({ type: "error", msg: `Score request failed: ${err.message}` });
    }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="page-header">
          <button className="btn-back" onClick={() => navigate("/account")}>← Back</button>
          <h2>Make Payment</h2>
        </div>

        {!initDone && (
          <div className="status status-error">
            getScore is blocked — init (login) must complete first.
          </div>
        )}

        <form onSubmit={handlePayment} className="form">
          <div className="field">
            <label htmlFor="recipient">Recipient Account</label>
            <input
              id="recipient"
              type="text"
              placeholder="e.g. ACCT-9934"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="amount">Amount ($)</label>
            <input
              id="amount"
              type="number"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {status && (
            <div className={`status status-${status.type}`}>{status.msg}</div>
          )}

          {scoreResult && (
            <div className="score-response">
              <p className="score-label">API Response (getScore)</p>
              <pre>{JSON.stringify(scoreResult, null, 2)}</pre>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={!initDone || status?.type === "loading"}
          >
            {status?.type === "loading" ? "Processing…" : "Confirm Payment"}
          </button>
        </form>
      </div>
    </div>
  );
}
