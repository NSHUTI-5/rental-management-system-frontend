import { useEffect, useState } from "react";
import {
  getAllBuildings,
  getFreeBuildings,
  createBuilding,
  updateBuilding,
  deleteBuilding,
} from "../services/buildingService";
import { readError } from "../api/api";
import Message from "../components/Message";

function BuildingPage() {
  const [buildings, setBuildings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState({ buildingNumber: "", name: "" });
  const [editingId, setEditingId] = useState(null);
  const [showFree, setShowFree] = useState(false);

  const loadBuildings = (free = showFree) => {
    setLoading(true);
    const request = free ? getFreeBuildings() : getAllBuildings();
    request
      .then((res) => setBuildings(res.data))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadBuildings(false);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm({ buildingNumber: "", name: "" });
    setEditingId(null);
  };

  const showList = (free) => {
    setShowFree(free);
    loadBuildings(free);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { buildingNumber: Number(form.buildingNumber), name: form.name };
    const request = editingId ? updateBuilding(editingId, data) : createBuilding(data);
    request
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        resetForm();
        loadBuildings();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  };

  const handleEdit = (b) => {
    setEditingId(b.id);
    setForm({ buildingNumber: b.buildingNumber, name: b.name });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this building?")) return;
    deleteBuilding(id)
      .then((res) => {
        setMessage({ text: res.data, ok: true });
        loadBuildings();
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  };

  return (
    <div>
      <h2>Buildings</h2>
      <Message message={message} />

      <form onSubmit={handleSubmit} className="form">
        <input
          type="number"
          name="buildingNumber"
          placeholder="Building number"
          value={form.buildingNumber}
          onChange={handleChange}
          required
        />
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <button type="submit">{editingId ? "Update" : "Save"}</button>
        {editingId && (
          <button type="button" className="secondary" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <div className="toolbar">
        <button className={!showFree ? "" : "secondary"} onClick={() => showList(false)}>
          All buildings
        </button>
        <button className={showFree ? "" : "secondary"} onClick={() => showList(true)}>
          Free buildings
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Number</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {buildings.map((b) => (
              <tr key={b.id}>
                <td>{b.buildingNumber}</td>
                <td>{b.name}</td>
                <td>
                  <button onClick={() => handleEdit(b)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(b.id)}>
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

export default BuildingPage;

