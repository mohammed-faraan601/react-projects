import React from "react";
import NavbarPage from "./NavbarPage";
import { Outlet } from "react-router-dom";

function Home() {
  return (
    <div>
      <NavbarPage />
      {/* <div className="d-flex justify-content-centertext-center">
        <h2 className="text-primary mt-5">Welcome to Product App</h2>
      </div> */}
      <Outlet />
    </div>
  );
}

export default Home;
