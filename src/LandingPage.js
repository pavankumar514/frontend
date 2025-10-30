import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

export default function LandingPage() {
  const navigate = useNavigate();
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);

  // ====== Feature Data ======
  const features = [
    {
      title: "📊 Real-Time Analytics",
      desc: "Live charts, heatmaps, and movers.",
      info: "Our Real-Time Analytics engine provides second-by-second market tracking across crypto, stocks, and ETFs — helping you make fast, data-driven decisions with accuracy and confidence.",
    },
    {
      title: "🧠 AI Insights",
      desc: "Signals tailored to your portfolio.",
      info: "AI-powered insights analyze trends, optimize diversification, and predict market moves — empowering smarter investment strategies and risk management.",
    },
    {
      title: "🔒 Bank-Grade Security",
      desc: "Advanced encryption and 2FA.",
      info: "Your transactions and data are protected with AES-256 encryption, multi-factor authentication, and blockchain-level integrity protocols — the same used by global banks.",
    },
    {
      title: "⚡ Lightning Performance",
      desc: "Optimized UI with instant loads.",
      info: "Built with performance-first design, the app ensures instant page loads and seamless transitions for an uninterrupted trading experience.",
    },
    {
      title: "🌍 Global Coverage",
      desc: "Trade stocks, crypto, ETFs worldwide.",
      info: "Access real-time data from multiple global exchanges, helping you diversify portfolios across different regions and asset types.",
    },
    {
      title: "📱 Mobile Friendly",
      desc: "Access anywhere, anytime.",
      info: "Our platform is fully responsive and mobile-optimized — track investments and trade on the go with a clean and intuitive interface.",
    },
  ];

  // ====== Scroll Animation ======
  useEffect(() => {
    const sections = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("reveal-in");
        }),
      { threshold: 0.15 }
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="site">
      {/* ===== NAVBAR ===== */}
      <header className="nav">
        <div className="brand">SafeCryptoStocks</div>
        <nav className="links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#insights">Insights</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="actions">
          <button className="btn ghost" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="btn solid" onClick={() => navigate("/signup")}>
            Signup
          </button>
        </div>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section className="hero" id="home">
        <div className="hero-inner">
          <p className="eyebrow">NEXT-GEN INVESTING PLATFORM</p>
          <h1>
            Invest Smarter with <span>Live Insights</span> & Clear Design
          </h1>
          <p className="sub">
            Track markets in real-time, discover trends with AI, and manage your
            portfolio securely — all from one elegant dashboard.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <div className="big">24/7</div>
              <div className="cap">Markets</div>
            </div>
            <div className="stat">
              <div className="big">120+</div>
              <div className="cap">Assets</div>
            </div>
            <div className="stat">
              <div className="big">99.9%</div>
              <div className="cap">Uptime</div>
            </div>
          </div>
        </div>
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="grid-overlay" />
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="section reveal" id="features">
        <h2 className="section-title">Our Key Features</h2>
        <p className="section-sub">
          Click on any feature to explore detailed information.
        </p>
        <div className="cards">
          {features.map((f) => (
            <article
              key={f.title}
              className="card clickable"
              onClick={() => setSelectedFeature(f)}
            >
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ===== MODAL POPUP ===== */}
      {selectedFeature && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedFeature(null)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedFeature.title}</h3>
            <p>{selectedFeature.info}</p>
            <button
              className="btn solid"
              onClick={() => setSelectedFeature(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ===== INSIGHTS PREVIEW ===== */}
      <section className="stripe reveal" id="insights">
        <div className="stripe-inner">
          <div className="pill">Live Insight</div>
          <div className="chat-line">
            <span className="tag">AI</span>
            Portfolio up <strong>+2.4%</strong> today. Top movers: TSLA +3.1%,
            AAPL +2.0%.
          </div>
          <div className="chat-line user">
            <span className="tag">You</span>
            Show me opportunities with growth potential.
          </div>
          <div className="chat-line">
            <span className="tag">AI</span>
            Try NVDA, AMZN, and MSFT — high momentum & stable returns.
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="section reveal" id="about">
        <h2 className="section-title">About SafeCryptoStocks</h2>
        <p className="section-sub narrow">
          We’re redefining investing with simplicity, transparency, and
          security. Our mission: make smart investing accessible for everyone,
          anywhere.
        </p>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="foot">© 2025 SafeCryptoStocks | Designed by Pavan</footer>

      {/* ===== FLOATING CHAT ===== */}
      <button
        className={`chat-fab ${chatOpen ? "open" : ""}`}
        onClick={() => setChatOpen(!chatOpen)}
      >
        💬
      </button>

      <div className={`chat-widget ${chatOpen ? "show" : ""}`}>
        <div className="chat-header">
          AI Assistant
          <button className="close" onClick={() => setChatOpen(false)}>
            ×
          </button>
        </div>
        <div className="chat-body">
          <div className="bmsg">
            Hi Pavan! Markets are rising today. Want live portfolio insights?
          </div>
          <div className="umsg">Yes, show me trending stocks.</div>
          <div className="bmsg">
            Trending: TSLA, NVDA, MSFT — all up 2-3%. Great momentum.
          </div>
        </div>
        <div className="chat-input">
          <input placeholder="Type a message..." />
          <button className="btn solid">Send</button>
        </div>
      </div>
    </div>
  );
}
