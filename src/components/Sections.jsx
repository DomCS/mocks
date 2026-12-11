import React from "react";
import { Link } from "react-router-dom";
import { business, services, faqs } from "../data/siteData";

export function TrustStrip() {
  return (
    <div className="trust-strip">
      <div className="container trust-grid">
        <div>
          <span className="trust-icon">24/7</span>
          <span>
            <b>Emergency Availability</b>
            <small>Here when plumbing can't wait</small>
          </span>
        </div>
        <div>
          <span className="trust-icon">✓</span>
          <span>
            <b>Licensed &amp; Insured</b>
            <small>{business.license}</small>
          </span>
        </div>
        <div>
          <span className="trust-icon">10+</span>
          <span>
            <b>Years of Experience</b>
            <small>Knowledge you can rely on</small>
          </span>
        </div>
      </div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  center = false,
}) {
  return (
    <div
      className={`section-heading ${light ? "light" : ""} ${center ? "center" : ""}`}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function ServiceGrid({ items = services, limit }) {
  const list = limit ? items.slice(0, limit) : items;
  return (
    <div className="service-grid">
      {list.map((service, i) => (
        <article className="service-card" key={service.slug}>
          <Link to={`/services/${service.slug}`} className="service-image">
            <img src={service.image} alt="" loading="lazy" />
            <span className="service-number">
              {String(i + 1).padStart(2, "0")}
            </span>
          </Link>
          <div className="service-card-body">
            <span className="card-eyebrow">{service.eyebrow}</span>
            <h3>
              <Link to={`/services/${service.slug}`}>{service.title}</Link>
            </h3>
            <p>{service.short}</p>
            <Link className="text-link" to={`/services/${service.slug}`}>
              Explore service <span>↗</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function EmergencyBand() {
  return (
    <section className="emergency-band">
      <div className="container emergency-inner">
        <div>
          <span className="eyebrow eyebrow-light">PLUMBING TROUBLE?</span>
          <h2>Let's get it taken care of.</h2>
          <p>
            Talk with White Oak Plumbing about your repair, installation or
            urgent plumbing need.
          </p>
        </div>
        <div className="emergency-actions">
          <a className="button button-orange" href={business.phoneLink}>
            Call {business.phone} <span>↗</span>
          </a>
          <small>24/7 emergency service availability</small>
        </div>
      </div>
    </section>
  );
}

export function WhyChoose() {
  const points = [
    [
      "01",
      "Experienced plumbers",
      "More than a decade of plumbing experience brought to residential and commercial projects.",
    ],
    [
      "02",
      "Clear communication",
      "Understand the work being considered and stay informed as your plumbing project moves forward.",
    ],
    [
      "03",
      "Customer-focused service",
      "Solutions shaped around your property, plumbing needs and priorities.",
    ],
    [
      "04",
      "Around-the-clock availability",
      "Emergency service availability 24/7 when an urgent plumbing problem comes up.",
    ],
  ];
  return (
    <div className="benefit-grid">
      {points.map(([n, title, body]) => (
        <article className="benefit" key={n}>
          <span>{n}</span>
          <h3>{title}</h3>
          <p>{body}</p>
        </article>
      ))}
    </div>
  );
}

export function FAQList({ items = faqs }) {
  return (
    <div className="faq-list">
      {items.map((f, i) => (
        <details className="faq-item" key={f.q} open={i === 0}>
          <summary>
            {f.q}
            <span>+</span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  compact = false,
  children,
}) {
  return (
    <section
      className={`page-hero ${compact ? "page-hero-compact" : ""}`}
      style={{
        "--hero-image": `url("${image || "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=2000&q=90"}")`,
      }}
    >
      <div className="container page-hero-content">
        <span className="">{eyebrow}</span>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        {children || (
          <div className="hero-buttons">
            <a className="button button-orange" href={business.phoneLink}>
              Call {business.phone} <span>↗</span>
            </a>
            <Link className="button button-outline" to="/services">
              Explore Services
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
