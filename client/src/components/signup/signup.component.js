
import React from "react";
import { Link } from "react-router-dom";

export const Signup = () => {
    return (
        <div>
            <h2>Create an Account</h2>

            <Link to="/register/business">
                <button type="button">
                    Create Business Account
                </button>
            </Link>

            <Link to="/register/student">
                <button type="button">
                    Create Student Account
                </button>
            </Link>

            <p>Already have an account?</p>

            <Link to="/">
                Login
            </Link>
        </div>
    );
};
