
import React from "react";
import { Link } from "react-router-dom";

export const Login = () => {
    return (
        <div>
            <h2>Login to your Account</h2>

            <form>
                <label htmlFor="Email">Username:</label>
                <input id="Email" name="Username" type="text" />

                <label htmlFor="Password">Password:</label>
                <input id="Password" name="Password" type="password" />

                <button type="submit">Login</button>
            </form>

            <p>Don't have an account?</p>
            <Link to="/register">Register here!</Link>
        </div>
    );
};
