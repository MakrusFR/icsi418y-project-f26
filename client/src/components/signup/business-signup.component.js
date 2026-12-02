
import React from "react";
import { Link } from "react-router-dom";

export const BusinessSignup = () => {
    return (
        <div>
            <h2>Business Account Registration</h2>

            <form>
                <label htmlFor="companyName">Company Name:</label>
                <input id="companyName" name="companyName" type="text" />

                <label htmlFor="companyEmail">Company Email:</label>
                <input id="companyEmail" name="companyEmail" type="email" />

                <label htmlFor="password">Password:</label>
                <input id="password" name="password" type="password" />

                <label htmlFor="confirmPassword">Confirm Password:</label>
                <input id="confirmPassword" name="confirmPassword" type="password" />

                <button type="submit">Create Account</button>
            </form>

            <p>Already have an account?</p>
            <Link to="/">Login</Link>

            <br />

            <Link to="/register">Back to Register</Link>
        </div>
    );
};
