import { useNavigate } from "react-router-dom";
import { useSdkContext } from "../hooks/useSdkContext";
import { useSession } from "../context/SessionContext";

const MOCK_ACCOUNTS = [
  { id: "CHK-4821", label: "Checking Account", balance: "$12,480.55", change: "+$240.00" },
  { id: "SAV-0093", label: "Savings Account", balance: "$48,200.00", change: "+$120.00" },
  { id: "INV-2210", label: "Investment Portfolio", balance: "$92,000.00", change: "+$1,840.00" },
];

export default function AccountOverview() {
  useSdkContext("account_overview_screen");
  const navigate = useNavigate();
  const { username, csid } = useSession();

  return (
    <div className="page">
      <div className="card wide">
        <div className="page-header">
          <h2>Account Overview</h2>
          <span className="user-badge">{username}</span>
        </div>

        <div className="csid-banner">
          <span className="csid-label">Session ID (CSID)</span>
          <code className="csid-value">{csid}</code>
        </div>

        <div className="accounts">
          {MOCK_ACCOUNTS.map((acc) => (
            <div key={acc.id} className="account-row">
              <div className="account-info">
                <span className="account-label">{acc.label}</span>
                <span className="account-id">{acc.id}</span>
              </div>
              <div className="account-right">
                <span className="account-balance">{acc.balance}</span>
                <span className="account-change positive">{acc.change}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="actions">
          <button className="btn btn-primary" onClick={() => navigate("/payment")}>
            Make Payment
          </button>
          <button className="btn btn-secondary" onClick={() => navigate("/logout")}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
