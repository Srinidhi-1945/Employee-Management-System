import React, { useEffect, useState } from "react";
import axios from "axios";
import EmployeeForm from "./EmployeeForm";

/*function EmployeeList({ reload, setReload }) {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null); // new state

  const fetchEmployees = async () => {
    const res = await axios.get(`http://localhost:5000/api/employees?search=${search}`);
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, [reload, search]);

  const deleteEmployee = async (id) => {
    await axios.delete(`http://localhost:5000/api/employees/${id}`);
    setReload(prev => !prev);
  };

  const editEmployee = (emp) => {
    setEditingEmployee(emp); // send to form
  };

  return (
    <div className="list">
      <h3>Employee List</h3>
      <input
        type="text"
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      
      <EmployeeForm 
        setReload={setReload} 
        editingEmployee={editingEmployee} 
        setEditingEmployee={setEditingEmployee} 
      />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Salary</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.designation}</td>
              <td>{emp.salary}</td>
              <td>{emp.email}</td>
              <td>
                <button onClick={() => editEmployee(emp)}>✏️</button>
                <button onClick={() => deleteEmployee(emp._id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;*/// EmployeeList.js
function EmployeeList({ reload, setReload, setEditingEmployee }) {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const fetchEmployees = async () => {
    const res = await axios.get(`http://localhost:5000/api/employees?search=${search}`);
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, [reload, search]);

  const deleteEmployee = async (id) => {
    await axios.delete(`http://localhost:5000/api/employees/${id}`);
    setReload(prev => !prev);
  };

  const editEmployee = (emp) => {
    setEditingEmployee(emp); // send to App.js form
  };

  return (
    <div className="list">
      <h3>Employee List</h3>
      <input
        type="text"
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Salary</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.designation}</td>
              <td>{emp.salary}</td>
              <td>{emp.email}</td>
              <td>
                <button onClick={() => editEmployee(emp)}>✏️</button>
                <button onClick={() => deleteEmployee(emp._id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default EmployeeList;
