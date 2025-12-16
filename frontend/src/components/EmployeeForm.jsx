import React, { useState, useEffect } from "react";
import axios from "axios";

function EmployeeForm({ setReload, editingEmployee, setEditingEmployee }) {
  const [employee, setEmployee] = useState({
    name: "",
    department: "",
    designation: "",
    salary: "",
    email: ""
  });

  useEffect(() => {
    if (editingEmployee) {
      setEmployee(editingEmployee); // populate form for edit
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingEmployee) {
      // Update employee
      await axios.put(`http://localhost:5000/api/employees/${employee._id}`, employee);
      setEditingEmployee(null); // reset edit mode
    } else {
      // Add new employee
      await axios.post("http://localhost:5000/api/employees", employee);
    }

    setEmployee({ name: "", department: "", designation: "", salary: "", email: "" });
    setReload(prev => !prev);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input name="name" placeholder="Name" value={employee.name} onChange={handleChange} required />
      <input name="department" placeholder="Department" value={employee.department} onChange={handleChange} required />
      <input name="designation" placeholder="Designation" value={employee.designation} onChange={handleChange} required />
      <input name="salary" placeholder="Salary" type="number" value={employee.salary} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={employee.email} onChange={handleChange} required />
      <button type="submit">{editingEmployee ? "Update Employee" : "Add Employee"}</button>
    </form>
  );
}

export default EmployeeForm;
