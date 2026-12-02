
import React from "react";
import { Link } from "react-router-dom";

export const StudentSignup = () => {
    return (
        <div>
            <h2>Student Account Registration</h2>

            <form>
                <label htmlFor="firstName">First Name:</label>
                <input id="firstName" name="firstName" type="text" />

                <label htmlFor="lastName">Last Name:</label>
                <input id="lastName" name="lastName" type="text" />

                <label htmlFor="email">Email:</label>
                <input id="email" name="email" type="email" />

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
