import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import {
  getAllLeases,
  getLeasesByStatus,
  updateLeaseStatus,
  deleteLease,
} from "../services/leaseService";
import { readError } from "../api/api";
import Message from "../components/Message";

const STATUS_COLORS = {
  APPLIED: "orange",
  APPROVED: "deepskyblue",
  SIGNED: "lightgreen",
  REJECTED: "tomato",
};

const NEXT_STATUSES = {
  APPLIED: ["APPROVED", "REJECTED"],
  APPROVED: ["SIGNED", "REJECTED"],
  SIGNED: [],
  REJECTED: [],
};

function LeasePage() {
  const location = useLocation();
  const [leases, setLeases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(location.state?.message || null);
  const [status, setStatus] = useState("All");

  const loadLeases = () => {
    setLoading(true);
    const request = status === "All" ? getAllLeases() : getLeasesByStatus(status);
    request
      .then((res) => setLeases(res.data))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadLeases();
  }, [status]);

  const handleStatus = (id, newStatus) => {
    updateLeaseStatus(id, newStatus)
      .then((res) => setMessage({ text: res.data, ok: true }))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(loadLeases);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this lease?")) return;
    deleteLease(id)
      .then((res) => setMessage({ text: res.data, ok: true }))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(loadLeases);
  };

  return (
    <div>
      <h2>Leases</h2>
      <Message message={message} />

      <div className="toolbar">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="All">All</option>
          <option value="APPLIED">APPLIED</option>
          <option value="APPROVED">APPROVED</option>
          <option value="SIGNED">SIGNED</option>
          <option value="REJECTED">REJECTED</option>
        </select>
        <Link className="btn-link" to="/leases/new">+ New lease</Link>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : leases.length === 0 ? (
        <p>No lease found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Start date</th>
              <th>Tenant</th>
              <th>Caretaker</th>
              <th>Monthly rent</th>
              <th>Unit</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leases.map((e) => (
              <tr key={e.id}>
                <td><Link to={"/leases/" + e.id}>{e.startDate}</Link></td>
                <td>{e.tenant ? e.tenant.firstName : "-"}</td>
                <td>{e.caretaker ? e.caretaker.firstName : "-"}</td>
                <td>{e.monthlyRent}</td>
                <td>{e.unitLabel}</td>
                <td style={{ color: STATUS_COLORS[e.status], fontWeight: "bold" }}>{e.status}</td>
                <td>
                  {(NEXT_STATUSES[e.status] || []).map((s) => (
                    <button key={s} onClick={() => handleStatus(e.id, s)}>{s}</button>
                  ))}
                  <button className="danger" onClick={() => handleDelete(e.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default LeasePage;
