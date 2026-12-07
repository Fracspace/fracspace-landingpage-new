"use client";

import type { MouseEvent } from "react";
import type { FeaturedProperty } from "@/lib/lead";
import { ArrowRightIcon, CheckIcon, CloseIcon } from "./Icons";

interface DetailsSectionsProps {
  properties: FeaturedProperty[];
  onScrollToTop: (e: MouseEvent<HTMLAnchorElement>) => void;
  onSelectProperty?: (propertyName: string) => void;
}

const STATS = [
  { label: "Premium Properties", value: "15+" },
  { label: "Asset Value", value: "₹400 Cr+" },
  { label: "Rental Yield", value: "8–18%" },
  { label: "Investors", value: "200+" },
];

const PRESS_LOGOS = [
  { name: "Deccan Chronicle", src: "/assets/press/deccan-chronicle.png" },
  { name: "The Enterprise World", src: "/assets/press/enterprise-world.png" },
  { name: "ET Now", src: "/assets/press/et-now.png" },
  { name: "ET Insights", src: "/assets/press/et-insights.png" },
  { name: "Bizz Buzz", src: "/assets/press/bizz-buzz.png" },
  { name: "Entrepreneur", src: "/assets/press/entrepreneur.png" },
  { name: "Around Telugu", src: "/assets/press/around-telugu.png" },
];

const WHY_CARDS = [
  {
    figure: "8–12%",
    title: "Rental Income",
    body: "Consistent income while Fracspace manages bookings, guests and upkeep.",
  },
  {
    figure: "Up to 20%",
    title: "Capital Appreciation",
    body: "Benefit from the long-term growth of high-demand premium real estate.",
  },
  {
    figure: "From ₹10L",
    title: "Lower Entry Cost",
    body: "Invest in a fraction of the property’s value instead of the whole home.",
  },
  {
    figure: "100%",
    title: "Managed by Experts",
    body: "Professional, end-to-end operation of every property in the portfolio.",
  },
  {
    figure: "100%",
    title: "Verified Assets",
    body: "Legal due diligence on every listing before it is launched to investors.",
  },
  {
    figure: "Pan-India",
    title: "Portfolio Diversification",
    body: "Spread capital across locations, property types and price points.",
  },
];

const PROPERTIES = [
  {
    image: "/assets/fracspace-estate.jpg",
    alt: "Aerial view of Fracspace Estate in South Hyderabad",
    badge: "Featured",
    location: "South Hyderabad, Telangana",
    title: "Fracspace Estate",
    desc: "Timmapur, Airport–Shadnagar Corridor, off NH44, South Hyderabad.",
    startsFrom: "₹25 Lakhs",
    yield: "8–12%",
    appreciation: "12–20%",
    cta: "Enquire about Estate",
  },
  {
    image: "/assets/manipal-river-club.jpg",
    alt: "Aerial view of Manipal River Club riverside luxury retreat",
    badge: "New Launch",
    location: "Udupi, Karnataka",
    title: "Manipal River Club",
    desc: "A riverside luxury retreat designed for slow weekends and strong occupancy.",
    startsFrom: "₹15 Lakhs",
    yield: "8–12%",
    appreciation: "12–20%",
    cta: "Enquire about MRC",
  },
  {
    image: "/assets/alleppey-backwater-resort.jpg",
    alt: "Aerial view of Alleppey Backwater Resort with private yurt cottages and traditional Kerala home",
    badge: "High Yield",
    location: "Alleppey, Kerala",
    title: "Alleppey Backwater Resort",
    desc: "Four private yurt cottages and a 2 BHK traditional Kerala home with backwater access.",
    startsFrom: "₹10 Lakhs",
    yield: "8–12%",
    appreciation: "12–20%",
    cta: "Enquire about Alleppey",
  },
];

const JOURNEY_STEPS = [
  {
    num: "01",
    title: "Choose Property",
    body: "Explore our curated collection of premium holiday homes.",
  },
  {
    num: "02",
    title: "Reserve Your Frac",
    body: "Pick the fraction value that suits you and reserve it.",
  },
  {
    num: "03",
    title: "Documentation",
    body: "We handle the legal paperwork and ownership formalities.",
  },
  {
    num: "04",
    title: "Ownership Confirmed",
    body: "Operations, bookings and maintenance are fully managed.",
  },
  {
    num: "05",
    title: "Earn & Grow",
    body: "Start earning rental income and build long-term wealth.",
  },
];

const TRADITIONAL_CONS = [
  "Huge capital requirement",
  "Full maintenance responsibility",
  "Difficult exit",
  "Single-property risk",
  "Low liquidity",
];

const FRACTIONAL_PROS = [
  "Affordable entry from ₹10 Lakhs",
  "Expert, end-to-end management",
  "Better liquidity and exit options",
  "Diversification across properties",
  "Transparent, verified process",
];

const TESTIMONIALS = [
  {
    quote:
      "Excellent platform with a professional and knowledgeable team. Their transparency, quality of opportunities, and seamless investment process inspire confidence. A trusted choice for anyone looking to invest in premium fractional assets.",
    name: "Mahavir Kothari",
    role: "Investor · Ahmedabad",
  },
  {
    quote:
      "Customer focused with choicest property options to invest in safe, trustworthy, reliable more than happy to be a investor in fracspace due to the timely deliverables, clear communication, personal attention and proactive strategies and planning. Great job!",
    name: "Mitali Dravid",
    role: "Investor · Indore",
  },
  {
    quote:
      "One of the best investment options one can consider. Good service and responsible team. Have been associated with them for a year now and have zero issues.",
    name: "Bhargav Ram",
    role: "Investor · Hyderabad",
  },
];

export function DetailsSections({
  properties,
  onScrollToTop,
  onSelectProperty,
}: DetailsSectionsProps) {
  return (
    <>
      {/* ================= Stats + press ================= */}
      <section className="pg-stats" aria-label="Fracspace at a glance">
        <div className="pg-in">
          <dl className="pg-stat-grid">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd className="fs-display">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <div className="pg-press">
            <span className="pg-press-label">As featured in</span>
            <div className="pg-press-marquee">
              <div className="pg-press-track">
                <ul className="pg-press-logos">
                  {PRESS_LOGOS.map((pub) => (
                    <li key={pub.name} className="pg-press-card">
                      <img
                        src={pub.src}
                        alt={pub.name}
                        loading="lazy"
                        decoding="async"
                      />
                    </li>
                  ))}
                </ul>
                <ul className="pg-press-logos" aria-hidden="true">
                  {PRESS_LOGOS.map((pub) => (
                    <li key={`${pub.name}-dup`} className="pg-press-card">
                      <img
                        src={pub.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Why invest ================= */}
      <section
        id="fs-why"
        className="pg-sec pg-tint"
        aria-labelledby="pg-why-h"
      >
        <div className="pg-in">
          <p className="pg-eyebrow">
            Why Invest With Fracspace
          </p>
          <h2 id="pg-why-h" className="pg-h2 fs-display">
            Smart Ownership. <em>Smarter Returns.</em>
          </h2>
          <p className="pg-lead">
            Own a fraction of a premium holiday home and enjoy the benefits of
            real estate without the full cost or the hassle.
          </p>
          <div className="pg-why-grid">
            {WHY_CARDS.map((card) => (
              <article key={card.title} className="pg-why">
                <p className="pg-fig fs-display">{card.figure}</p>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Properties ================= */}
      <section id="fs-props" className="pg-sec" aria-labelledby="pg-props-h">
        <div className="pg-in">
          <div className="pg-head-row">
            <div>
              <p className="pg-eyebrow">
                Featured Properties
              </p>
              <h2 id="pg-props-h" className="pg-h2 fs-display">
                Handpicked Homes, <em>Verified Returns.</em>
              </h2>
            </div>
            <div style={{ maxWidth: "28em" }}>
              <p className="pg-lead" style={{ margin: 0 }}>
                Curated holiday homes in India’s most desirable destinations,
                professionally managed from day one.
              </p>
              <a
                className="pg-link-btn"
                href="https://www.fracspace.com/properties/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginTop: "18px" }}
              >
                View All Properties
                <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>
          <div className="pg-prop-grid">
            {properties.map((prop) => {
              const detailHref = `https://www.fracspace.com/eachproperty?id=${encodeURIComponent(prop.id)}`;
              return (
                <article key={prop.id} className="pg-prop">
                  <a
                    href={detailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pg-prop-img"
                    style={{ display: "block" }}
                  >
                    <img
                      src={prop.image}
                      alt={prop.name}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="pg-badge">{prop.badge}</span>
                  </a>
                  <div className="pg-prop-body">
                    <p className="pg-loc">{prop.location}</p>
                    <h3 className="fs-display">
                      <a
                        href={detailHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        {prop.name}
                      </a>
                    </h3>
                    <p className="pg-prop-desc">{prop.description}</p>
                    <dl className="pg-prop-stats">
                      <div>
                        <dt>Starts from</dt>
                        <dd>{prop.startsFrom}</dd>
                      </div>
                      <div>
                        <dt>Expected yield</dt>
                        <dd>{prop.yield}</dd>
                      </div>
                      <div>
                        <dt>5-yr appreciation</dt>
                        <dd>{prop.appreciation}</dd>
                      </div>
                    </dl>
                    <a
                      className="pg-link-btn"
                      href="#fs-top"
                      onClick={(e) => {
                        onSelectProperty?.(prop.name);
                        onScrollToTop(e);
                      }}
                    >
                      Enquire Now
                      <ArrowRightIcon size={16} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= Dashboard preview ================= */}
      <section className="pg-sec pg-dark" aria-labelledby="pg-dash-h">
        <div className="pg-in pg-split">
          <div>
            <p className="pg-eyebrow">
              Investor Dashboard
            </p>
            <h2 id="pg-dash-h" className="pg-h2 fs-display">
              Track Every Rupee of <em>Your Portfolio.</em>
            </h2>
            <p className="pg-lead">
              See rental income, occupancy and the value of your holdings in one
              place, with transparent reporting on every property you co-own.
            </p>
            <ul className="pg-checks">
              <li>Monthly rental income statements</li>
              <li>Live occupancy across your properties</li>
              <li>Portfolio value and allocation at a glance</li>
            </ul>
          </div>
          <div
            className="pg-dash"
            role="img"
            aria-label="Illustrative investor dashboard showing portfolio growth, occupancy and allocation"
          >
            <div className="pg-dash-top">
              <span className="fs-display" style={{ fontSize: "20px" }}>
                My Portfolio
              </span>
              <span className="pg-chip">Illustrative</span>
            </div>
            <div className="pg-dash-tiles">
              <div className="pg-tile">
                <p className="pg-tile-l">Investment growth</p>
                <p className="pg-tile-v fs-display">₹18.4L</p>
                <p className="pg-tile-s">+22.6% since entry</p>
              </div>
              <div className="pg-tile">
                <p className="pg-tile-l">Occupancy</p>
                <p className="pg-tile-v fs-display">86%</p>
                <p className="pg-tile-s">Average this year</p>
              </div>
            </div>
            <div className="pg-alloc">
              <p className="pg-tile-l">Portfolio allocation</p>
              <div className="pg-bar-row">
                <span>Bengaluru</span>
                <span className="pg-bar">
                  <span style={{ width: "42%" }} />
                </span>
                <span>42%</span>
              </div>
              <div className="pg-bar-row">
                <span>Udupi</span>
                <span className="pg-bar">
                  <span style={{ width: "28%" }} />
                </span>
                <span>28%</span>
              </div>
              <div className="pg-bar-row">
                <span>Alleppey</span>
                <span className="pg-bar">
                  <span style={{ width: "30%" }} />
                </span>
                <span>30%</span>
              </div>
            </div>
            <div className="pg-roi">
              <span>₹10L</span>
              <svg
                width="22"
                height="14"
                viewBox="0 0 24 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M1 7h21M16 1l6 6-6 6" />
              </svg>
              <span className="fs-display" style={{ fontSize: "26px" }}>
                ₹27.3L
              </span>
              <span className="pg-tile-s" style={{ margin: 0 }}>
                projected in 5 years · 12.8% CAGR
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= How it works ================= */}
      <section
        id="fs-how"
        className="pg-sec pg-tint"
        aria-labelledby="pg-how-h"
      >
        <div className="pg-in">
          <p className="pg-eyebrow">
            How It Works
          </p>
          <h2 id="pg-how-h" className="pg-h2 fs-display">
            Your Investment <em>Journey.</em>
          </h2>
          <ol className="pg-steps">
            {JOURNEY_STEPS.map((step) => (
              <li key={step.num}>
                <span className="pg-num fs-display">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= Comparison ================= */}
      <section className="pg-sec" aria-labelledby="pg-cmp-h">
        <div className="pg-in">
          <p className="pg-eyebrow" style={{ justifyContent: "center" }}>
            The Smarter Way to Own
          </p>
          <h2
            id="pg-cmp-h"
            className="pg-h2 fs-display"
            style={{
              textAlign: "center",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Traditional vs <em>Fractional Ownership.</em>
          </h2>
          <div className="pg-cmp">
            <div className="pg-cmp-col pg-cmp-old">
              <h3 className="fs-display">Traditional Ownership</h3>
              <ul>
                {TRADITIONAL_CONS.map((item) => (
                  <li key={item}>
                    <CloseIcon />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="pg-cmp-col pg-cmp-new">
              <span
                className="pg-chip"
                style={{ position: "absolute", top: "24px", right: "24px" }}
              >
                Fracspace
              </span>
              <h3 className="fs-display">Fractional Ownership</h3>
              <ul>
                {FRACTIONAL_PROS.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Testimonials ================= */}
      <section className="pg-sec pg-tint" aria-labelledby="pg-tst-h">
        <div className="pg-in">
          <div className="pg-head-row">
            <div>
              <p className="pg-eyebrow">
                Investor Stories
              </p>
              <h2 id="pg-tst-h" className="pg-h2 fs-display">
                Trusted by <em>200+ Investors.</em>
              </h2>
            </div>
          </div>
          <div className="pg-tst-grid">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="pg-tst">
                <p className="pg-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </p>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <span className="pg-tst-avatar" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2.25c-3.87 0-7 2.02-7 4.5V20h14v-1.25c0-2.48-3.13-4.5-7-4.5Z" />
                    </svg>
                  </span>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Final CTA ================= */}
      <section className="pg-cta" aria-labelledby="pg-cta-h">
        <img
          className="pg-cta-bg"
          src="/assets/ee7a9eee61136e1d8de60939288c6548.jpg"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div className="pg-cta-shade" aria-hidden="true" />
        <div className="pg-cta-in">
          <p
            className="pg-eyebrow"
            style={{ justifyContent: "center", color: "#C3CAF5" }}
          >
            Begin Today
          </p>
          <h2
            id="pg-cta-h"
            className="pg-h2 fs-display"
            style={{
              color: "#FFFFFF",
              maxWidth: "none",
              marginLeft: "auto",
              marginRight: "auto",
              textAlign: "center",
            }}
          >
            Own a Share of Something <br />
            <em style={{ color: "#C3CAF5" }}>Extraordinary.</em>
          </h2>
          <p
            className="pg-lead"
            style={{
              marginLeft: "auto",
              marginRight: "auto",
              textAlign: "center",
              color: "rgba(255,255,255,0.86)",
            }}
          >
            Speak to a Fracspace advisor and discover holiday homes that match
            your budget and goals.
          </p>
          <div className="pg-cta-actions">
            <a className="pg-cta-btn" href="#fs-top" onClick={onScrollToTop}>
              Start Your Enquiry
              <ArrowRightIcon />
            </a>
            <a
              className="pg-cta-ghost"
              href="https://wa.me/9880626111?text=Hi%20Fracspace%2C%20I%27m%20interested%20in%20learning%20more%20about%20fractional%20ownership."
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ================= Footer ================= */}
      <footer className="pg-foot">
        <div className="pg-in">
          <div className="pg-foot-grid">
            <div>
              <img
                src="/assets/fracspace-logo-white.png"
                alt="Fracspace"
                style={{
                  height: "28px",
                  width: "auto",
                  alignSelf: "flex-start",
                  objectFit: "contain",
                  display: "block",
                }}
              />
              <p style={{ margin: "14px 0 0", maxWidth: "26em" }}>
                Co-own premium holiday homes across India’s most desirable
                destinations.
              </p>
            </div>
            <div>
              <p className="pg-foot-h">Explore</p>
              <a href="#fs-props">Properties</a>
              <a href="#fs-how">How it Works</a>
              <a href="#fs-why">Why Fracspace</a>
            </div>
            <div>
              <p className="pg-foot-h">Contact</p>
              <a href="mailto:support@fracspace.com">support@fracspace.com</a>
              <a href="tel:+919880626111">+91 98806 26111</a>
              <span>Hyderabad, India</span>
            </div>
          </div>
          <div className="pg-foot-bottom">
            <span>© 2026 Fracspace. All rights reserved.</span>
            <span>
              Real estate investments are subject to market risks. Returns shown
              are indicative and not guaranteed.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
