import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  getAllCaretakers,
  createCaretaker,
  updateCaretaker,
  deleteCaretaker,
} from "../services/caretakerService";
import { readError } from "../api/api";
import Message from "../components/Message";

const emptyForm = { firstName: "", lastName: "", phone: "" };

function CaretakerPage() {
  const [caretakers, setCaretakers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const loadCaretakers = () => {
    setLoading(true);
    getAllCaretakers()
      .then((res) => setCaretakers(res.data))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCaretakers();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const request = editingId ? updateCaretaker(editingId, form) : createCaretaker(form);
    request
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        resetForm();
        loadCaretakers();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({ firstName: p.firstName, lastName: p.lastName, phone: p.phone });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this caretaker?")) return;
    deleteCaretaker(id)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadCaretakers();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  };

  return (
    <div>
      <h2>Caretakers</h2>
      <Message message={message} />

      <form onSubmit={handleSubmit} className="form">
        <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} required />
        <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
        <button type="submit">{editingId ? "Update" : "Save"}</button>
        {editingId && (
          <button type="button" className="secondary" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Phone</th>
              <th>Building</th>
              <th>Maintenance skills</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {caretakers.map((p) => (
              <tr key={p.id}>
                <td>
                  <Link to={"/caretakers/" + p.id}>{p.firstName}</Link>
                </td>
                <td>{p.lastName}</td>
                <td>{p.phone}</td>
                <td>{p.building ? p.building.buildingNumber : "-"}</td>
                <td>{(p.maintenanceSkills || []).map((c) => c.name).join(", ")}</td>
                <td>
                  <button onClick={() => handleEdit(p)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(p.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CaretakerPage;

