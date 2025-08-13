import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import job_listingService from "../service/job_listing.service";
import { Link } from "react-router-dom";

function AddJobs() {
  const [profile, setProfile] = useState("");
  const [exp, setExp] = useState(0);
  const [desc, setDesc] = useState("");
  const [techs, setTechs] = useState([]);

  // const [jobDetails, setJobDetails] = useState({});

  function handleAddTechs(e) {
    const { checked, value } = e.target;
    console.log(e.target.checked);
    console.log(e.target.value);
    if (checked) {
      setTechs((prev) => [...prev, value]);
    } else {
      setTechs((prev) => prev.filter((tech) => tech !== value));
    }
  }

  function handleAddJobPost(e) {
    e.preventDefault();
    const jobPost = { profile, desc, exp, techs };

    job_listingService
      .addJob(jobPost)
      .then((res) => {
        alert(res.data);
        clearAll();
        e.target.reset();
      })
      .catch((err) => {
        alert(err.message);
      });
  }

  function clearAll() {
    setProfile("");
    setExp("");
    setDesc("");
    setTechs([]);
  }

  return (
    <div className="container h-100">
      <div className="d-flex justify-content-between align-items-center">
        <h1 className="text-primary text-center mt-3 ms-3">
          Employer Dashboard
        </h1>
        <Link to={"/"} className="btn btn-outline-primary mt-4">
          Home
        </Link>
      </div>

      <div className="card shadow mt-5">
        <h2 className="text-center mt-3">Add JobPost</h2>
        <Form className="p-4" onSubmit={handleAddJobPost}>
          <Form.Group className="mb-3" controlId="formBasicProfile">
            <Form.Label>Job Profile</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter job profile"
              value={profile}
              onChange={(e) => setProfile(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicExperience">
            <Form.Label>Year Experience</Form.Label>
            <Form.Control
              type="number"
              value={exp}
              onChange={(e) => setExp(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicDescription">
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter job description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group
            className="d-flex flex-column align-items-center mb-3"
            controlId="formBasicSkills"
          >
            <Form.Label>Select Required Skills</Form.Label>
            <div className="d-block">
              <Form.Check
                type="checkbox"
                label="Java"
                value="Java"
                id="cb1"
                onChange={handleAddTechs}
              />
              <Form.Check
                type="checkbox"
                label="Python"
                value="Python"
                id="cb2"
                onChange={handleAddTechs}
              />
              <Form.Check
                type="checkbox"
                label="JavaScript"
                value="JavaScript"
                id="cb3"
                onChange={handleAddTechs}
              />
              <Form.Check
                type="checkbox"
                label="C++"
                id="cb4"
                value="C++"
                onChange={handleAddTechs}
              />
              <Form.Check
                type="checkbox"
                label="React"
                id="cb5"
                value="React"
                onChange={handleAddTechs}
              />
            </div>
          </Form.Group>
          <div className="d-flex align-items-center justify-content-center mt-4">
            <Button
              variant="primary"
              type="submit"
              style={{ minWidth: "100%" }}
            >
              Submit
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}

export default AddJobs;
