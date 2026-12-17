import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import {
  getCaretakerById,
  addMaintenanceSkillToCaretaker,
  changeCaretakerBuilding,
} from "../services/caretakerService";
import { getTenantsOfCaretaker } from "../services/tenantService";
import { getAllMaintenanceSkills } from "../services/maintenanceSkillService";
import { getFreeBuildings } from "../services/buildingService";
import { readError } from "../api/api";
import Message from "../components/Message";

function CaretakerDetailPage() {
  const { id } = useParams();
  const [caretaker, setCaretaker] = useState(null);
  const [tenants, setTenants] = useState([]);
  const [skills, setSkills] = useState([]);
  const [freeBuildings, setFreeBuildings] = useState([]);
  const [chosenSkillId, setChosenSkillId] = useState("");
  const [chosenNumber, setChosenNumber] = useState("");
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadCaretaker = () => {
    getCaretakerById(id)
      .then((res) => {
        setCaretaker(res.data);
        return getTenantsOfCaretaker(id).then((r) => setTenants(r.data));
      })
      .catch((err) => {
        setCaretaker(null);
        setMessage({ text: readError(err), ok: false });
      })
      .finally(() => setLoading(false));
  };

  const loadDropdowns = () => {
    getAllMaintenanceSkills().then((res) => setSkills(res.data)).catch(() => {});
    getFreeBuildings().then((res) => setFreeBuildings(res.data)).catch(() => {});
  };

  useEffect(() => {
    loadCaretaker();
    loadDropdowns();
  }, [id]);

  const handleAddSkill = () => {
    if (!chosenSkillId) return;
    addMaintenanceSkillToCaretaker(id, chosenSkillId)
      .then((res) => setMessage({ text: res.data, ok: true }))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(loadCaretaker);
  };

  const handleChangeBuilding = () => {
    if (!chosenNumber) return;
    changeCaretakerBuilding(id, chosenNumber)
      .then((res) => setMessage({ text: res.data, ok: true }))
      .catch((err) => setMessage({ text: readError(err), ok: false }))
      .finally(() => {
        loadCaretaker();
        loadDropdowns();
      });
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Caretaker</h2>
      <Message message={message} />

      {caretaker && (
        <div>
          <p><strong>Name:</strong> {caretaker.firstName} {caretaker.lastName}</p>
          <p><strong>Phone:</strong> {caretaker.phone}</p>
          <p>
            <strong>Building:</strong>{" "}
            {caretaker.building ? caretaker.building.buildingNumber + " - " + caretaker.building.name : "-"}
          </p>
          <p>
            <strong>Maintenance skills:</strong>{" "}
            {(caretaker.maintenanceSkills || []).map((c) => c.name).join(", ") || "-"}
          </p>

          <div className="toolbar">
            <select value={chosenSkillId} onChange={(e) => setChosenSkillId(e.target.value)}>
              <option value="">-- Choose a maintenance skill --</option>
              {skills.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <button onClick={handleAddSkill}>Add maintenance skill</button>
          </div>

          <div className="toolbar">
            <select value={chosenNumber} onChange={(e) => setChosenNumber(e.target.value)}>
              <option value="">-- Choose a free building --</option>
              {freeBuildings.map((b) => (
                <option key={b.id} value={b.buildingNumber}>{b.buildingNumber} - {b.name}</option>
              ))}
            </select>
            <button onClick={handleChangeBuilding}>Change building</button>
          </div>

          <h3>Tenants of this caretaker</h3>
          {tenants.length === 0 ? (
            <p>No tenant yet</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>First name</th><th>Last name</th><th>Tenant code</th><th>Phone</th>
                </tr>
              </thead>
              <tbody>
                {tenants.map((t) => (
                  <tr key={t.id}>
                    <td>{t.firstName}</td><td>{t.lastName}</td><td>{t.tenantCode}</td><td>{t.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      <p><Link to="/caretakers">Back to caretakers</Link></p>
    </div>
  );
}

export default CaretakerDetailPage;
