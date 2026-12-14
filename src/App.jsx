
import { useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Anchor, ArrowRight, ArrowUpRight, Menu, X, ShieldCheck,
  Ship, Users, TrendingUp, Wallet, Globe2, CheckCircle2,
  ChevronRight, Clock3, Mail, Phone, MapPin, Facebook,
  Instagram, Linkedin, Send, Compass, BriefcaseBusiness
} from 'lucide-react'

const LOGO = 'https://ik.imagekit.io/74xswq0gzg/IMG-20261213-WA0050.jpg'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
}

function Reveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const links = [
    ['Home', '/'],
    ['About', '/about'],
    ['How It Works', '/how-it-works'],
    ['Contact', '/contact']
  ]

  return (
    <header className="site-header">
      <div className="nav-container">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={LOGO} alt="IGA logo" />
          <span>
            <strong>IGA AFFILIATE</strong>
            <small>SHIPBUILDING & REPAIR YARD</small>
          </span>
        </Link>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([label, path]) => (
            <Link
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              className={location.pathname === path ? 'active' : ''}
            >
              {label}
            </Link>
          ))}
          <div className="mobile-actions">
            <Link to="/login" className="nav-login" onClick={() => setOpen(false)}>Login</Link>
            <Link to="/join" className="button button-orange" onClick={() => setOpen(false)}>Become an Affiliate <ArrowRight size={16} /></Link>
          </div>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="nav-login">Login</Link>
          <Link to="/join" className="button button-orange">Join Now <ArrowUpRight size={16} /></Link>
        </div>

        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src={LOGO} alt="IGA logo" />
            <strong>IGA AFFILIATE</strong>
          </div>
          <p>
            A referral platform for connecting people and opportunities
            with IGA Shipbuilding and Repair Yard Limited.
          </p>
        </div>

        <div className="footer-column">
          <h4>EXPLORE</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h4>YOUR ACCOUNT</h4>
          <Link to="/join">Become an Affiliate</Link>
          <Link to="/login">Affiliate Login</Link>
        </div>

        <div className="footer-column">
          <h4>GET IN TOUCH</h4>
          <span><Mail size={16} /> Contact details coming soon</span>
          <span><MapPin size={16} /> Company location to be confirmed</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} IGA Shipbuilding and Repair Yard Limited.</span>
        <span>IGA AFFILIATE PLATFORM</span>
      </div>
    </footer>
  )
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content page-container">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7 }}>
            <span className="eyebrow"><span /> THE IGA AFFILIATE PROGRAMME</span>
            <h1>Connect. Refer.<br /><em>Earn.</em> Grow.</h1>
            <p>
              Turn your connections into opportunities. Join the IGA
              Affiliate Programme and earn commissions through successful referrals.
            </p>
            <div className="hero-buttons">
              <Link to="/join" className="button button-orange button-large">
                Become an Affiliate <ArrowRight size={18} />
              </Link>
              <Link to="/how-it-works" className="button button-outline button-large">
                Discover How It Works
              </Link>
            </div>
            <div className="hero-trust">
              <ShieldCheck size={18} />
              <span>A transparent referral and commission platform</span>
            </div>
          </motion.div>
        </div>
        <div className="hero-caption">
          <span>IGA SHIPBUILDING & REPAIR YARD LIMITED</span>
          <span>01 / 04</span>
        </div>
      </section>

      <section className="trust-strip">
        <div><ShieldCheck /><span>Transparent Tracking</span></div>
        <div><TrendingUp /><span>Performance Insights</span></div>
        <div><Wallet /><span>Commission Management</span></div>
        <div><Globe2 /><span>Grow Your Network</span></div>
      </section>

      <section className="section section-white">
        <div className="page-container intro-grid">
          <Reveal>
            <span className="eyebrow eyebrow-dark">ABOUT THE PROGRAMME</span>
            <h2>Good connections can create <em>great opportunities.</em></h2>
          </Reveal>
          <Reveal>
            <p className="intro-copy">
              IGA AFFILIATE provides a structured way for individuals to
              introduce potential clients to IGA Shipbuilding and Repair Yard
              Limited and earn commissions on qualifying referrals.
            </p>
            <Link to="/about" className="text-link">Discover our programme <ArrowRight size={17} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-light">
        <div className="page-container">
          <Reveal className="section-heading">
            <span className="eyebrow eyebrow-dark">WHY JOIN US</span>
            <h2>Your network is an <em>opportunity.</em></h2>
            <p>A platform designed to help you manage your referrals and monitor your progress.</p>
          </Reveal>

          <div className="feature-grid">
            {[
              { icon: Users, title: 'Your Referral Network', text: 'Get a personal referral link and introduce potential clients to IGA.' },
              { icon: TrendingUp, title: 'Track Performance', text: 'Monitor referral activity and follow your conversions from your dashboard.' },
              { icon: Wallet, title: 'Manage Earnings', text: 'View your commission records and track your available earnings.' },
              { icon: ShieldCheck, title: 'Clear Records', text: 'Access your referral and commission history in one organised place.' }
            ].map((item, i) => (
              <Reveal key={item.title}>
                <div className="feature-card">
                  <div className="feature-icon"><item.icon size={24} /></div>
                  <span className="feature-number">0{i + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <ChevronRight className="feature-arrow" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="page-container">
          <Reveal className="section-heading">
            <span className="eyebrow">GETTING STARTED</span>
            <h2>Three steps to get <em>moving.</em></h2>
            <p>Start your affiliate journey with a simple process.</p>
          </Reveal>
          <div className="steps-grid">
            {[
              { icon: Users, title: 'Create Your Account', text: 'Register as an affiliate and set up your personal account.' },
              { icon: Compass, title: 'Share Your Link', text: 'Introduce potential clients using your unique referral link.' },
              { icon: Wallet, title: 'Track Your Earnings', text: 'Monitor qualifying referrals, commissions and payout requests.' }
            ].map((item, i) => (
              <Reveal key={item.title}>
                <div className="step-card">
                  <div className="step-top"><span>0{i + 1}</span><item.icon size={27} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="center-action">
            <Link to="/how-it-works" className="button button-orange">Explore the Process <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="page-container cta-content">
          <Reveal>
            <span className="eyebrow">YOUR NEXT OPPORTUNITY STARTS HERE</span>
            <h2>Ready to turn connections<br />into <em>opportunities?</em></h2>
            <p>Join the IGA Affiliate Programme and start building your referral network.</p>
            <Link to="/join" className="button button-orange button-large">Join the Programme <ArrowRight size={18} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function PageHero({ label, title, accent, description }) {
  return (
    <section className="inner-hero">
      <div className="page-container">
        <span className="eyebrow"><span /> {label}</span>
        <h1>{title} <em>{accent}</em></h1>
        <p>{description}</p>
      </div>
    </section>
  )
}

function About() {
  return (
    <>
      <PageHero label="ABOUT IGA AFFILIATE" title="Built around" accent="opportunity." description="Discover the IGA Affiliate Programme and how it connects referrals with business opportunities." />
      <section className="section section-white">
        <div className="page-container split-section">
          <Reveal>
            <span className="eyebrow eyebrow-dark">WHO WE ARE</span>
            <h2>Connecting people with <em>possibilities.</em></h2>
            <p>
              IGA AFFILIATE is the referral platform of IGA Shipbuilding and
              Repair Yard Limited. It is designed to help affiliates introduce
              prospective clients and manage their referral activities.
            </p>
            <p>
              Our goal is to provide a clear and organised experience for
              registration, referral tracking, commission records and payout requests.
            </p>
          </Reveal>
          <Reveal>
            <div className="about-visual">
              <Ship size={70} strokeWidth={1.1} />
              <span>IGA AFFILIATE</span>
              <strong>Connections create opportunities.</strong>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section section-light">
        <div className="page-container">
          <Reveal className="section-heading">
            <span className="eyebrow eyebrow-dark">OUR APPROACH</span>
            <h2>A better way to manage <em>referrals.</em></h2>
          </Reveal>
          <div className="feature-grid">
            <div className="feature-card"><div className="feature-icon"><BriefcaseBusiness /></div><h3>Professional</h3><p>A structured platform for managing affiliate relationships.</p></div>
            <div className="feature-card"><div className="feature-icon"><ShieldCheck /></div><h3>Transparent</h3><p>Clear records of referrals, commissions and payout activity.</p></div>
            <div className="feature-card"><div className="feature-icon"><TrendingUp /></div><h3>Growth-focused</h3><p>Tools to monitor activity and build your referral network.</p></div>
          </div>
        </div>
      </section>
    </>
  )
}

function HowItWorks() {
  const steps = [
    ['01', 'Register', 'Create your affiliate account and submit the required registration information.'],
    ['02', 'Get your referral link', 'Your account will provide a unique referral link for sharing.'],
    ['03', 'Introduce potential clients', 'Share your link and connect prospective clients with IGA.'],
    ['04', 'Track your referrals', 'Monitor referral activity and conversion updates in your dashboard.'],
    ['05', 'Earn qualifying commissions', 'Commissions are recorded according to the programme rules configured by the administrator.'],
    ['06', 'Request a payout', 'Submit a payout request from your dashboard for administrative review.']
  ]

  return (
    <>
      <PageHero label="THE PROCESS" title="Simple steps." accent="Clear progress." description="Understand how registration, referrals, commission tracking and payout requests work." />
      <section className="section section-white">
        <div className="page-container">
          <div className="timeline">
            {steps.map(([number, title, text]) => (
              <Reveal key={number}>
                <div className="timeline-item">
                  <span className="timeline-number">{number}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="center-action">
            <Link to="/join" className="button button-orange button-large">Become an Affiliate <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)

  function submit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <PageHero label="CONTACT US" title="Let's start a" accent="conversation." description="Have a question about the IGA Affiliate Programme? Send us a message." />
      <section className="section section-white">
        <div className="page-container contact-grid">
          <Reveal>
            <span className="eyebrow eyebrow-dark">GET IN TOUCH</span>
            <h2>We're here to help.</h2>
            <p>Use the contact form to send an enquiry about the affiliate programme.</p>
            <div className="contact-detail"><Mail /><div><strong>Email</strong><span>Official contact details coming soon</span></div></div>
            <div className="contact-detail"><Clock3 /><div><strong>Enquiries</strong><span>Messages will be available for review once contact processing is configured.</span></div></div>
          </Reveal>
          <Reveal>
            <form className="contact-form" onSubmit={submit}>
              <label>Your name<input required placeholder="Enter your name" /></label>
              <label>Email address<input required type="email" placeholder="you@example.com" /></label>
              <label>Subject<input required placeholder="How can we help?" /></label>
              <label>Your message<textarea required rows="5" placeholder="Write your message..." /></label>
              <button className="button button-orange" type="submit">Submit Enquiry <Send size={17} /></button>
              {sent && <p className="form-notice">This form is a front-end placeholder. Message delivery will be enabled when the contact backend is connected.</p>}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Placeholder({ title }) {
  return (
    <section className="section section-white placeholder-page">
      <div className="page-container">
        <span className="eyebrow eyebrow-dark">IGA AFFILIATE</span>
        <h1>{title}</h1>
        <p>This section is being prepared. Please check back soon.</p>
        <Link to="/" className="button button-orange">Return Home <ArrowRight size={17} /></Link>
      </div>
    </section>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/join" element={<Placeholder title="Affiliate Registration" />} />
          <Route path="/login" element={<Placeholder title="Affiliate Login" />} />
          <Route path="/dashboard" element={<Placeholder title="Affiliate Dashboard" />} />
          <Route path="/admin" element={<Placeholder title="Administration" />} />
          <Route path="*" element={<Placeholder title="Page Not Found" />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <AnimatedRoutes />
      <Footer />
    </>
  )
}
