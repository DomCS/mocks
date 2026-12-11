import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { business } from "../data/siteData";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const nav = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Service Areas", "/service-areas"], ["Contact", "/contact"]];
  return <>
    <div className="topbar"><div className="container topbar-inner"><span>24/7 Availability</span><span>Licensed, Bonded &amp; Insured | {business.license}</span><span className="review-link">Leave Us a Review</span></div></div>
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="White Oak Plumbing home">
          <img className="brand-logo" src="https://www.whiteoakplumbing.com/_astro/WHITE_OAK.CRoawgbw_Z1CcpRc.svg" alt="White Oak Plumbing" />
        </Link>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/><span/></button>
        <nav className={open ? "main-nav is-open" : "main-nav"}>{nav.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)}>{label}</NavLink>)}</nav>
        <div className="header-actions"><a className="header-phone" href={business.phoneLink}><small>CALL OUR TEAM</small><strong>{business.phone}</strong></a><a className="button button-orange button-small" href={business.phoneLink}>Request Service <span>↗</span></a></div>
      </div>
    </header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-main">
    <div className="footer-brand"><Link className="brand brand-light" to="/"><img className="brand-logo" src="https://www.whiteoakplumbing.com/_astro/WHITE_OAK.CRoawgbw_Z1CcpRc.svg" alt="White Oak Plumbing" /></Link><p>Dependable plumbing solutions for homes and businesses in Vancouver, Washington and nearby communities.</p><a className="footer-phone" href={business.phoneLink}>{business.phone}</a></div>
    <div><h4>Explore</h4><Link to="/about">About White Oak</Link><Link to="/services">All Services</Link><Link to="/service-areas">Service Areas</Link><Link to="/contact">Contact</Link></div>
    <div><h4>Popular Services</h4><Link to="/services/drain-cleaning">Drain Cleaning</Link><Link to="/services/water-heater-installation-service">Water Heaters</Link><Link to="/services/whole-house-repiping">Whole House Repiping</Link><Link to="/services/plumbing-fixture-installation">Fixture Installation</Link></div>
    <div><h4>Get in Touch</h4><p>Vancouver, Washington</p><a href={business.phoneLink}>{business.phone}</a><a href={business.emailLink}>{business.email}</a><p className="footer-hours">24/7 emergency service availability</p></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} White Oak Plumbing. All rights reserved.</span><span>Licensed, Bonded &amp; Insured · {business.license}</span></div></footer>;
}

export default function SiteLayout({ children }) {
  return <><SiteHeader />{children}<SiteFooter /><a className="mobile-call" href={business.phoneLink}>Call White Oak · {business.phone}</a></>;
}
