import React from 'react';
import './index.css';
import logo from './assets/logo/eco.jpg';
import heroBg from './assets/hero/hero.jpg';
import cloudBird from './assets/about/cloud-bird.png';
import dots from './assets/about/dot.png';
import aboutBg from './assets/about/about-bg.jpg';
import bird from './assets/about/bird.png';
import service1 from './assets/services/pre-bid.jpg';
import service2 from './assets/services/design.jpg';
import service3 from './assets/services/review.jpg';
import service4 from './assets/services/pmc.jpg';
import { Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ChevronDown } from 'lucide-react';

function App() {
  return (
    <div className="app">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container-fluid">
          <div className="top-bar-inner">
            <div className="contact-info">
              <div className="info-item">
                <Mail size={16} strokeWidth={2} />
                <span>contacts@ecospaceinfra.com</span>
              </div>
              <div className="info-item">
                <MapPin size={16} strokeWidth={2} />
                <span>Branch Office: Gurugram, Noida, Raipur and Ranchi</span>
              </div>
            </div>
            <div className="social-links">
              <a href="#"><Facebook size={16} strokeWidth={2} /></a>
              <a href="#"><Twitter size={16} strokeWidth={2} /></a>
              <a href="#"><Instagram size={16} strokeWidth={2} /></a>
              <a href="#"><Linkedin size={16} strokeWidth={2} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="header-main">
        <div className="container-fluid">
          <div className="nav-row">
            <div className="logo">
              <img src={logo} alt="Eco Space Logo" />
            </div>
            <nav className="menu">
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us <ChevronDown size={14} /></a></li>
                <li><a href="#services">Services <ChevronDown size={14} /></a></li>
                <li><a href="#sectors">Sectors <ChevronDown size={14} /></a></li>
                <li><a href="#leadership">Our Leadership</a></li>
                <li><a href="#clientele">Clientele</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#contact">Contact Us</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
          <div className="hero-overlay"></div>
          <div className="container">
            <div className="hero-content">
              <h1>We adopt a 4P's approach, being <span className="hero-span-yellow">Passionate, Purposeful, Precise & Persistent</span> to deliver the task and to meet our client expectation.</h1>
              <a href="#" className="btn-yellow">Know More &gt;&gt;</a>
            </div>
          </div>
        </section>

        {/* Quote Bar */}
        <div className="quote-bar">
          <div className="container">
            <div className="quote-bar-inner">
              <h3>Looking for a Design & Project Management Consultation?</h3>
              <a href="#" className="btn-blue">Get A Quote &gt;&gt;</a>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="about-section" style={{ backgroundImage: `url(${aboutBg})` }}>
          <img src={cloudBird} alt="" className="asset-cloud-bird" />
          <img src={dots} alt="" className="asset-dots" />
          <img src={bird} alt="" className="asset-bird" />
          <div className="container">
            <div className="about-grid">
              <div className="about-content">
                <div className="about-header">
                  <span>About Us</span>
                </div>
                <h2>ECOSPACE INFRASTRUCTURES PVT. LTD.</h2>
                <p>
                  EIPL aims for quality engineering planning, design & project management consultancy services. 
                  Our presence in infra-world is since more than decade led by the team of Subject Matter Experts (SMEs) 
                  with years of comprehensive project execution experience, worked in multiple organization in various 
                  capacities, to meet the Client’s expectation.
                </p>
              </div>

              <div className="vm-card">
                <h3>Vision</h3>
                <p>
                  To become India's leading and trusted Engineering & Project Management consultant, 
                  partnering with clients to develop high quality infrastructure development within time and budget.
                </p>
              </div>

              <div className="vm-card">
                <h3>Mission</h3>
                <p>
                  To provide value creation for Infrastructure development through our 
                  Engineering, Project Management and Techno-Contractual services.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="services-section">
          <div className="container">
            <div className="section-title">
              <span>What We Do</span>
              <h2>Our Services</h2>
            </div>
            <div className="services-grid">
              <div className="service-card">
                <img src={service1} alt="Pre-bid Services" />
                <div className="service-overlay">
                  <h3>Pre-bid Services</h3>
                </div>
              </div>
              <div className="service-card">
                <img src={service2} alt="Detailed Design Engineering" />
                <div className="service-overlay">
                  <h3>Detailed Design Engineering</h3>
                </div>
              </div>
              <div className="service-card">
                <img src={service3} alt="Review Engineering" />
                <div className="service-overlay">
                  <h3>Review Engineering</h3>
                </div>
              </div>
              <div className="service-card">
                <img src={service4} alt="Project Management Consultancy" />
                <div className="service-overlay">
                  <h3>Project Management Consultancy</h3>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
