import { Link } from "react-router-dom";
import "./footer.scss";
export default function Footer() {
  const columns = [
    [
      "Explore",
      [
        "Animal adoption",
        "Find a dog",
        "Animal care",
        "Animal ownership",
        "Events",
      ],
    ],
    [
      "Community",
      [
        "Volunteer",
        "Our shelters",
        "Rescue animal",
        "Charity help",
        "Help centres",
      ],
    ],
    ["Discover", ["About us", "Gallery", "Contact", "Food", "Accessories"]],
    [
      "Information",
      [
        "Privacy",
        "Cookies",
        "Terms",
        "Accessibility",
        "Safeguarding",
        "Child protection",
      ],
    ],
  ];
  const path = (label) =>
    ({
      "Animal adoption": "/animal-adoption",
      "Find a dog": "/find-a-dog",
      "Animal care": "/animal-care",
      "Animal ownership": "/animal-ownership",
      "Events": "/events",
      "Volunteer": "/volunteer",
      "Our shelters": "/our-shelters",
      "Rescue animal": "/rescue-animal",
      "Charity help": "/charity-help",
      "Help centres": "/help-centers",
      "About us": "/about",
      Gallery: "/gallery",
      Contact: "/contact",
      Food: "/food",
      Accessories: "/accessories",
      Privacy: "/privacy",
      Cookies: "/cookies",
      Terms: "/terms",
      Accessibility: "/accessibility",
      Safeguarding: "/safeguarding",
      "Child protection": "/child-protection",
    })[label] || "/";
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand light">
              <img src="../img/logo.jpg" alt="Young Royal Liberal Club" width="100" />
            </Link>
            <p>
              Helping people make thoughtful choices for the animals who share
              our lives.
            </p>
            <div className="social-links">
              <a href="https://instagram.com" aria-label="Instagram">
                ig
              </a>
              <a href="https://facebook.com" aria-label="Facebook">
                f
              </a>
              <a href="https://youtube.com" aria-label="YouTube">
                ▶
              </a>
            </div>
          </div>
          {columns.map((col) => (
            <div className="footer-column" key={col[0]}>
              <h3>{col[0]}</h3>
              {col[1].map((label) => (
                <Link key={label} to={path(label)}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Young Royal Liberal Club. Demo website for animal
            wellbeing.
          </span>
          <span>Made with care for every animal.</span>
        </div>
      </div>
    </footer>
  );
}
