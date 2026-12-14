
import { useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, Menu, X, ShieldCheck,
  Ship, Users, TrendingUp, Wallet, Globe2,
  ChevronRight, Mail, MapPin, Send, Compass,
  BookOpen, FileText, Anchor, CircleHelp,
  ClipboardList, Handshake, Clock3, BriefcaseBusiness
} from 'lucide-react'

const LOGO = 'https://ik.imagekit.io/74xswq0gzg/IMG-20261213-WA0050.jpg'

const smoothTransition = {
  duration: 0.75,
  ease: [0.22, 1, 0.36, 1]
}

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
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
      transition={smoothTransition}
    >
      {children}
    </motion.div>
  )
}

function AnimatedLogo() {
  return (
    <motion.img
      src={LOGO}
      alt="IGA Shipbuilding and Repair Yard"
      animate={{
        y: [0, -7, 0],
        rotate: [0, 2, 0, -2, 0]
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        borderRadius: 9
      }}
    />
  )
}

function DeveloperCredit() {
  return (
    <span className="developer-credit">
      Developed By <strong>Joma’s Media</strong>
    </span>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const links = [
    ['Home', '/'],
    ['How It Works', '/how-it-works'],
    ['Resources', '/resources'],
    ['About IGA', '/about'],
    ['Terms & Payouts', '/terms-payouts'],
    ['Contact', '/contact']
  ]

  return (
    <motion.header
      className="site-header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65 }}
    >
      <div className="nav-container">
        <Link
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <motion.img
            src={LOGO}
            alt="IGA logo"
            whileHover={{ rotate: 7, scale: 1.06 }}
          />
          <span>
            <strong>IGA Affiliate</strong>
            <small>SHIP REPAIR YARD</small>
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
            <Link
              to="/login"
              className="nav-login"
              onClick={() => setOpen(false)}
            >
              Login
            </Link>

            <Link
              to="/join"
              className="button button-orange"
              onClick={() => setOpen(false)}
            >
              Become an Affiliate <ArrowRight size={16} />
            </Link>
          </div>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="nav-login">Login</Link>
          <Link to="/join" className="button button-orange">
            Become an Affiliate <ArrowUpRight size={16} />
          </Link>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </motion.header>
  )
}

function Marquee() {
  const items = [
    'CONNECT WITH OPPORTUNITY',
    'SHARE YOUR NETWORK',
    'TRACK YOUR REFERRALS',
    'GROW WITH IGA AFFILIATE'
  ]

  return (
    <div className="marquee">
      <motion.div
        className="marquee-track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 28,
          ease: 'linear',
          repeat: Infinity
        }}
      >
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i}>
            {item} <b>✦</b>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-logo">
            <motion.img
              src={LOGO}
              alt="IGA logo"
              whileHover={{ rotate: 7, scale: 1.06 }}
            />
            <strong>IGA AFFILIATE</strong>
          </div>

          <p>
            The affiliate platform of IGA Shipbuilding and Repair
            Yard Limited. Connect with opportunities through referrals.
          </p>
        </div>

        <div className="footer-column">
          <h4>EXPLORE</h4>
          <Link to="/">Home</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/about">About IGA</Link>
          <Link to="/terms-payouts">Terms & Payouts</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h4>YOUR ACCOUNT</h4>
          <Link to="/join">Become an Affiliate</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-column">
          <h4>CONTACT</h4>
          <span><Mail size={16} /> Official email coming soon</span>
          <span><MapPin size={16} /> Company location to be confirmed</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} IGA Shipbuilding and Repair Yard Limited.
        </span>

        <DeveloperCredit />

        <span>IGA AFFILIATE PLATFORM</span>
      </div>
    </footer>
  )
}

function PageHero({ label, title, accent, description }) {
  return (
    <section className="inner-hero">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={smoothTransition}
        >
          <span className="eyebrow"><span /> {label}</span>
          <h1>{title} <em>{accent}</em></h1>
          <p>{description}</p>
        </motion.div>
      </div>
    </section>
  )
}

function Home() {
  const features = [
    {
      icon: Users,
      title: 'Referral Network',
      text: 'Receive a personal referral link and introduce prospective clients to IGA.'
    },
    {
      icon: TrendingUp,
      title: 'Performance Tracking',
      text: 'Monitor referral activity and follow your conversion progress.'
    },
    {
      icon: Wallet,
      title: 'Commission Records',
      text: 'View your commission records and keep track of payout activity.'
    },
    {
      icon: ShieldCheck,
      title: 'Account Transparency',
      text: 'Access organised records of referrals, earnings and requests.'
    }
  ]

  const steps = [
    {
      icon: Users,
      title: 'Become an Affiliate',
      text: 'Register for an account and provide the required information.'
    },
    {
      icon: Compass,
      title: 'Share Your Referral Link',
      text: 'Introduce potential clients to IGA using your unique referral link.'
    },
    {
      icon: Wallet,
      title: 'Track Your Commissions',
      text: 'Monitor qualifying referrals, commission records and payout requests.'
    }
  ]

  return (
    <>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <div className="hero-content page-container">
          <motion.div
            style={{ width: 76, height: 76, marginBottom: 26 }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <AnimatedLogo />
          </motion.div>

          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span /> OFFICIAL AFFILIATE PROGRAMME
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            Connect. Refer.
            <br />
            <em>Earn. Grow.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
          >
            Build your network, introduce potential clients to IGA
            Shipbuilding and Repair Yard Limited, and track your
            affiliate performance in one place.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >
            <Link to="/join" className="button button-orange button-large">
              Become an Affiliate <ArrowRight size={18} />
            </Link>

            <Link to="/how-it-works" className="button button-outline button-large">
              How It Works
            </Link>
          </motion.div>

          <motion.div
            className="hero-trust"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <ShieldCheck size={18} />
            <span>Track your referrals and commission records</span>
          </motion.div>
        </div>

        <div className="hero-caption">
          <span>IGA SHIPBUILDING & REPAIR YARD LIMITED</span>
          <span>01 / 06</span>
        </div>
      </section>

      <Marquee />

      <section className="trust-strip">
        {[
          [ShieldCheck, 'Referral Tracking'],
          [TrendingUp, 'Performance Insights'],
          [Wallet, 'Commission Records'],
          [Globe2, 'Network Growth']
        ].map(([Icon, label], i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}
          >
            <Icon />
            <span>{label}</span>
          </motion.div>
        ))}
      </section>

      <section className="section section-white">
        <div className="page-container intro-grid">
          <Reveal>
            <span className="eyebrow eyebrow-dark">ABOUT THE PROGRAMME</span>
            <h2>
              Your connections can create <em>opportunities.</em>
            </h2>
          </Reveal>

          <Reveal>
            <p className="intro-copy">
              IGA AFFILIATE provides a structured platform for
              individuals to introduce potential clients to IGA
              Shipbuilding and Repair Yard Limited and monitor
              their referral activity.
            </p>
            <Link to="/about" className="text-link">
              Discover About IGA <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-light">
        <div className="page-container">
          <Reveal className="section-heading">
            <span className="eyebrow eyebrow-dark">WHY BECOME AN AFFILIATE</span>
            <h2>Everything you need to manage <em>your referrals.</em></h2>
            <p>
              An organised platform to help you monitor your affiliate activity.
            </p>
          </Reveal>

          <div className="feature-grid">
            {features.map((item, i) => (
              <Reveal key={item.title}>
                <motion.div className="feature-card" whileHover={{ y: -10 }}>
                  <motion.div
                    className="feature-icon"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2.5 + i * 0.3, repeat: Infinity }}
                  >
                    <item.icon size={24} />
                  </motion.div>
                  <span className="feature-number">0{i + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <ChevronRight className="feature-arrow" />
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      <section className="section process-section">
        <div className="page-container">
          <Reveal className="section-heading">
            <span className="eyebrow">HOW IT WORKS</span>
            <h2>Start in three <em>steps.</em></h2>
            <p>Understand the process and get started with your affiliate account.</p>
          </Reveal>

          <div className="steps-grid">
            {steps.map((item, i) => (
              <Reveal key={item.title}>
                <motion.div className="step-card" whileHover={{ y: -9 }}>
                  <div className="step-top">
                    <span>0{i + 1}</span>
                    <item.icon size={27} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <div className="center-action">
            <Link to="/how-it-works" className="button button-orange">
              See How It Works <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="page-container cta-content">
          <Reveal>
            <span className="eyebrow">YOUR NEXT OPPORTUNITY STARTS HERE</span>
            <h2>
              Turn connections into
              <br />
              <em>opportunities.</em>
            </h2>
            <p>
              Take the next step and become part of the IGA Affiliate Programme.
            </p>
            <Link to="/join" className="button button-orange button-large">
              Become an Affiliate <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function About() {
  return (
    <>
      <PageHero
        label="ABOUT IGA"
        title="Connecting people with"
        accent="opportunities."
        description="Learn about the IGA Affiliate platform and its role in connecting referrals with IGA Shipbuilding and Repair Yard Limited."
      />

      <section className="section section-white">
        <div className="page-container split-section">
          <Reveal>
            <span className="eyebrow eyebrow-dark">WHO WE ARE</span>
            <h2>Introducing <em>IGA Affiliate.</em></h2>
            <p>
              IGA AFFILIATE is the referral platform of IGA
              Shipbuilding and Repair Yard Limited.
            </p>
            <p>
              The platform is designed to help affiliates introduce
              prospective clients, monitor referral activity and
              manage commission and payout records.
            </p>
          </Reveal>

          <Reveal>
            <motion.div className="about-visual" whileHover={{ scale: 1.02 }}>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Ship size={70} strokeWidth={1.1} />
              </motion.div>
              <span>IGA SHIPBUILDING & REPAIR YARD</span>
              <strong>Connections create opportunities.</strong>
            </motion.div>
          </Reveal>
        </div>
      </section>

      <section className="section section-light">
        <div className="page-container">
          <Reveal className="section-heading">
            <span className="eyebrow eyebrow-dark">OUR APPROACH</span>
            <h2>A structured way to manage <em>referrals.</em></h2>
          </Reveal>

          <div className="feature-grid">
            {[
              [Handshake, 'Connections', 'Introduce prospective clients to IGA.'],
              [ShieldCheck, 'Transparency', 'Keep referral and commission records organised.'],
              [TrendingUp, 'Performance', 'Monitor your activity and referral progress.'],
              [Wallet, 'Payout Management', 'Submit and follow payout requests.']
            ].map(([Icon, title, text]) => (
              <Reveal key={title}>
                <motion.div className="feature-card" whileHover={{ y: -8 }}>
                  <div className="feature-icon"><Icon /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function HowItWorks() {
  const steps = [
    ['01', 'Become an Affiliate', 'Create your affiliate account and submit the required registration information.'],
    ['02', 'Receive Your Referral Link', 'Access your unique referral link from your affiliate dashboard.'],
    ['03', 'Share Your Link', 'Introduce prospective clients to IGA through your referral link.'],
    ['04', 'Track Your Referrals', 'Monitor referral activity and conversion updates in your dashboard.'],
    ['05', 'Monitor Commissions', 'View qualifying commission records according to the programme terms.'],
    ['06', 'Request a Payout', 'Submit a payout request through your dashboard for administrative review.']
  ]

  return (
    <>
      <PageHero
        label="HOW IT WORKS"
        title="A simple process."
        accent="Clear tracking."
        description="Follow the steps from registration to referral tracking and payout requests."
      />

      <section className="section section-white">
        <div className="page-container">
          <div className="timeline">
            {steps.map(([number, title, text]) => (
              <Reveal key={number}>
                <motion.div className="timeline-item" whileHover={{ x: 7 }}>
                  <motion.span className="timeline-number" whileHover={{ scale: 1.1 }}>
                    {number}
                  </motion.span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <div className="center-action">
            <Link to="/join" className="button button-orange button-large">
              Become an Affiliate <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function Resources() {
  const resources = [
    [BookOpen, 'Affiliate Getting Started Guide', 'Learn about creating an account, accessing your referral link and navigating your affiliate dashboard.'],
    [ClipboardList, 'Referral Tracking Guide', 'Understand how to monitor referral activity and review the status of your referrals.'],
    [Wallet, 'Commission and Payout Guide', 'Learn where to view commission records and how to submit a payout request.'],
    [CircleHelp, 'Frequently Asked Questions', 'Find answers to common questions about using the affiliate platform.']
  ]

  return (
    <>
      <PageHero
        label="AFFILIATE RESOURCES"
        title="Helpful guides."
        accent="Useful information."
        description="Explore resources designed to help you understand and use the IGA Affiliate platform."
      />

      <section className="section section-light">
        <div className="page-container">
          <Reveal className="section-heading">
            <span className="eyebrow eyebrow-dark">RESOURCE CENTRE</span>
            <h2>Everything starts with <em>understanding.</em></h2>
            <p>Explore the information available to affiliates.</p>
          </Reveal>

          <div className="feature-grid">
            {resources.map(([Icon, title, text], i) => (
              <Reveal key={title}>
                <motion.div className="feature-card" whileHover={{ y: -9 }}>
                  <div className="feature-icon"><Icon /></div>
                  <span className="feature-number">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <p className="form-notice">
            Detailed programme guides and downloadable documents will be published here when officially approved.
          </p>
        </div>
      </section>
    </>
  )
}

function TermsPayouts() {
  const topics = [
    ['Affiliate Registration', 'Affiliate participation requires registration and acceptance of the programme conditions.'],
    ['Referral Attribution', 'Referrals are tracked through the affiliate referral system. Referral eligibility and attribution are subject to programme rules.'],
    ['Commission Calculation', 'Commission rates and qualifying conditions are determined by the programme settings.'],
    ['Payout Requests', 'Affiliates can submit payout requests through their account. Requests are subject to administrative review and approval.'],
    ['Payout Status', 'Payout requests may be shown as pending, approved, rejected or paid as their status changes.'],
    ['Account Integrity', 'Affiliates are expected to provide accurate information and use the platform responsibly.']
  ]

  return (
    <>
      <PageHero
        label="PROGRAMME INFORMATION"
        title="Terms &"
        accent="Payouts."
        description="Important information about affiliate participation, referrals, commissions and payout requests."
      />

      <section className="section section-white">
        <div className="page-container">
          <Reveal className="section-heading">
            <span className="eyebrow eyebrow-dark">PROGRAMME GUIDELINES</span>
            <h2>Know how the programme <em>works.</em></h2>
            <p>Review the programme information before participating.</p>
          </Reveal>

          <div className="timeline">
            {topics.map(([title, text], i) => (
              <Reveal key={title}>
                <motion.div className="timeline-item" whileHover={{ x: 5 }}>
                  <span className="timeline-number">0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="terms-disclaimer">
              <ShieldCheck size={23} />
              <div>
                <strong>Important programme notice</strong>
                <p>
                  The official commission schedule, eligibility rules,
                  payout minimums, processing timelines and complete legal
                  terms must be confirmed and published by IGA before the
                  programme opens to affiliates.
                </p>
              </div>
            </div>
          </Reveal>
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
      <PageHero
        label="CONTACT IGA"
        title="Let's start a"
        accent="conversation."
        description="Have a question about the IGA Affiliate Programme? Send an enquiry."
      />

      <section className="section section-white">
        <div className="page-container contact-grid">
          <Reveal>
            <span className="eyebrow eyebrow-dark">GET IN TOUCH</span>
            <h2>We're here to help.</h2>
            <p>Use the enquiry form to contact the IGA Affiliate team.</p>

            <div className="contact-detail">
              <Mail />
              <div>
                <strong>Email</strong>
                <span>Official contact details coming soon</span>
              </div>
            </div>

            <div className="contact-detail">
              <MapPin />
              <div>
                <strong>Location</strong>
                <span>Company location to be confirmed</span>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <form className="contact-form" onSubmit={submit}>
              <label>
                Your name
                <input required placeholder="Enter your name" />
              </label>

              <label>
                Email address
                <input required type="email" placeholder="you@example.com" />
              </label>

              <label>
                Subject
                <input required placeholder="How can we help?" />
              </label>

              <label>
                Your message
                <textarea required rows="5" placeholder="Write your message..." />
              </label>

              <button className="button button-orange" type="submit">
                Submit Enquiry <Send size={17} />
              </button>

              {sent && (
                <p className="form-notice">
                  This form is currently a visual placeholder. Message delivery
                  will be enabled when the contact backend is connected.
                </p>
              )}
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
        <p>This section is being prepared.</p>
        <Link to="/" className="button button-orange">
          Return Home <ArrowRight size={17} />
        </Link>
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
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms-payouts" element={<TermsPayouts />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/join" element={<Placeholder title="Become an Affiliate" />} />
          <Route path="/login" element={<Placeholder title="Affiliate Login" />} />
          <Route path="/dashboard" element={<Placeholder title="Affiliate Dashboard" />} />
          <Route path="/admin" element={<Placeholder title="Admin Dashboard" />} />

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
