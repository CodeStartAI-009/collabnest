import React from "react";
import { NavLink } from "react-router-dom";
import "../../styles/Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar hidden md:block">
      <h2 className="sidebar-title">Menu</h2>
      <ul>
        <li>
          <NavLink to="/dashboard" activeclassname="active">
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/projects" activeclassname="active">
            My Projects
          </NavLink>
        </li>
        <li>
          <NavLink to="/connections" activeclassname="active">
            Connections
          </NavLink>
        </li>
        <li>
          <NavLink to="/marketplace" activeclassname="active">
            Marketplace
          </NavLink>
        </li>
        <li>
          <NavLink to="/profile" activeclassname="active">
            Profile / Settings
          </NavLink>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
