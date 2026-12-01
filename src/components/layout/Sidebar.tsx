"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, List, X } from "@phosphor-icons/react";

const navigationItems = [
  { label: "Home", href: "#home", number: "01" },
  { label: "Summary", href: "#summary", number: "02" },
  { label: "Experience", href: "#experience", number: "03" },
  { label: "Projects", href: "#projects", number: "04" },
  { label: "Skills", href: "#skills", number: "05" },
  { label: "Education", href: "#education", number: "06" },
  { label: "Personal Details", href: "#personal-details", number: "07" },
];

export function Sidebar({ name }: { name: string }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navigationItems
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is Element => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-18% 0px -65%", threshold: [0.1, 0.35, 0.7] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMobileMenu = () => setIsMobileOpen(false);

  return (
    <>
      <button
        className="mobile-menu-button"
        type="button"
        aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMobileOpen}
        aria-controls="resume-navigation"
        onClick={() => setIsMobileOpen((open) => !open)}
      >
        {isMobileOpen ? <X size={22} weight="bold" aria-hidden="true" /> : <List size={22} weight="bold" aria-hidden="true" />}
      </button>
      {isMobileOpen && <button className="sidebar-backdrop" type="button" aria-label="Close navigation menu" onClick={closeMobileMenu} />}
      <aside
        id="resume-navigation"
        className={`sidebar ${isCollapsed ? "sidebar--collapsed" : ""} ${isMobileOpen ? "sidebar--mobile-open" : ""}`}
        aria-label="Resume sections"
      >
        <div className="sidebar__topline">
          <span className="eyebrow">Portfolio / 2026</span>
          <button
            className="sidebar__collapse"
            type="button"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!isCollapsed}
            aria-controls="resume-navigation"
            onClick={() => setIsCollapsed((collapsed) => !collapsed)}
          >
            {isCollapsed ? <ArrowRight size={16} weight="bold" aria-hidden="true" /> : <ArrowLeft size={16} weight="bold" aria-hidden="true" />}
          </button>
        </div>
        <a className="sidebar__identity" href="#home" onClick={closeMobileMenu}>
          <span className="sidebar__monogram" aria-hidden="true">NK</span>
          <span className="sidebar__identity-copy"><strong>{name}</strong><small>Fullstack developer</small></span>
        </a>
        <nav className="sidebar__nav" aria-label="Primary">
          <span className="sidebar__nav-label">Explore</span>
          {navigationItems.map((item) => {
            const sectionId = item.href.slice(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                className={`sidebar__link ${isActive ? "sidebar__link--active" : ""}`}
                href={item.href}
                key={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={closeMobileMenu}
              >
                <span className="sidebar__link-number">{item.number}</span><span className="sidebar__link-label">{item.label}</span>
              </a>
            );
          })}
        </nav>
        <div className="sidebar__footer"><span className="status-dot" aria-hidden="true" /><span>Resume / selected work</span></div>
      </aside>
    </>
  );
}
