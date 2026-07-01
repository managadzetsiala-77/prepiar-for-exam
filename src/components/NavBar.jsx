import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <div>
      <ul className="flex items-center justify-end gap-10">
        <li>
          <NavLink to={"/"}  className={({ isActive }) =>
    isActive ? "text-red-500 font-bold" : ""
  }>Home</NavLink>
        </li>
        <li>
        <NavLink to={"/about"}  className={({ isActive }) =>
    isActive ? "text-red-500 font-bold" : ""
  }>About</NavLink>
        </li>
        <li>
        <NavLink to={"/dashboard"}  className={({ isActive }) =>
    isActive ? "text-red-500 font-bold" : ""
  }>Dashboard</NavLink>
        </li>
        <li>
          <NavLink to={"/contact"}>Contact</NavLink>
        </li>
      </ul>
    </div>
  );
}
