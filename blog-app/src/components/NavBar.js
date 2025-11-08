import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <nav>
      <NavLink to="/">Главная</NavLink> |{" "}
      <NavLink to="/posts">Статьи</NavLink>
    </nav>
  );
};

export default NavBar;
