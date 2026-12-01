import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Login } from "./components/login/login.component";
import { Signup } from "./components/signup/signup.component";
import  { Welcome }  from "./components/Dashboard/st_dashboard.component";

import notFoundImg from "./Images/notfoundImage.png";



const PageNotFound = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>404 - Page Not Found</h1>
      <img
        src={notFoundImg}
        alt="Page not found"
        style={{ width: "400px" }}
      />
    </div>
  );
};

export const AppRouting = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Signup />} />

        {/* Route to Student Dashboard once logged In */}
        <Route path="/welcome/:name" element={<Welcome />} />

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
};