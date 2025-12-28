import React, { useState, useCallback } from "react";
import FleetCard from "../components/FleetCard";

const Admin = () => {
  const [form, setForm] = useState({
    regNo: "",
    category: "",
    driver: "",
    status: "",
  });

  const [fleets, setFleets] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addFleet = () => {
    const { regNo, category, driver, status } = form;

    if (!regNo || !category || !driver || !status) {
      alert("All fields required");
      return;
    }

    setFleets([...fleets, { id: Date.now(), ...form }]);
    setForm({ regNo: "", category: "", driver: "", status: "" });
  };

  const updateDriver = useCallback((id) => {
    const newDriver = prompt("Enter new driver name");
    if (!newDriver || !newDriver.trim()) return;

    setFleets((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, driver: newDriver } : f
      )
    );
  }, []);

  const toggleStatus = useCallback((id) => {
    setFleets((prev) =>
      prev.map((f) =>
        f.id === id
          ? {
              ...f,
              status: f.status === "Available" ? "Unavailable" : "Available",
            }
          : f
      )
    );
  }, []);

  const deleteFleet = useCallback((id) => {
    if (window.confirm("Are you sure?")) {
      setFleets((prev) => prev.filter((f) => f.id !== id));
    }
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <div>
        <h3>Add Fleet</h3>
        <input name="regNo" placeholder="Vehicle Reg No" value={form.regNo} onChange={handleChange} />
        <input name="driver" placeholder="Driver Name" value={form.driver} onChange={handleChange} />

        <select name="category" value={form.category} onChange={handleChange}>
          <option value="">Select Category</option>
          <option>Auto</option>
          <option>Car</option>
          <option>Truck</option>
          <option>Bus</option>
        </select>

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="">Select Status</option>
          <option>Available</option>
          <option>Unavailable</option>
        </select>

        <button onClick={addFleet}>Add Fleet</button>
      </div>

      <hr />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
        {fleets.map((fleet) => (
          <FleetCard
            key={fleet.id}
            fleet={fleet}
            onUpdateDriver={updateDriver}
            onToggleStatus={toggleStatus}
            onDelete={deleteFleet}
          />
        ))}
      </div>
    </div>
  );
};

export default Admin;
