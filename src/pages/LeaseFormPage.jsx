import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { createLease } from "../services/leaseService";
import { getAllTenants } from "../services/tenantService";
import { getAllCaretakers } from "../services/caretakerService";
import { readError } from "../api/api";
import Message from "../components/Message";

const emptyForm = { tenantId: "", caretakerId: "", startDate: "", monthlyRent: "", unitLabel: "" };

function LeaseFormPage() {
  const navigate = useNavigate();
  const [tenants, setTenants] = useState([]);
  const [caretakers, setCaretakers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    getAllTenants().then((res) => setTenants(res.data)).catch(() => {});
    getAllCaretakers().then((res) => setCaretakers(res.data)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = {
      startDate: form.startDate,
      monthlyRent: Number(form.monthlyRent),
      unitLabel: form.unitLabel,
      tenant: { id: form.tenantId },
      caretaker: { id: form.caretakerId },
    };
    createLease(body)
      .then((res) => navigate("/leases", { state: { message: { text: res.data, ok: true } } }))
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  };

  return (
    <div>
      <h2>New lease</h2>
      <Message message={message} />

      <form onSubmit={handleSubmit} className="form form-column">
        <label>
          Tenant
          <select name="tenantId" value={form.tenantId} onChange={handleChange} required>
            <option value="">-- Choose a tenant --</option>
            {tenants.map((t) => (
              <option key={t.id} value={t.id}>{t.firstName} {t.lastName} ({t.tenantCode})</option>
            ))}
          </select>
        </label>
        <label>
          Caretaker
          <select name="caretakerId" value={form.caretakerId} onChange={handleChange} required>
            <option value="">-- Choose a caretaker --</option>
            {caretakers.map((p) => (
              <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>
            ))}
          </select>
        </label>
        <label>
          Start date
          <input type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
        </label>
        <label>
          Monthly rent
          <input type="number" name="monthlyRent" value={form.monthlyRent} onChange={handleChange} required />
        </label>
        <label>
          Unit label
          <input name="unitLabel" value={form.unitLabel} onChange={handleChange} required />
        </label>
        <div>
          <button type="submit">Save</button>
          <Link className="btn-link" to="/leases">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

export default LeaseFormPage;

