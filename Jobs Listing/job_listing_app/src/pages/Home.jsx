import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container d-flex flex-column  min-vh-100 text-center">
      <h1 className="mt-5 mb-5" style={{ fontSize: "60px" }}>
        Get Hired or Hire people for free!
      </h1>
      <div className="d-flex flex-column align-items-start gap-4 mt-5">
        <Link to={"/addJobs"} className="btn btn-outline-primary btn-lg">HIRE TALENT</Link>
        <Link to={"/getJobs"} className="btn btn-outline-primary btn-lg">GET JOB NOW</Link>
      </div>
    </div>
  );
}

export default Home;
