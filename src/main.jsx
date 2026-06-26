import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Music2,
  Phone,
  Send,
  Sparkles,
  UsersRound,
  Youtube,
  X,
} from "lucide-react";
import "./styles.css";

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    alt: "Crowd enjoying a concert with colorful stage lighting",
  },
  {
    src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85",
    alt: "Live music performance with bright event lights",
  },
  {
    src: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=900&q=85",
    alt: "Outdoor festival stage and excited audience",
  },
  {
    src: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=900&q=85",
    alt: "Concert audience under dramatic lighting",
  },
];

const services = [
  {
    icon: Music2,
    title: "Nightlife Experiences",
    text: "High-energy club nights, DJ concepts, venue activations, and curated after-dark entertainment.",
  },
  {
    icon: CalendarDays,
    title: "Live Events & Concerts",
    text: "Artist coordination, production planning, promotions, and seamless on-ground event execution.",
  },
  {
    icon: UsersRound,
    title: "Corporate Entertainment",
    text: "Premium entertainment for brand launches, corporate gatherings, team celebrations, and hospitality events.",
  },
  {
    icon: Sparkles,
    title: "Private Celebrations",
    text: "Personalized entertainment, performers, sound, lighting, and show flow for unforgettable celebrations.",
  },
];

const highlights = [
  "11+ years of entertainment industry experience",
  "Nightlife, festivals, corporate events, and concerts",
  "Artist management, marketing, production, and execution",
  "Trusted by venues, hospitality brands, and corporate clients",
];

function Header() {
  const [open, setOpen] = useState(false);
  const navItems = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Event Service", "#services"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="GIGFACTORY Entertainment home">
        <img src="/assets/gig-logo.png" alt="" aria-hidden="true" />
        {/* <span className="brand-text">
          <strong>GIGFACTORY</strong>
          <small>Entertainment</small>
        </span> */}
      </a>
      <button
        className="menu-button"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav className={open ? "nav open" : "nav"} aria-label="Primary navigation">
        {navItems.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow">Premium Event Management</p>
        <h1>Creating Experiences. Building Memories. Defining Entertainment.</h1>
        <p className="hero-copy">
          GIGFACTORY Entertainment brings nightlife, live events, corporate entertainment,
          concerts, and private celebrations to life with creativity, precision, and
          unforgettable audience energy.
        </p>
        <div className="hero-actions">
          <a className="primary-button" href="#contact">
            Plan an Event <ArrowRight size={18} />
          </a>
          <a className="secondary-button" href="#services">
            View Services
          </a>
        </div>
      </div>
      <div className="hero-gallery" aria-label="Event gallery">
        {heroImages.map((image, index) => (
          <figure className={`hero-photo photo-${index + 1}`} key={image.src}>
            <img src={image.src} alt={image.alt} />
          </figure>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <p className="eyebrow">About Us</p>
        <h2>Extraordinary events shaped by creativity and flawless execution.</h2>
      </div>
      <div className="about-grid">
        <div className="about-copy">
          <p>
            GIGFACTORY Entertainment is a leading event and entertainment company dedicated
            to creating extraordinary experiences through world-class nightlife, live events,
            corporate entertainment, concerts, and private celebrations.
          </p>
          <p>
            Founded by Aravinthan, a passionate entertainment professional with over 11
            years of industry experience, GIGFACTORY has built a reputation for delivering
            high-energy events with exceptional creativity, flawless execution, and
            unforgettable audience experiences.
          </p>
          <p>
            From conceptualization and artist management to production, marketing, and
            on-ground execution, the team manages every detail with precision and
            professionalism.
          </p>
        </div>
        <div className="highlight-panel">
          {highlights.map((item) => (
            <div className="highlight-item" key={item}>
              <CheckCircle2 size={20} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="section-heading center">
        <p className="eyebrow">Event Service</p>
        <h2>Everything needed to make every moment feel premium.</h2>
      </div>
      <div className="service-grid">
        {services.map(({ icon: Icon, title, text }) => (
          <article className="service-card" key={title}>
            <div className="service-icon">
              <Icon size={26} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Events() {
  return (
    <section className="event-strip" aria-label="Featured event visuals">
      {heroImages.slice(0, 3).map((image, index) => (
        <article className="event-feature" key={image.src}>
          <img src={image.src} alt={image.alt} />
          <div>
            <p>{["Club Nights", "Music Festivals", "Brand Events"][index]}</p>
            <h3>{["Electric crowd energy", "Stage-ready production", "Premium guest experience"][index]}</h3>
          </div>
        </article>
      ))}
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="contact-info">
        <p className="eyebrow">Contact</p>
        <h2>Interested? Let’s talk about your next event.</h2>
        <p>
          Share your event date, guest size, venue, and entertainment needs. The team will
          help shape the right experience.
        </p>
        <div className="contact-list">
          <a href="tel:+917397392500">
            <Phone size={20} /> +91 7397392500 / +91 7200042728
          </a>
          <a href="mailto:gigfactoryentertainment@gmail.com">
            <Mail size={20} /> gigfactoryentertainment@gmail.com
          </a>
          <span>
            <MapPin size={20} /> Chennai, Tamil Nadu, India
          </span>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" required />
        </label>
        <label>
          Phone
          <input type="tel" name="phone" placeholder="Phone number" required />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="Email address" required />
        </label>
        <label>
          Message
          <textarea name="message" rows="5" placeholder="Tell us about the event" required />
        </label>
        <button className="primary-button form-button" type="submit">
          Send Message <Send size={18} />
        </button>
        {sent && <p className="form-note">Thank you. Your message is ready for follow-up.</p>}
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <a className="brand footer-logo" href="#home" aria-label="GIGFACTORY Entertainment home">
          <img src="/assets/gig-logo-mark.png" alt="" aria-hidden="true" />
          <span className="brand-text">
            <strong>GIGFACTORY</strong>
            <small>Entertainment</small>
          </span>
        </a>
        <p>
          Premium nightlife, concerts, corporate entertainment, private celebrations, and
          complete event execution.
        </p>
      </div>
      <div className="footer-links">
        <h3>Links</h3>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Event Service</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="footer-social">
        <h3>Social Media</h3>
        <a href="https://www.instagram.com/gigfactory.entertainment?igsh=MTU0djRieWFqdXR4Mg%3D%3D&utm_source=qr" target="_blank" rel="noreferrer">
          <Instagram size={20} /> Instagram
        </a>
        <a href="https://www.facebook.com/share/18ikQf5Uw2/?mibextid=wwXIfr" target="_blank" rel="noreferrer">
          <Facebook size={20} /> Facebook
        </a>
        <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
          <Youtube size={20} /> YouTube
        </a>
      </div>
      <div className="footer-bottom">
        <span>Copyright © 2026 GIGFACTORY Entertainment</span>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Events />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
