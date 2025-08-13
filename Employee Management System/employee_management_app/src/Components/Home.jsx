import React, { useEffect, useState } from "react";
import employeeService from "../service/employee.service";
import { Link } from "react-router-dom";

const Home = () => {
  const [employeeList, setEmployeeList] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    getAllEmployees();
  }, []);

  const getAllEmployees = () => {
    employeeService
      .getAllEmployees()
      .then((res) => {
        setEmployeeList(res.data);
      })
      .catch((error) => {
        setMsg(error.message);
      });
  };

  const deleteEmployee = (id) => {
    employeeService
      .deleteEmployee(id)
      .then((res) => {
        setMsg(res.data);
        getAllEmployees();
      })
      .catch((error) => {
        setMsg(error.message);
      });
  };

  return (
    <div className="container">
      <h2 className="text-center mt-3">Employee Management System</h2>
      {msg && <p className="text-center text-success fs-5 m-4">{msg}</p>}
      <table className="table table-striped table-hover table-bordered border-secondary mt-5">
        <thead className="table-secondary">
          <tr>
            <th scope="col">Sl No.</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Address</th>
            <th scope="col">Salary</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {employeeList.map((emp, index) => {
            return (
              <tr key={index}>
                <th scope="row">{index + 1}</th>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.address}</td>
                <td>{emp.salary}</td>
                <td>
                  <Link
                    to={"/editEmployee/" + emp.id}
                    className="btn btn-primary"
                  >
                    Edit
                  </Link>
                  <button
                    className="btn btn-danger ms-2"
                    onClick={() => deleteEmployee(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
