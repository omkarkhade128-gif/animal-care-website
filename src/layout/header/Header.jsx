import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navGroups } from "../../data/siteData";
import "./header.scss";
import NavItem from "./NavItem";

const photo = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=240&q=80`;

const NavItemData = [
  {
    path: "/login_signup",
    label: "Login",
    icon: "fa-solid fa-circle-user",
  },
  {
    path: "/registration",
    label: "Register",
    icon: "fa-solid fa-user-plus",
  },
  {
    path: "/basket",
    label: "basket",
    icon: "fa-solid fa-cart-shopping",
  },
  {
    path: "/contact",
    label: "Contact",
    icon: "fa-solid fa-phone",
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("");

  return (
    <header className="header-wrapper">
      <div className="top-header">
        <div className="container top-navbar">
          {NavItemData.map((item) => (
            <NavItem key={item.path} to={item.path} end={item.end}>
              <i className={item.icon} />
              {item.label}
            </NavItem>
          ))}
        </div>
      </div>

      <div className="main-header">
        <div className="container main-nav">
          <Link to="/" className="logo">
            <img src="../img/logo.jpg"></img>
          </Link>
          <nav
            className={open ? "navbar-container is-open" : "navbar-container"}
            aria-label="Main navigation"
          >
            {navGroups.map((group) => (
              <div
                className="mega-menu-item"
                key={group.label}
                onMouseEnter={() => setActiveMenu(group.label)}
                onMouseLeave={() => setActiveMenu("")}
              >
                <NavLink
                  to={group.path || group.items?.[0]?.path || "/"}
                  onClick={() => {
                    setOpen(false);
                    setActiveMenu("");
                  }}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                >
                  {group.label}
                  {group.items && <i className="fa-solid fa-angle-down" />}
                </NavLink>
                {group.items && (
                  <div
                    className={`mega-menu ${activeMenu === group.label ? "menu-visible" : ""}`}
                  >
                    {group.items.map((item) => (
                      <Link
                        to={item.path}
                        className="mega-card"
                        key={item.path}
                        onClick={() => {
                          setOpen(false);
                          setActiveMenu("");
                        }}
                      >
                        <img src={photo(item.image)} alt="" loading="lazy" />
                        <span>{item.title}</span>
                        <b>↗</b>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
