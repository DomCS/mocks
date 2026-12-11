import React from "react";
import { Link, useParams } from "react-router-dom";
import { business, services, serviceAreas, faqs } from "../data/siteData";
import {
  TrustStrip,
  SectionHeading,
  ServiceGrid,
  EmergencyBand,
  WhyChoose,
  FAQList,
  PageHero,
} from "../components/Sections";

const heroImage =
  "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=2000&q=90";

export function HomePage() {
  return (
    <>
      <section
        className="home-hero"
        style={{ "--hero-image": `url("${heroImage}")` }}
      >
        <div className="container home-hero-inner">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">
              <i className="status-dot" /> VANCOUVER, WA · LOCAL PLUMBING
              SERVICE
            </span>
            <h1>
              Good plumbing.
              <br />
              <em>Peace of mind.</em>
            </h1>
            <p>
              From everyday repairs to major plumbing installations, White Oak
              Plumbing is here to keep your home or business running smoothly.
            </p>
            <div className="hero-buttons">
              <a className="button button-orange" href={business.phoneLink}>
                Call {business.phone} <span>↗</span>
              </a>
              <Link className="button button-outline" to="/services">
                View Our Services
              </Link>
            </div>
            <div className="hero-note">
              <span>✓</span> Licensed, Bonded &amp; Insured <b>·</b> 24/7
              Emergency Availability
            </div>
          </div>
          <div className="hero-side-card">
            <span className="side-card-icon">✳</span>
            <small>YOUR LOCAL PLUMBING TEAM</small>
            <strong>
              Here when
              <br />
              you need us.
            </strong>
            <a href={business.phoneLink}>Speak with our team ↗</a>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>RESIDENTIAL &amp; COMMERCIAL</span>
          <span>VANCOUVER, WASHINGTON</span>
          <span>WHITE OAK PLUMBING</span>
        </div>
      </section>
      <TrustStrip />
      <section className="section section-services">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Plumbing solutions for every part of your property."
            text="Whether you need a repair, an upgrade or help planning a larger project, our team is ready to help."
          />
          <ServiceGrid limit={6} />
          <div className="section-bottom-link">
            <Link className="button button-dark" to="/services">
              View All Plumbing Services <span>↗</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section section-why">
        <div className="container why-layout">
          <div className="why-photo">
            <img
              src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1100&q=85"
              alt="Plumbing professional working on a home plumbing system"
              loading="lazy"
            />
            <div className="experience-stamp">
              <strong>10+</strong>
              <span>
                YEARS OF
                <br />
                EXPERIENCE
              </span>
            </div>
          </div>
          <div className="why-copy">
            <SectionHeading
              eyebrow="THE WHITE OAK DIFFERENCE"
              title="A plumbing team that puts your needs first."
              text="Plumbing issues can disrupt your day. We focus on dependable work, clear communication and practical solutions for your home or business."
            />
            <WhyChoose />
            <Link className="text-link" to="/about">
              Get to know White Oak <span>↗</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section section-faq">
        <div className="container faq-layout">
          <SectionHeading
            eyebrow="GOOD TO KNOW"
            title="Questions? We've got answers."
            text="A few things customers often want to know before scheduling plumbing service."
          />
          <FAQList items={faqs.slice(0, 4)} />
        </div>
      </section>
      <EmergencyBand />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT WHITE OAK PLUMBING"
        title={
          <>
            Local experience.
            <br />
            Service you can trust.
          </>
        }
        text="A Vancouver-area plumbing company focused on dependable solutions and customer-first service."
        image={heroImage}
        compact
      />
      <section className="section">
        <div className="container split-content">
          <div>
            <span className="eyebrow">WHO WE ARE</span>
            <h2>Experience and attention to the details that matter.</h2>
          </div>
          <div>
            <p className="lead">
              Founded in {business.founded}, White Oak Plumbing brings more than
              ten years of plumbing experience to homes and businesses in
              Vancouver, Washington.
            </p>
            <p>
              From routine repairs to full plumbing installations, the team
              works to understand each customer's needs and provide reliable,
              timely service. The goal is straightforward: quality workmanship,
              transparent communication and plumbing solutions that make sense
              for your property.
            </p>
            <a className="button button-dark" href={business.phoneLink}>
              Talk With Our Team ↗
            </a>
          </div>
        </div>
      </section>
      <section className="section section-why">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT MATTERS TO US"
            title="Good service is more than getting the job done."
            text="It means listening, communicating clearly and treating your property with care."
            center
          />
          <WhyChoose />
        </div>
      </section>
      <EmergencyBand />
    </>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="OUR PLUMBING SERVICES"
        title={
          <>
            The right help for
            <br />
            your plumbing needs.
          </>
        }
        text="Repairs, installations and plumbing solutions for residential and commercial properties in the Vancouver area."
        compact
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="HOW WE CAN HELP"
            title="Explore our plumbing services."
            text="Find the service you need and get in touch with White Oak Plumbing to discuss your project."
          />
          <ServiceGrid />
        </div>
      </section>
      <EmergencyBand />
    </>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <NotFoundPage />;
  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        text={service.short}
        image={service.image}
        compact
      >
        <div className="hero-buttons">
          <a className="button button-orange" href={business.phoneLink}>
            Call {business.phone} <span>↗</span>
          </a>
          <Link className="button button-outline" to="/contact">
            Request Information
          </Link>
        </div>
      </PageHero>
      <section className="section">
        <div className="container service-detail-layout">
          <article className="service-detail-copy">
            <span className="eyebrow">
              WHITE OAK PLUMBING · {service.title.toUpperCase()}
            </span>
            <h2>Plumbing service built around your needs.</h2>
            <p className="lead">{service.description}</p>
            <h3>How we can help</h3>
            <ul className="check-list">
              {service.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p>
              Every property and plumbing issue is different. Contact White Oak
              Plumbing to talk through the symptoms, your goals and the next
              steps for your project.
            </p>
            <a className="button button-orange" href={business.phoneLink}>
              Call {business.phone} <span>↗</span>
            </a>
          </article>
          <aside className="service-aside">
            <img src={service.image} alt="" />
            <div>
              <span className="eyebrow eyebrow-light">NEED PLUMBING HELP?</span>
              <h3>Let's talk about it.</h3>
              <p>
                Speak directly with White Oak Plumbing about your service needs.
              </p>
              <a href={business.phoneLink}>{business.phone} ↗</a>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section-services">
        <div className="container">
          <SectionHeading
            eyebrow="MORE FROM WHITE OAK"
            title="Other ways we can help."
          />
          <ServiceGrid
            items={services.filter((s) => s.slug !== slug)}
            limit={3}
          />
        </div>
      </section>
      <EmergencyBand />
    </>
  );
}

export function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="WHERE WE WORK"
        title={
          <>
            Proud to serve
            <br />
            our local communities.
          </>
        }
        text="White Oak Plumbing serves Vancouver, Washington and nearby communities throughout the area."
        compact
      />
      <section className="section">
        <div className="container area-layout">
          <div>
            <SectionHeading
              eyebrow="OUR SERVICE AREA"
              title="Local plumbing support, close to home."
              text="Whether you're dealing with a plumbing repair or planning an installation, contact us to discuss service at your property."
            />
            <div className="area-chips">
              {serviceAreas.map((a) => (
                <span key={a}>{a}, WA</span>
              ))}
            </div>
            <p className="muted">
              Not sure if your address is within our service area? Give us a
              call and we'll be happy to discuss it.
            </p>
            <a className="button button-orange" href={business.phoneLink}>
              Call {business.phone} ↗
            </a>
          </div>
          <div className="area-image">
            <img
              src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1100&q=85"
              alt="Residential neighborhood in the Pacific Northwest"
              loading="lazy"
            />
            <div className="area-caption">
              <strong>Vancouver, Washington</strong>
              <span>Serving nearby communities</span>
            </div>
          </div>
        </div>
      </section>
      <EmergencyBand />
    </>
  );
}

export function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(
      `Service inquiry: ${d.get("service") || "General plumbing"}`,
    );
    const body = encodeURIComponent(
      `Name: ${d.get("name")}\nPhone: ${d.get("phone")}\nEmail: ${d.get("email")}\nService: ${d.get("service")}\nMessage: ${d.get("message")}`,
    );
    window.location.href = `mailto:${business.email}?subject=${subject}&body=${body}`;
  };
  return (
    <>
      <PageHero
        eyebrow="CONTACT WHITE OAK PLUMBING"
        title={
          <>
            Let's get your
            <br />
            plumbing sorted.
          </>
        }
        text="Tell us what is going on, or give our team a call to discuss your plumbing needs."
        compact
      />
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info">
            <SectionHeading
              eyebrow="GET IN TOUCH"
              title="We're ready to help."
              text="Reach out to White Oak Plumbing for residential or commercial plumbing service in the Vancouver area."
            />
            <a className="contact-method" href={business.phoneLink}>
              <span>PHONE</span>
              <strong>{business.phone}</strong>
              <small>Call to discuss your plumbing needs</small>
            </a>
            <a className="contact-method" href={business.emailLink}>
              <span>EMAIL</span>
              <strong>{business.email}</strong>
              <small>Send us the details of your project</small>
            </a>
            <div className="contact-method">
              <span>AVAILABILITY</span>
              <strong>24/7 Emergency Service</strong>
              <small>Vancouver, Washington</small>
            </div>
            <div className="license-box">
              Licensed, Bonded &amp; Insured
              <br />
              <strong>{business.license}</strong>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a service inquiry</h3>
            <p>
              Complete the form and your email app will open with your message
              ready to send.
            </p>
            <div className="form-row">
              <label>
                Your name
                <input name="name" required placeholder="Full name" />
              </label>
              <label>
                Phone number
                <input
                  name="phone"
                  required
                  type="tel"
                  placeholder="(000) 000-0000"
                />
              </label>
            </div>
            <label>
              Email address
              <input name="email" type="email" placeholder="you@example.com" />
            </label>
            <label>
              What do you need help with?
              <select name="service" defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                {services.map((s) => (
                  <option key={s.slug}>{s.title}</option>
                ))}
                <option>Other / Not sure</option>
              </select>
            </label>
            <label>
              How can we help?
              <textarea
                name="message"
                rows="5"
                required
                placeholder="Tell us a little about the plumbing issue or project..."
              />
            </label>
            <button className="button button-orange" type="submit">
              Prepare Inquiry ↗
            </button>
            <small className="form-disclaimer">
              For urgent plumbing issues, please call {business.phone}.
            </small>
          </form>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <section className="section not-found">
      <div className="container">
        <span className="eyebrow">PAGE NOT FOUND</span>
        <h1>Looks like this page has sprung a leak.</h1>
        <p>Let's get you back to the right place.</p>
        <Link className="button button-orange" to="/">
          Back to Home ↗
        </Link>
      </div>
    </section>
  );
}
