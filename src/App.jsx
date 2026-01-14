import { NavLink } from "react-router-dom";
import "./App.css";
import { IoMenuSharp } from "react-icons/io5";
import { useState } from "react";

const App = () => {
  const [Menu, setMenu] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="logo">WEBSITE</div>

        <ul className={Menu ? "listNavbar active" : "listNavbar"}>
          <li>
            <NavLink to={"/"}>Home</NavLink>
          </li>
          <li>
            <NavLink to={"/about"}>About</NavLink>
          </li>
          <li>
            <NavLink to={"/contact"}>Contact</NavLink>
          </li>
          <li>
            <NavLink to={"/portfolio"}>Portfolio</NavLink>
          </li>
        </ul>

        <button className="menu" onClick={() => setMenu(!Menu)}>
          <IoMenuSharp />
        </button>
      </nav>
    </>
  );
};

export default App;
