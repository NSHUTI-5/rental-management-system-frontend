import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getLeaseById } from "../services/leaseService";
import { createRentPayment } from "../services/rentPaymentService";
import { readError } from "../api/api";
import Message from "../components/Message";

const emptyForm = { period: "", note: "", amount: "" };

function LeaseDetailPage() {
  const { id } = useParams();
  const [lease, setLease] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLeaseById(id)
      .then((res) => setLease(res.data))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    createRentPayment(id, {
      period: form.period,
      note: form.note,
      amount: Number(form.amount),
    })
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        setForm(emptyForm);
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Lease</h2>
      <Message message={message} />

      {lease && (
        <div>
          <p><strong>Start date:</strong> {lease.startDate}</p>
          <p><strong>Tenant:</strong> {lease.tenant ? lease.tenant.firstName + " " + lease.tenant.lastName : "-"}</p>
          <p><strong>Caretaker:</strong> {lease.caretaker ? lease.caretaker.firstName + " " + lease.caretaker.lastName : "-"}</p>
          <p><strong>Unit:</strong> {lease.unitLabel} &nbsp; <strong>Monthly rent:</strong> {lease.monthlyRent}</p>
          <p><strong>Status:</strong> {lease.status}</p>

          <h3>Add a rent payment</h3>
          {lease.status === "SIGNED" ? (
            <form onSubmit={handleSubmit} className="form">
              <input name="period" placeholder="Period (October 2026)" value={form.period} onChange={handleChange} required />
              <input name="note" placeholder="Note" value={form.note} onChange={handleChange} required />
              <input type="number" name="amount" placeholder="Amount" value={form.amount} onChange={handleChange} required />
              <button type="submit">Save</button>
            </form>
          ) : (
            <p>Rent payments are only for SIGNED leases</p>
          )}

          {lease.tenant && (
            <p>
              <Link to={"/tenants/" + lease.tenant.tenantCode + "/rent-payments"}>
                See all the rent payments of this tenant
              </Link>
            </p>
          )}
        </div>
      )}

      <p><Link to="/leases">Back to leases</Link></p>
    </div>
  );
}

export default LeaseDetailPage;

