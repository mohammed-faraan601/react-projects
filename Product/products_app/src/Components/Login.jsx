import axios from "axios";
import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Login() {
  const users = ["Admin", "User"];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("");

  const navigate = useNavigate();

  function login() {
    const data = { userType, email, password };
    console.log(data);

    axios.post("http://localhost:8080/loginVerification", data)
    .then((res) => {
        alert(res.data);
        if (userType === "Admin") {
            navigate("/adminDashboard")
        }
        else if (userType === "User") {
            navigate("/userDashboard")
        }
        clearAll();
    })
    .catch((err) => {
        // console.log(err);
        
        alert("Some Error occured")
    })
  }




  function handleSubmit(e) {
    e.preventDefault();
    login();
    
  }

  function clearAll() {
    setUserType("");
    setEmail("");
    setPassword("");
  }
  
  return (
    <div className="container d-flex flex-column align-items-center justify-content-center">
      <div className="col-8 mt-5">
        <div className="card p-3">
          <h3 className="text-center">Login</h3>
          <div className="card-body">
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="userType">
              <Form.Label>Select UserType</Form.Label>
              <Form.Select
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className="text-center"
                required
              >
                <option hidden>-- Select UserTpe --</option>
                {users.map((user, index) => (
                  <option key={index} value={user}>
                    {user}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="float-end mt-1">
              Submit
            </Button>
          </Form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
