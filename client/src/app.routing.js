import { GuestListings } from "./components/Guest/guest.component";
import React from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Login } from "./components/login/login.component";
import { Signup } from "./components/signup/signup.component";
import  { Welcome }  from "./components/Dashboard/st_dashboard.component";

import { StudentSignup } from "./components/signup/student-signup.component";
import { BusinessSignup } from "./components/signup/business-signup.component";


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
        <Route path="/guest" element={<GuestListings />} />
        <Route path="/register" element={<Signup />} />

        <Route path="/register/student" element={<StudentSignup />} />
        <Route path="/register/business" element={<BusinessSignup />} />

        {/* Route to Student Dashboard once logged In */}
        <Route
          path="/welcome/:name"
          element={
            localStorage.getItem("currentUser") 
              ? <Welcome /> 
              : <Navigate to="/guest" replace />
          }
        />

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
};
