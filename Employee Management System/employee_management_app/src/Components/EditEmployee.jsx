import React, { useEffect, useState } from "react";
import employeeService from "../service/employee.service";
import { useParams } from "react-router-dom";

const EditEmployee = () => {
  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    email: "",
    address: "",
    salary: "",
  });

  const [msg, setMsg] = useState("");

  const data = useParams();

  useEffect(() => {
    console.log(data.id);
    employeeService
      .getEmployeeById(data.id)
      .then((res) => {
        setEmployee(res.data);
        console.log(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const updateEmployee = () => {
    employeeService
      .updateEmployee(employee.id, employee)
      .then((res) => {
        setMsg(res.data);
        clearAll();
      })
      .catch((error) => {
        console.log(error);
        setMsg(error.message);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(employee);
    updateEmployee();
  };

  const clearAll = () => {
    setEmployee({
      name: "",
      email: "",
      address: "",
      salary: "",
    });
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 offset-md-3">
          <div className="card mt-3">
            <div className="card-header text-center fs-3">Edit Employee</div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label>Enter Name</label>
                  <input
                    type="text"
                    name="name"
                    value={employee.name}
                    className="form-control"
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label>Enter Email</label>
                  <input
                    type="text"
                    name="email"
                    value={employee.email}
                    className="form-control"
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label>Enter Address</label>
                  <input
                    type="text"
                    name="address"
                    value={employee.address}
                    className="form-control"
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label>Enter Salary</label>
                  <input
                    type="number"
                    name="salary"
                    value={employee.salary}
                    className="form-control"
                    onChange={handleChange}
                  />
                </div>

                <div className="text-center">
                  <button className="btn btn-success">Submit</button>
                  <input
                    type="reset"
                    value="Reset"
                    className="btn btn-danger ms-3"
                  />
                </div>
              </form>
              {msg && (
                <div className="alert alert-success mb-0 mt-3 p-2" role="alert">
                  <p className="text-center text-success fs-5 mb-0">{msg}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditEmployee;
