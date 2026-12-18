import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getRentPaymentsOfTenant, deleteRentPayment } from "../services/rentPaymentService";
import { readError } from "../api/api";
import Message from "../components/Message";

function TenantHistoryPage() {
  const { tenantCode } = useParams();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  const loadPayments = () => {
    setLoading(true);
    getRentPaymentsOfTenant(tenantCode)
      .then((res) => setPayments(res.data))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPayments();
  }, [tenantCode]);

  const handleDelete = (id) => {
    if (!window.confirm("Delete this rent payment?")) return;
    deleteRentPayment(id)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadPayments();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  };

  return (
    <div>
      <h2>Rent payments of tenant {tenantCode}</h2>
      <Message message={message} />

      {loading ? (
        <p>Loading...</p>
      ) : payments.length === 0 ? (
        <p>No rent payment yet</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Paid date</th><th>Period</th><th>Note</th><th>Amount</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td>{p.paidDate}</td>
                <td>{p.period}</td>
                <td>{p.note}</td>
                <td>{p.amount}</td>
                <td><button className="danger" onClick={() => handleDelete(p.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p><Link to="/tenants">Back to tenants</Link></p>
    </div>
  );
}

export default TenantHistoryPage;

