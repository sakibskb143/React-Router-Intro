import React from "react";
import "./Header.css";
import { Link, NavLink } from "react-router";

const Header = () => {
  return (
    <div>
      <h1>This is Header Page.</h1>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink
          to="/mobiles"
          
        >
          Mobiles
        </NavLink>
        <NavLink to="/laptop">Laptops</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/user2">User2</NavLink>
        <NavLink to="/posts"
        style={({ isPending }) => ({
            color: isPending ? "gray" : "gold",
          })}>Posts</NavLink>
      </nav>
    </div>
  );
};

export default Header;
