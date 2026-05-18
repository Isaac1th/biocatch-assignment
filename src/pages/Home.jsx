import { useNavigate } from "react-router-dom";
import { useSdkContext } from "../hooks/useSdkContext";

export default function Home() {
  useSdkContext("home_screen");
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="card">
        <h1 className="logo">SecureBank</h1>
        <p className="subtitle">Welcome to your digital banking portal</p>
        <div className="features">
          <div className="feature">
            <span className="feature-icon">🔒</span>
            <span>Secure &amp; Encrypted</span>
          </div>
          <div className="feature">
            <span className="feature-icon">⚡</span>
            <span>Instant Transfers</span>
          </div>
          <div className="feature">
            <span className="feature-icon">📊</span>
            <span>Real-time Analytics</span>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/login")}>
          Get Started
        </button>
      </div>
    </div>
  );
}
