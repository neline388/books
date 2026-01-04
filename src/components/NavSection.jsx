import React from "react";
import "./NavSection.css";
import { useLocation, useNavigate } from "react-router-dom";

export default function NavSection() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Home", to: "/" },
    { label: "About", hash: "about" },
    { label: "Projects", hash: "projects" },
    { label: "Experience", hash: "experience" },
    { label: "Skills", hash: "skills" },
    { label: "Contact", hash: "contact" },
  ];

  const email = "negarlaleh1@gmail.com";

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleClick = (item) => (e) => {
    e.preventDefault();

    if (item.to === "/") {
      if (location.pathname !== "/") navigate("/");
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      return;
    }

    if (item.hash) {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => scrollToId(item.hash), 0);
      } else {
        scrollToId(item.hash);
      }
    }
  };

  return (
    <nav className="nav">
      <div className="nav-inner">
       <div className="nav-links">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.to ? item.to : `#${item.hash}`}
              className="nav-link"
              onClick={handleClick(item)}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="nav-contact">
          <div className="nav-contact-group">
          <span className="nav-text">+39 3382917865</span>
            <a href={`mailto:${email}`} className="nav-text">
              {email}
            </a>
          </div>
          <div className="nav-divider" />

          <div className="nav-social">
            <a
              href="https://www.linkedin.com/in/negar-laleh/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="nav-icon"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5ZM.5 8h4V24h-4V8Zm7.5 0h3.8v2.2h.1c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.78 2.65 4.78 6.1V24h-4v-8.7c0-2.08-.04-4.75-2.9-4.75-2.9 0-3.35 2.26-3.35 4.6V24h-4V8Z" />
              </svg>
            </a>

            <a
              href="https://github.com/neline388"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="nav-icon"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.38-3.88-1.38-.53-1.35-1.3-1.71-1.3-1.71-1.06-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.26 3.4.96.1-.75.41-1.26.74-1.55-2.56-.3-5.26-1.28-5.26-5.68 0-1.26.45-2.3 1.2-3.12-.12-.3-.52-1.52.12-3.17 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.83 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.65.24 2.87.12 3.17.75.82 1.2 1.86 1.2 3.12 0 4.41-2.7 5.38-5.28 5.67.42.36.8 1.08.8 2.18v3.23c0 .31.21.66.8.55A11.53 11.53 0 0 0 23.5 12C23.5 5.74 18.27.5 12 .5Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
