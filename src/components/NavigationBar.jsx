import React from "react";
import App from "../App";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <>
      <nav className="nav-header">
        <Link to="/">Home</Link>
        <Link to="/Login">Login</Link>
      </nav>
    </>
  );
}
