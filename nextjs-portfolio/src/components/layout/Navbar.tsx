"use client";

import { useState } from "react";
import { navItems, siteConfig } from "@/data/site";

export default function Navbar() {
  const [navActive, setNavActive] = useState(false);

  return (
    <nav>
      <div className="nav-inner">
        <a href="#home" className="nav-logo">
          <span className="logo-initials">{siteConfig.initials}</span>
          <span className="logo-divider"></span>
          <span className="logo-name">
            {siteConfig.fullName.toUpperCase()}
          </span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setNavActive(!navActive)}
          aria-label="Toggle navigation menu"
        >
          <i className={navActive ? "fas fa-times" : "fas fa-bars"}></i>
        </button>

        <ul className={navActive ? "nav-links open" : "nav-links"}>
          {navItems.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={() => setNavActive(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
