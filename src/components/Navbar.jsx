import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header>
      <nav className="flex flex-col gap-4 w-fit">
        <NavLink to="/">
          dev
          <span className="bg-rose-500 text-white px-2 py-1 rounded-sm">
            Flow
          </span>
          <br />
          <span className="text-xs uppercase">manage your life</span>
        </NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/todos">Todos</NavLink>
        <NavLink to="/notes">Notes</NavLink>
        <NavLink to="/pomodoro">Pomodoro</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
    </header>
  );
}
