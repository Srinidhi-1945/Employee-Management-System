import React, { useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

/*function App() {
  const [reload, setReload] = useState(false);
  return (
    <div className="container">
      <h2>Employee Management System 💼</h2>
      <EmployeeForm setReload={setReload} />
      <EmployeeList reload={reload} setReload={setReload} />
    </div>
  );
}

export default App;*/
// App.js
function App() {
  const [reload, setReload] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null); // track edit

  return (
    <div className="container">
      <h2>Employee Management System 💼</h2>
      <EmployeeForm 
        setReload={setReload} 
        editingEmployee={editingEmployee} 
        setEditingEmployee={setEditingEmployee} 
      />
      <EmployeeList 
        reload={reload} 
        setReload={setReload} 
        setEditingEmployee={setEditingEmployee} 
      />
    </div>
  );
}
export default App;
