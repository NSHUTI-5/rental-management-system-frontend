 import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  getAllTenants,
  createTenant,
  updateTenant,
  deleteTenant,
  searchTenantsByLastName,
} from "../services/tenantService";
import { readError } from "../api/api";
import Message from "../components/Message";

const emptyForm = { firstName: "", lastName: "", tenantCode: "", phone: "", occupation: "" };

function TenantPage() {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState("");

  const loadTenants = () => {
    setLoading(true);
    getAllTenants()
      .then((res) => setTenants(res.data))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadTenants();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const request = editingId ? updateTenant(editingId, form) : createTenant(form);
    request
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        resetForm();
        loadTenants();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  };

  const handleEdit = (t) => {
    setEditingId(t.id);
    setForm({
      firstName: t.firstName,
      lastName: t.lastName,
      tenantCode: t.tenantCode,
      phone: t.phone,
      occupation: t.occupation,
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this tenant?")) return;
    deleteTenant(id)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadTenants();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  };

  const handleSearch = () => {
    setLoading(true);
    searchTenantsByLastName(searchText)
      .then((res) => setTenants(res.data))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(() => setLoading(false));
  };

  const handleShowAll = () => {
    setSearchText("");
    loadTenants();
  };

  return (
    <div>
      <h2>Tenants</h2>
      <Message message={message} />

      <form onSubmit={handleSubmit} className="form">
        <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} required />
        <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} required />
        <input name="tenantCode" placeholder="Tenant code (TN-0147)" value={form.tenantCode} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
        <input name="occupation" placeholder="Occupation" value={form.occupation} onChange={handleChange} required />
        <button type="submit">{editingId ? "Update" : "Save"}</button>
        {editingId && (
          <button type="button" className="secondary" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <div className="toolbar">
        <input
          placeholder="Search by lastName"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button className="secondary" onClick={handleShowAll}>
          Show all
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : tenants.length === 0 ? (
        <p>No tenant found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Tenant code</th>
              <th>Phone</th>
              <th>Occupation</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map((t) => (
              <tr key={t.id}>
                <td>{t.firstName}</td>
                <td>{t.lastName}</td>
                <td>{t.tenantCode}</td>
                <td>{t.phone}</td>
                <td>{t.occupation}</td>
                <td>
                  <button onClick={() => handleEdit(t)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(t.id)}>
                    Delete
                  </button>
                  <Link className="btn-link" to={"/tenants/" + t.tenantCode + "/rent-payments"}>
                    History
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TenantPage;

