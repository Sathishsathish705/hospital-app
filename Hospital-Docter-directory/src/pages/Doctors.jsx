import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import DoctorForm from "../components/DoctorForm";
import './register.css';
function Doctors() {
  const { isDoctor } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadDoctors = async () => {
    try {
      const { data } = await api.get("/doctors");
      setDoctors(data);
      setError("");
    } catch {
      setError("Could not load doctors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const handleSave = async (doctor) => {
    try {
      if (editing) {
        await api.put(`/doctors/${editing.id}`, doctor);
      } else {
        await api.post("/doctors", doctor);
      }
      setEditing(null);
      await loadDoctors();
      return true;
    } catch (err) {
      setError(err.response?.status === 403 ? "Only doctors can do this" : "Save failed");
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this doctor?")) return;
    try {
      await api.delete(`/doctors/${id}`);
      await loadDoctors();
    } catch (err) {
      setError(err.response?.status === 403 ? "Only doctors can do this" : "Delete failed");
    }
  };

  return (
    <div id="main">
      <h2>Doctors</h2>
      {error && <p className="error">{error}</p>}

      {isDoctor && (
        <DoctorForm
          key={editing?.id ?? "new"}
          initial={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading ? (
        <p>Loading...</p>
      ) : doctors.length === 0 ? (
        <p>No doctors yet.</p>
      ) : (
        <table id="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialization</th>
              <th>Availabledays</th>
              <th>Phone</th>
              {isDoctor && <th>Actions</th>}
            </tr>
          </thead>
          <tbody >
            {doctors.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.specialization}</td>
                <td>{s.availabledays}</td>
                <td>{s.phone}</td>
                {isDoctor && (
                  <td id="row">
                    <button  id="edit" className="secondary" onClick={() => setEditing(s)}>Edit</button>
                    <button id="delete" className="danger" onClick={() => handleDelete(s.id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Doctors