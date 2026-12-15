import { useState } from "react";
import './nav.css';
const emptyForm = { name: "", specialization: "", availabledays: "", phone: "" };

function DoctorForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? { name: initial.name, specialization: initial.specialization, availabledays: initial.availabledays, phone: initial.phone }
      : emptyForm
  );

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSave(form);
    if (ok && !initial) setForm(emptyForm); 
  };

  return (
    <div id="add">
    <form className="card doctor-form" onSubmit={handleSubmit}>
      <h3>{initial ? `Edit doctor #${initial.id}` : "Add doctor"}</h3>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="specialization" type="text" placeholder="Specialization" value={form.specialization} onChange={handleChange} required />
      <input name="availabledays" placeholder="Availabledays" value={form.availabledays} onChange={handleChange} required />
      <input name="phone" type="tel" placeholder="Phone" value={form.phone} onChange={handleChange} required />
      <div className="row">
        <button type="submit">{initial ? "Update" : "Add"}</button>
        {initial && (
          <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
    </div>
  );
}

export default DoctorForm