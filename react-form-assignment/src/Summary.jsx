import { useLocation, useNavigate } from "react-router-dom";

export default function Summary() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state;

  if (!data) {
    return (
      <div className="page-wrapper">
        <div className="card">
          <h1 className="title">No Data</h1>
          <p className="subtitle">
            No form data found. Please fill the form again.
          </p>
          <button className="primary-btn" onClick={() => navigate("/")}>
            Back to Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="card">
        <h1 className="title">Form Details</h1>
        <p className="subtitle">Submitted information:</p>

        <div className="summary-grid">
          <div className="summary-row">
            <span className="summary-label">First Name</span>
            <span className="summary-value">{data.firstName}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Last Name</span>
            <span className="summary-value">{data.lastName}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Username</span>
            <span className="summary-value">{data.username}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Email</span>
            <span className="summary-value">{data.email}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Phone</span>
            <span className="summary-value">
              {data.countryCode} {data.phone}
            </span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Country</span>
            <span className="summary-value">{data.country}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">City</span>
            <span className="summary-value">{data.city}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">PAN</span>
            <span className="summary-value">{data.pan}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Aadhaar</span>
            <span className="summary-value">{data.aadhaar}</span>
          </div>
        </div>

        <button className="primary-btn" onClick={() => navigate("/")}>
          Fill Again
        </button>
      </div>
    </div>
  );
}
