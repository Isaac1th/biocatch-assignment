import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSdkContext } from "../hooks/useSdkContext";
import { useSession } from "../context/SessionContext";

export default function Logout() {
  useSdkContext("logout_screen");
  const navigate = useNavigate();
  const { endSession } = useSession();

  function handleConfirm() {
    // Clear session; new CSID will be generated on next login
    endSession();
    navigate("/login");
  }

  return (
    <div className="page">
      <div className="card narrow">
        <h2>Sign Out</h2>
        <p className="subtitle">
          Logging out will end your current session. A new Session ID will be
          assigned on your next login.
        </p>
        <div className="actions">
          <button className="btn btn-danger" onClick={handleConfirm}>
            Confirm Logout
          </button>
          <button className="btn btn-secondary" onClick={() => navigate("/account")}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
