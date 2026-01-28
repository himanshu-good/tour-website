import React, { useState, useEffect, useRef } from "react";
import "./App.css";

/**
 * Homepage for "Tour Website"
 * - Header with hide-on-load and show-on-scroll
 * - Logo zoom modal
 * - Login modal + basic validation (demo)
 * - Slider (5 slides) full-height (100vh)
 * - Smooth scroll links + active link highlight
 * - Search section (transport selection + one-way / round-trip toggling inputs)
 * - Packages section with cards and "View plan" modal
 *
 * Note: images use public Unsplash/Pexels URLs so you don't need local assets.
 */

const SLIDES = [
  {
    id: 1,
    title: "Discover Breathtaking Places",
    subtitle: "Find your next adventure — beaches, mountains & cities",
    img:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1950&q=80",
  },
  {
    id: 2,
    title: "City Lights & Culture",
    subtitle: "Explore vibrant cityscapes and local flavors",
    img:
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1950&q=80",
  },
  {
    id: 3,
    title: "Peaceful Nature Retreats",
    subtitle: "Green valleys, lakes and tranquil moments",
    img:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1950&q=80&sat=-20",
  },
  {
    id: 4,
    title: "Sunsets You'll Remember",
    subtitle: "Golden beaches and warm evenings",
    img:
      "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=1950",
  },
  {
    id: 5,
    title: "Adventure Awaits",
    subtitle: "Trekking routes, offbeat trails and rich experiences",
    img:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1950&q=80",
  },
];

const PACKAGES = [
  {
    id: "p1",
    title: "Himalayan Escape",
    desc:
      "7 days in the Himalayas: scenic treks, village stays and local cuisine. Perfect for nature lovers.",
    img:
      "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p2",
    title: "Beach Paradise",
    desc:
      "5 day beach package: island hopping, sunset cruises and water adventures.",
    img:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p3",
    title: "Cultural City Tour",
    desc:
      "Explore the city's heritage sites, food walks and guided museum tours.",
    img:
      "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p4",
    title: "Forest Retreat",
    desc:
      "Rejuvenation in nature with forest walks, guided birdwatching, and cozy stays.",
    img:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p1",
    title: "Himalayan Escape",
    desc:
      "7 days in the Himalayas: scenic treks, village stays and local cuisine. Perfect for nature lovers.",
    img:
      "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p2",
    title: "Beach Paradise",
    desc:
      "5 day beach package: island hopping, sunset cruises and water adventures.",
    img:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p3",
    title: "Cultural City Tour",
    desc:
      "Explore the city's heritage sites, food walks and guided museum tours.",
    img:
      "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p4",
    title: "Forest Retreat",
    desc:
      "Rejuvenation in nature with forest walks, guided birdwatching, and cozy stays.",
    img:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
  },
];

function App() {
  // Slider
  const [index, setIndex] = useState(0);
  const slideRef = useRef(null);

  // Header visibility (show on load, hide, show on scroll then hide)
  const [headerVisible, setHeaderVisible] = useState(true);
  const hideTimerRef = useRef(null);

  // logo zoom modal
  const [logoZoom, setLogoZoom] = useState(false);

  // login modal & state
  const [loginOpen, setLoginOpen] = useState(false);
  const [isLogged, setIsLogged] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // active nav link
  const [activeLink, setActiveLink] = useState("home");

  // search form states
  const [transport, setTransport] = useState("plane");
  const [tripType, setTripType] = useState("oneway"); // oneway | roundtrip | multicity
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [depart, setDepart] = useState("");
  const [ret, setRet] = useState("");

  // login form fields
  const [loginForm, setLoginForm] = useState({ name: "", email: "", contact: "" });
  const [loginError, setLoginError] = useState("");

  // packages modal
  const [selectedPackage, setSelectedPackage] = useState(null);

  // slider autoplay
  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 5000);
    slideRef.current = id;
    return () => clearInterval(id);
  }, []);

  // header hide on load, show/hide on scroll
  useEffect(() => {
    // hide after a few seconds on load
    hideTimerRef.current = setTimeout(() => setHeaderVisible(false), 3500);

    let scrollTimer = null;
    const onScroll = () => {
      setHeaderVisible(true);
      clearTimeout(hideTimerRef.current);
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => setHeaderVisible(false), 2000);
      // active link detection (simple)
      detectActiveSection();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(hideTimerRef.current);
      clearTimeout(scrollTimer);
    };
    // eslint-disable-next-line
  }, []);

  // intersection observer approach for activeLink (fallback)
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActiveLink(e.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  function detectActiveSection() {
    const ids = ["home", "search", "packages", "about", "testimonials", "contact"];
    for (let id of ids) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.4) {
        setActiveLink(id);
        return;
      }
    }
  }

  // smooth scroll helper
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // logo zoom handlers
  const toggleLogoZoom = () => setLogoZoom((v) => !v);

  // login validation (simple demo)
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError("");
    const { name, email, contact } = loginForm;
    if (!/^[A-Za-z\s]{2,}$/.test(name)) {
      setLoginError("Enter a valid name (letters only).");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setLoginError("Enter a valid email address.");
      return;
    }
    if (!/^[0-9]{7,15}$/.test(contact)) {
      setLoginError("Contact must be digits (7-15 chars).");
      return;
    }

    // demo success flow
    setTimeout(() => {
      setIsLogged(true);
      setLoginOpen(false);
      setLoginForm({ name: "", email: "", contact: "" });
      // small success message
      alert("Login successful (demo). Now you are logged in.");
    }, 600);
  };

  // search submit (demo)
  const handleSearch = (e) => {
    e.preventDefault();
    if (!from || !to || !depart) {
      alert("Please fill origin, destination and departure date.");
      return;
    }
    // If roundtrip, ensure return date entered
    if (tripType === "roundtrip" && !ret) {
      alert("Please choose return date for round trip.");
      return;
    }
    // demo: show alert then simulate redirect
    alert("Search submitted. Redirecting to results page (demo)...");
    // For now we don't implement results page — this is where you'd route to results.
  };

  // close modals on ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setLoginOpen(false);
        setLogoZoom(false);
        setProfileOpen(false);
        setSelectedPackage(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // profile dropdown outside click
  const profileRef = useRef();
  useEffect(() => {
    const handleClick = (ev) => {
      if (profileRef.current && !profileRef.current.contains(ev.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className={`app-root ${loginOpen || logoZoom || selectedPackage ? "overlay-open" : ""}`}>
      {/* Header */}
      <header className={`top-header ${headerVisible ? "visible" : "hidden"}`}>

        <div className="brand-left" onClick={toggleLogoZoom}>
          <img src={process.env.PUBLIC_URL + "/logo192.png"} alt="logo" className="logo-img" />
          <div className="brand-name">
            <span className="brand-main">Tour</span>
            <span className="brand-sub">Website</span>
          </div>
        </div>

        <nav className="main-nav">
          {[
            { id: "home", label: "Home" },
            { id: "destinations", label: "Destinations" },
            { id: "packages", label: "Packages" },
            { id: "about", label: "About Us" },
            { id: "testimonials", label: "Testimonials" },
            { id: "contact", label: "Contact Us" },
          ].map((link) => (
            <button
              key={link.id}
              className={`nav-link ${activeLink === link.id ? "active" : ""}`}
              onClick={() => scrollToId(link.id)}
            >
              {link.label}
              <span className="underline" />
            </button>
          ))}
        </nav>

        <div className="right-actions">
          {!isLogged ? (
            <button className="login-btn" onClick={() => setLoginOpen(true)}>
              Login
            </button>
          ) : (
            <div className="profile-area" ref={profileRef}>
              <button className="profile-btn" onClick={() => setProfileOpen((p) => !p)} aria-label="profile">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#111" d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z" />
                </svg>
              </button>
              {profileOpen && (
                <div className="profile-popup">
                  <button className="popup-close" onClick={() => setProfileOpen(false)}>✕</button>

                  {/* Profile Header */}
                  <div className="profile-header">
                    <img src="https://via.placeholder.com/70" alt="Profile Avatar" className="profile-avatar" />
                    <div className="profile-info">
                      <h3 className="profile-name">Himanshu Jaiswal</h3>
                      <p className="profile-email">himanshu@example.com</p>
                    </div>
                  </div>

                  {/* Profile Actions */}
                  <div className="profile-actions">
                    <button className="profile-btn">My Account</button>
                    <button className="profile-btn">Orders</button>
                    <button className="profile-btn">Settings</button>
                    <button className="profile-btn logout">Logout</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Logo zoom modal */}
      {logoZoom && (
        <div className="backdrop" onClick={() => setLogoZoom(false)}>
          <div className="logo-zoom" onClick={(e) => e.stopPropagation()}>
            <img src={process.env.PUBLIC_URL + "/logo512.png"} alt="zoom logo" />
          </div>
        </div>
      )}

      {/* Login modal */}
      {loginOpen && (
        <div className="backdrop" onClick={() => setLoginOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setLoginOpen(false)}>✕</button>
            <h3>Login / Signup</h3>
            <form className="login-form" onSubmit={handleLoginSubmit}>
              <label>
                Name
                <input type="text" value={loginForm.name} onChange={(e) => setLoginForm({ ...loginForm, name: e.target.value })} required />
              </label>
              <label>
                Email
                <input type="email" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} required />
              </label>
              <label>
                Contact
                <input type="tel" value={loginForm.contact} onChange={(e) => setLoginForm({ ...loginForm, contact: e.target.value })} required />
              </label>
              {loginError && <div className="form-error">{loginError}</div>}
              <button className="primary-btn" type="submit">Continue</button>
            </form>
          </div>
        </div>
      )}


      {/* Slider (Home) */}
      <main>
        <section id="home" className="hero-section">
          {SLIDES.map((s, i) => {
            const posClass = i === index ? "slide active" : "slide";
            return (
              <div
                key={s.id}
                className={posClass}
                style={{ backgroundImage: `url(${s.img})` }}
                aria-hidden={i !== index}
              >
                <div className="slide-overlay">
                  <h1>{s.title}</h1>
                  <p>{s.subtitle}</p>
                  <div className="hero-buttons">
                    <button
                      className="hero-btn outline"
                      onClick={() => scrollToId("search")}
                    >
                      Search
                    </button>
                    <button
                      className="hero-btn filled"
                      onClick={() => scrollToId("packages")}
                    >
                      Packages
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {/* slider nav */}
          <div className="slider-controls">
            <button
              className="arrow left"
              onClick={() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
              aria-label="prev"
            >
              ‹
            </button>
            <div className="dots">
              {SLIDES.map((_, i) => (
                <button key={i} className={`dot ${i === index ? "active" : ""}`} onClick={() => setIndex(i)} />
              ))}
            </div>
            <button
              className="arrow right"
              onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}
              aria-label="next"
            >
              ›
            </button>
          </div>
        </section>

        {/* Search Section */}
        <section id="home" className="search-section">
          <div className="container">

            {/* transport selection (horizontal scroll) */}
            <div className="transport-row">
              {["plane", "train", "car", "taxi", "bus", "metro"].map((t) => (
                <button
                  key={t}
                  className={`transport-item ${transport === t ? "active" : ""}`}
                  onClick={() => setTransport(t)}
                >
                  <div className="icon">{t[0].toUpperCase()}</div>
                  <div className="label">{t}</div>
                </button>
              ))}
            </div>
            <h2 className="section-title">Plan your trip</h2>

            {/* trip type + small text on right */}
            <div className="trip-type-row">
              <div className="radios">
                <label className={`radio ${tripType === "oneway" ? "checked" : ""}`}>
                  <input type="radio" name="trip" checked={tripType === "oneway"} onChange={() => setTripType("oneway")} />
                  One way
                </label>
                <label className={`radio ${tripType === "roundtrip" ? "checked" : ""}`}>
                  <input type="radio" name="trip" checked={tripType === "roundtrip"} onChange={() => setTripType("roundtrip")} />
                  Round trip
                </label>
                <label className={`radio ${tripType === "multicity" ? "checked" : ""}`}>
                  <input type="radio" name="trip" checked={tripType === "multicity"} onChange={() => setTripType("multicity")} />
                  Multi city
                </label>
              </div>
              <div className="trip-info"><p>Search custom routes and schedules based on your choice.</p></div>
            </div>

            {/* dynamic search inputs */}
            <form className="search-form" onSubmit={handleSearch}>
              <div className="inputs-row">
                <label className="input-item">
                  From
                  <input type="text" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="e.g., Delhi" required />
                </label>
                <label className="input-item">
                  To
                  <input type="text" value={to} onChange={(e) => setTo(e.target.value)} placeholder="e.g., Ajmer" required />
                </label>
                <label className="input-item">
                  Departure
                  <div className="date-wrap">
                    <input type="date" value={depart} onChange={(e) => setDepart(e.target.value)} required />
                    {/* <span className="date-icon"></span> */}
                  </div>
                </label>
                {tripType === "roundtrip" && (
                  <label className="input-item">
                    Return
                    <div className="date-wrap">
                      <input type="date" value={ret} onChange={(e) => setRet(e.target.value)} required />
                      {/* <span className="date-icon"></span> */}
                    </div>
                  </label>
                )}
                <div className="input-item actions">
                  <button className="primary-btn wide" type="submit">
                    Search
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>

        {/* Packages / Highlights */}
        <section id="#" className="packages-section">
          <div className="container">
            <h2 className="section-title">Featured & Most Selling Packages</h2>
            <p className="muted">Hand-picked packages — top sellers</p>

            <div className="cards-row">
              {PACKAGES.map((p) => (
                <div key={p.id} className="card">
                  <img alt={p.title} src={p.img} />
                  <div className="card-body">
                    <h4 className="card-title">{p.title}</h4>
                    <p className="card-desc clamp">{p.desc}</p>
                    <div className="card-actions">
                      <button onClick={() => setSelectedPackage(p)} className="outline-btn-small">View Plan</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* placeholder sections */}
        <section id="destinations" className="placeholder-section"><div className="container"><h3>Destinations</h3><p>Information about company (placeholder).</p></div></section>
        <section id="packages" className="placeholder-section"><div className="container"><h3>Packages</h3><p>Information about company (placeholder).</p></div></section>
        <section id="about" className="placeholder-section"><div className="container"><h3>About Us</h3><p>Information about company (placeholder).</p></div></section>
        <section id="testimonials" className="placeholder-section"><div className="container"><h3>Testimonials</h3><p>What customers say (placeholder).</p></div></section>
        <section id="contact" className="placeholder-section"><div className="container"><h3>Contact Us</h3><p>Contact details (placeholder).</p></div></section>
        <footer className="footer-section">
          <div className="container-small">© {new Date().getFullYear()} Tour Website — All rights reserved.</div>
        </footer>
      </main>



      {/* Package Modal */}
      {selectedPackage && (
        <div className="backdrop" onClick={() => setSelectedPackage(null)}>
          <div className="modal-card package-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPackage(null)}>✕</button>
            <h3>{selectedPackage.title}</h3>
            <img src={selectedPackage.img} alt={selectedPackage.title} style={{ width: "100%", borderRadius: 8 }} />
            <p style={{ marginTop: 12 }}>{selectedPackage.desc}</p>
            <div style={{ marginTop: 10 }}>
              <button className="primary-btn" onClick={() => { alert("Proceed to booking (demo)"); }}>Book Now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
