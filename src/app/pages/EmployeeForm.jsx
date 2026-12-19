import { useState, useEffect } from "react";

import {
  useNavigate,
  useParams
} from "react-router-dom";

import {
  addEmployee,
  getEmployee,
  updateEmployee
} from "../services/api";

function EmployeeForm() {

  const navigate = useNavigate();

  const { id } = useParams();

  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({

    name: "",
    email: "",
    phone: "",
    department: "",
    salary: ""

  });

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  // Get existing employee details
  useEffect(() => {

    if (isEdit) {

      const loadEmployee = async () => {

        try {

          const data = await getEmployee(id);

          setFormData({

            name: data.name,
            email: data.email,
            phone: data.phone,
            department: data.department,
            salary: data.salary

          });

        } catch (err) {

          setError(err.message);

        }

      };

      loadEmployee();

    }

  }, [id, isEdit]);

  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({

      ...formData,

      [name]: value

    });

  };

  // CREATE and UPDATE
  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.department ||
      formData.salary === ""
    ) {

      setError("Please fill all fields");

      return;

    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {

      setError("Enter a valid email address");

      return;

    }

    if (!/^\d{10}$/.test(formData.phone)) {

      setError("Enter a valid 10 digit phone number");

      return;

    }

    if (
      !Number.isFinite(Number(formData.salary)) ||
      Number(formData.salary) <= 0
    ) {

      setError("Enter a valid salary");

      return;

    }

    try {

      setLoading(true);

      const employeeData = {

        ...formData,

        salary: Number(formData.salary)

      };

      if (isEdit) {

        await updateEmployee(id, employeeData);

        alert("Employee updated successfully!");

      } else {

        await addEmployee(employeeData);

        alert("Employee added successfully!");

      }

      navigate("/");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="form-container">

      <h2>
        {isEdit ? "Edit Employee" : "Add Employee"}
      </h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>

        <label>Employee Name</label>

        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Email</label>

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />

        <label>Phone</label>

        <input
          type="text"
          name="phone"
          placeholder="Enter phone number"
          value={formData.phone}
          onChange={handleChange}
        />

        <label>Department</label>

        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
        >

          <option value="">Select Department</option>

          <option value="IT">IT</option>

          <option value="HR">HR</option>

          <option value="Finance">Finance</option>

          <option value="Marketing">Marketing</option>

        </select>

        <label>Salary</label>

        <input
          type="number"
          name="salary"
          placeholder="Enter salary"
          value={formData.salary}
          onChange={handleChange}
        />

        <button
          type="submit"
          disabled={loading}
          className="submit-btn"
        >

          {loading
            ? "Please wait..."
            : isEdit
              ? "Update Employee"
              : "Add Employee"}

        </button>

      </form>

    </div>

  );

}

export default EmployeeForm;