import { useEffect, useState } from "react";
import {
  getAllMaintenanceSkills,
  createMaintenanceSkill,
  updateMaintenanceSkill,
  deleteMaintenanceSkill,
} from "../services/maintenanceSkillService";
import { readError } from "../api/api";
import Message from "../components/Message";

function MaintenanceSkillPage() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState({ name: "" });
  const [editingId, setEditingId] = useState(null);

  const loadSkills = () => {
    setLoading(true);
    getAllMaintenanceSkills()
      .then((res) => setSkills(res.data))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm({ name: "" });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const request = editingId
      ? updateMaintenanceSkill(editingId, form)
      : createMaintenanceSkill(form);

    request
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        resetForm();
        loadSkills();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  };

  const handleEdit = (skill) => {
    setEditingId(skill.id);
    setForm({ name: skill.name });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this maintenance skill?")) return;
    deleteMaintenanceSkill(id)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadSkills();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  };

  return (
    <div>
      <h2>Maintenance skills</h2>
      <Message message={message} />

      <form onSubmit={handleSubmit} className="form">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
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
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>
                  <button onClick={() => handleEdit(s)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(s.id)}>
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

export default MaintenanceSkillPage;