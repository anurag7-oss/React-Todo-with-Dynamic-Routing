import React from "react";
import { Link, NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <nav className="w-screen flex gap-5 items-center justify-center">
      <NavLink
        className={(e) => {
          return [
            e.isActive ? "text-red-300" : "",
            e.isActive ? "font-semibold" : "",
          ].join(" ");
        }}
        to="/"
      >
        Home
      </NavLink>
      <NavLink
        className={(e) => {
          return [
            e.isActive ? "text-red-300" : "",
            e.isActive ? "font-semibold" : "",
          ].join(" ");
        }}
        to="/About"
      >
        About
      </NavLink>
      <NavLink
        className={(e) => {
          return [
            e.isActive ? "text-red-300" : "",
            e.isActive ? "font-semibold" : "",
          ].join(" ");
        }}
        to="/TodoList"
      >
        TodoList
      </NavLink>
    </nav>
  );
};

export default Nav;
