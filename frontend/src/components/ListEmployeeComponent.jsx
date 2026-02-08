import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import { getAllEmployees, deleteEmployee } from "../services/EmployeeService";

import { useState, useEffect } from "react";

import { Navigate, useNavigate } from "react-router-dom";

function ListEmployeeComponent() {
  const [employees, setEmployees] = useState([]);
  useEffect(() => {
    getAllEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const navigator = useNavigate();
  // const dummyData = [
  //   {
  //     id: 1,
  //     firstName: "John",
  //     lastName: "Doe",
  //     emailId: "john.doe@example.com",
  //   },
  //   {
  //     id: 2,
  //     firstName: "Jane",
  //     lastName: "Smith",
  //     emailId: "jane.smith@example.com",
  //   },
  //   {
  //     id: 3,
  //     firstName: "Alice",
  //     lastName: "Johnson",
  //     emailId: "alice.johnson@example.com",
  //   },
  // ];
  return (
    <div className="container mt-5">
      <button
        className="btn btn-primary mb-3"
        onClick={() => navigator("/add_employee")}
      >
        Add Employee
      </button>
      <h2 className="text-center mb-4">Employees List</h2>
      <table className="table table-striped table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => navigator(`/update_employee/${employee.id}`)}
                >
                  Update
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    deleteEmployee(employee.id)
                      .then(() => {
                        setEmployees(
                          employees.filter((e) => e.id !== employee.id),
                        );
                      })
                      .catch((error) => {
                        console.error(
                          "There was an error deleting the employee!",
                          error,
                        );
                      })
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default ListEmployeeComponent;
