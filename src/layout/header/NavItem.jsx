import { NavLink } from "react-router-dom";

const NavItem = ({to, children}) => {
  return (
    <NavLink to={to}>{children}</NavLink>
  );
};

export default NavItem