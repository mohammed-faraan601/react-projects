import React, { useEffect, useState } from "react";
import { Button, Card, InputGroup } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import job_listingService from "../service/job_listing.service";
import { Link } from "react-router-dom";

function GetJobs() {
  const [jobsList, setJobsList] = useState([]);
  const [filteredJobsList, setFilteredJobsList] = useState([]);
  const [error, setError] = useState("");

  function getAllJobs() {
    job_listingService
      .getAllJobs()
      .then((res) => {
        setJobsList(res.data);
        setFilteredJobsList(res.data);
      })
      .catch((e) => {
        setError(e.message);
        console.log(e);
      });
  }

  useEffect(() => {
    getAllJobs();
  }, []);

  function handleFilterResult(e) {
    const searchedValue = e.target.value;

    if (searchedValue.trim() !== "") {

      job_listingService
        .searchJobs(searchedValue)
        .then((res) => {
          setFilteredJobsList(res.data);
        })
        .catch((err) => {
          setError(err.message);
        });
      return;
    }
    setFilteredJobsList(jobsList);
  }

  return (
    <div className="container">
      <Link to={"/"} className="btn btn-outline-primary mt-4">
        Home
      </Link>
      <div className="mt-3">
        <InputGroup className="mb-3">
          <Form.Control
            placeholder="Search..."
            aria-label="Search..."
            aria-describedby="basic-addon2"
            className="p-4"
            onChange={handleFilterResult}
          />
          <Button
            variant="outline-secondary"
            id="button-addon2"
            onClick={handleFilterResult}
          >
            Search
          </Button>
        </InputGroup>
        {error && <h3 className="mt-5 text-center">{error}</h3>}
        <div className="d-flex flex-row flex-wrap gap-2 mb-3">
          {filteredJobsList && filteredJobsList.length > 0 ? (
            filteredJobsList.map((job) => (
              <Card
                style={{ width: "34rem" }}
                key={job.id}
                className="shadow border-0"
              >
                <Card.Body>
                  <Card.Title className="fs-2 fw-bold">
                    {job.profile}
                  </Card.Title>

                  <Card.Text className="fs-5">{job.desc}</Card.Text>
                  <Card.Text className="fs-4 fw-medium">
                    Years of Experience: {job.exp} Years
                  </Card.Text>
                  <Card.Text>
                    Skills:{" "}
                    {job.techs
                      ? job.techs.join(", ")
                      : "No technologies listed."}
                  </Card.Text>
                </Card.Body>
              </Card>
            ))
          ) : (
            <h3 className="mt-5  mx-auto text-center">No Jobs Found!</h3>
          )}
        </div>
      </div>
    </div>
  );
}

export default GetJobs;
