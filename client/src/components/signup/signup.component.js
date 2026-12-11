
import React from "react";
import { Link } from "react-router-dom";

export const Signup = () => {

    return (
        <div className="auth-container">
            <div className="auth-card">
            <h1 className="auth-brand">FootPrint</h1>
            <h2>Create an Account</h2>
            <p>Choose the type of account you want to create.</p>

            <div className="signup-options">
            <Link to="/register/business">
                <button type="button">
                    Create Business Account
                </button>
            </Link>
            </div> 

            <Link to="/register/student">
                <button type="button">
                    Create Student Account
                </button>
            </Link>

            <p>Already have an account?</p>

            <Link to="/">
                Login
            </Link>

            <p>
            Don't want to sign in?
            </p>
            <Link to="/guest">View as Guest</Link>
            </div>
        </div>
    );
};
