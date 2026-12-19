import { useState, useEffect } from "react";

import { Link } from "react-router-dom";

import {
  getEmployees,
  deleteEmployee
} from "../services/api";

function EmployeeList() {

  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // READ employees
  const loadEmployees = async () => {

    try {

      setLoading(true);

      const data = await getEmployees();

      setEmployees(data);

      setError("");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    loadEmployees();

  }, []);

  // DELETE employee
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete?"
    );

    if (!confirmDelete) return;

    try {

      await deleteEmployee(id);

      setEmployees((previousEmployees) =>
        previousEmployees.filter(
          (employee) => employee.id !== id
        )
      );

      alert("Employee deleted successfully!");

    } catch (err) {

      alert(err.message);

    }
  };

  if (loading) {
    return <h3>Loading employees...</h3>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (

    <div className="employee-list">

      <div className="list-header">

        <h2>Employee List</h2>

        <Link to="/add" className="add-btn">
          + Add Employee
        </Link>

      </div>

      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {employees.map((employee) => (

            <tr key={employee.id}>

              <td>{employee.id}</td>

              <td>{employee.name}</td>

              <td>{employee.email}</td>

              <td>{employee.phone}</td>

              <td>{employee.department}</td>

              <td>₹{employee.salary}</td>

              <td>

                <Link
                  to={`/edit/${employee.id}`}
                  className="edit-btn"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(employee.id)}
                  className="delete-btn"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {employees.length === 0 && (
        <p>No employees found.</p>
      )}

    </div>

  );
}

export default EmployeeList;