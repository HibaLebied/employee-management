import React, { useEffect, useState } from "react";
import {
  addEmployee,
  updateEmployee,
  getEmployeeById,
} from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

const AddEmployee = () => {
  const navigator = useNavigate();

  const { id } = useParams();

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const title = id ? "Update Employee" : "Add Employee";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  useEffect(() => {
    if (id) {
      getEmployeeById(id)
        .then((response) => {
          const employee = response.data;
          setFormData({
            firstName: employee.firstName,
            lastName: employee.lastName,
            email: employee.email,
          });
        })
        .catch((error) => {
          console.error("Error fetching employee data:", error);
        });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    let formErrors = {
      firstName: "",
      lastName: "",
      email: "",
    };

    if (!formData.firstName.trim()) {
      formErrors.firstName = "First Name is required";
    }

    if (!formData.lastName.trim()) {
      formErrors.lastName = "Last Name is required";
    }

    if (!formData.email.trim()) {
      formErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      formErrors.email = "Invalid email format";
    }

    setErrors(formErrors);

    // retourne true si aucune erreur
    return !formErrors.firstName && !formErrors.lastName && !formErrors.email;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (id) {
      // Update employee logic can be added here
      updateEmployee(id, formData)
        .then((response) => {
          console.log("Employee updated successfully:", response.data);
          navigator("/employees");
        })
        .catch((error) => {
          console.error(error);
        });
      return;
    }
    addEmployee(formData)
      .then((response) => {
        console.log("Employee added successfully:", response.data);
        navigator("/employees");
      })
      .catch((error) => {
        console.error("There was an error adding the employee!", error);
      });
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2 className="mb-4 text-center">{title}</h2>
          <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">
            <div className="mb-3">
              <label htmlFor="firstName" className="form-label">
                First Name
              </label>
              <input
                type="text"
                className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
              />
              {errors.firstName && (
                <div className="invalid-feedback">{errors.firstName}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="lastName" className="form-label">
                Last Name
              </label>
              <input
                type="text"
                className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
              />
              {errors.lastName && (
                <div className="invalid-feedback">{errors.lastName}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>

            <button type="submit" className="btn btn-primary w-100">
              {title}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddEmployee;
