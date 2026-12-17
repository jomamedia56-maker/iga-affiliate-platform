
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

import {
  Routes,
  Route,
  Link,
  useLocation,
  useParams,
  useNavigate
} from 'react-router-dom'

import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring
} from 'framer-motion'

import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  ShieldCheck,
  Ship,
  Users,
  TrendingUp,
  Wallet,
  Globe2,
  ChevronRight,
  Mail,
  MapPin,
  Send,
  Compass,
  BookOpen,
  Anchor,
  CircleHelp,
  ClipboardList,
  Handshake,
  Sparkles,
  Phone,
  Clock
} from 'lucide-react'

import {
  AffiliateLogin,
  AffiliateRegistration,
  AffiliateDashboard,
  AffiliateForgotPassword,
  AffiliateResetPassword,
  AdminLogin
} from './AccountPages.jsx'

import AdminDashboard from './AdminPages.jsx'
import AdminWebsiteSettingsPage from './AdminWebsiteSettingsPage.jsx'
import { supabase } from './supabase.js'

/* =====================================================
   WEBSITE SETTINGS
===================================================== */

const DEFAULTS = {
  siteName: 'IGASHIP AFFILIATE',
  companyName: 'IGA Shipbuilding and Repair Yard Limited',
  logoUrl: 'https://ik.imagekit.io/74xswq0gzg/IMG-20261213-WA0050.jpg',
  faviconUrl: '',
  primaryColor: '#F36A2B',
  secondaryColor: '#0B203B',
  backgroundColor: '#F3F5F9',
  fontFamily: 'Manrope',
  websiteUrl: 'https://iga-affiliate-platform.jomamedia.com.ng',

  announcementEnabled: false,
  announcementText: '',
  announcementLink: '',

  heroLabel: 'OFFICIAL AFFILIATE PROGRAMME',
  heroTitle: 'Connect. Refer. Earn. Grow.',
  heroDescription: 'Build your network, introduce potential clients to IGA Shipbuilding and Repair Yard Limited, and track your affiliate performance in one place.',
  heroImage: '',
  heroButtonText: 'Become an Affiliate',
  heroButtonLink: '/join',

  aboutTitle: 'Your connections can create opportunities.',
  aboutText: 'IGASHIP AFFILIATE provides a structured platform for individuals to introduce potential clients to IGA Shipbuilding and Repair Yard Limited and monitor their referral activity.',
  aboutImage: '',

  servicesTitle: 'Our Programme',
  servicesDescription: 'Discover the opportunities available through the IGASHIP AFFILIATE programme.',

  showAbout: true,
  showServices: true,
  showResources: true,
  showContact: true,
  showSocials: true,
  showOurWork: true,

  contactEmail: '',
  contactEmail2: '',
  contactPhone: '',
  contactPhone2: '',
  contactWhatsApp: '',
  contactPerson: '',
  contactAddress: '',
  contactLocation: '',
  contactCity: '',
  contactState: '',
  contactCountry: 'Nigeria',
  contactMapUrl: '',
  contactOfficeHours: '',
  contactSupportHours: '',

  instagram: '',
  facebook: '',
  tiktok: '',
  linkedin: '',
  youtube: '',
  x: '',

  footerDescription: 'The affiliate platform of IGA Shipbuilding and Repair Yard Limited.',
  footerCopyright: 'IGA Shipbuilding and Repair Yard Limited. All rights reserved.',
  footerDeveloper: 'Developed By Joma’s Media',

  seoTitle: 'IGASHIP AFFILIATE | IGA Shipbuilding and Repair Yard',
  seoDescription: 'Connect with opportunities through the IGASHIP AFFILIATE programme.',
  seoKeywords: 'IGASHIP, affiliate programme, IGA Shipbuilding',

  maintenanceTitle: 'We’ll Be Back Soon',
  maintenanceMessage: 'Our website is undergoing scheduled maintenance. Please check back shortly.',
  maintenanceContact: ''
}

const SettingsContext = createContext({
  settings: DEFAULTS,
  maintenance: false,
  settingsLoaded: false
})

function useSiteSettings() {
  return useContext(SettingsContext)
}

function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULTS)
  const [maintenance, setMaintenance] = useState(false)
  const [settingsLoaded, setSettingsLoaded] = useState(false)

  useEffect(() => {
    let active = true

    async function loadSettings() {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', true)
        .maybeSingle()

      if (!active) return

      if (error) {
        console.error('Website settings could not be loaded:', error)
        setSettingsLoaded(true)
        return
      }

      if (data) {
        setSettings({
          ...DEFAULTS,
          ...(data.site_content || {})
        })

        setMaintenance(Boolean(data.maintenance_enabled))
      }

      setSettingsLoaded(true)
    }

    loadSettings()

    const channel = supabase
      .channel('igaship-live-website-settings')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'site_settings',
          filter: 'id=eq.true'
        },
        payload => {
          if (!active) return

          if (payload.eventType === 'DELETE') {
            setSettings(DEFAULTS)
            setMaintenance(false)
            return
          }

          const row = payload.new

          if (row) {
            setSettings({
              ...DEFAULTS,
              ...(row.site_content || {})
            })

            setMaintenance(Boolean(row.maintenance_enabled))
          }
        }
      )
      .subscribe(status => {
        if (status === 'CHANNEL_ERROR') {
          console.error('Website live updates could not connect.')
        }
      })

    return () => {
      active = false
      supabase.removeChannel(channel)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement

    root.style.setProperty(
      '--iga-primary',
      settings.primaryColor || DEFAULTS.primaryColor
    )

    root.style.setProperty(
      '--iga-secondary',
      settings.secondaryColor || DEFAULTS.secondaryColor
    )

    root.style.setProperty(
      '--iga-background',
      settings.backgroundColor || DEFAULTS.backgroundColor
    )

    root.style.setProperty(
      '--iga-font',
      settings.fontFamily || DEFAULTS.fontFamily
    )

    document.body.style.fontFamily =
      `${settings.fontFamily || DEFAULTS.fontFamily}, sans-serif`

    document.title =
      settings.seoTitle || settings.siteName || DEFAULTS.seoTitle

    let description = document.querySelector('meta[name="description"]')

    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }

    description.content =
      settings.seoDescription || DEFAULTS.seoDescription

    let keywords = document.querySelector('meta[name="keywords"]')

    if (!keywords) {
      keywords = document.createElement('meta')
      keywords.name = 'keywords'
      document.head.appendChild(keywords)
    }

    keywords.content =
      settings.seoKeywords || DEFAULTS.seoKeywords

    if (settings.faviconUrl) {
      let favicon = document.querySelector('link[rel="icon"]')

      if (!favicon) {
        favicon = document.createElement('link')
        favicon.rel = 'icon'
        document.head.appendChild(favicon)
      }

      favicon.href = settings.faviconUrl
    }
  }, [settings])

  return (
    <SettingsContext.Provider
      value={{ settings, maintenance, settingsLoaded }}
    >
      {children}
    </SettingsContext.Provider>
  )
}

/* =====================================================
   ANIMATION SETTINGS
===================================================== */

const ease = [0.22, 1, 0.36, 1]

const spring = {
  type: 'spring',
  stiffness: 180,
  damping: 18
}

const fadeUp = {
  hidden: { opacity: 0, y: 45, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease }
  }
}

const popIn = {
  hidden: { opacity: 0, scale: 0.75, y: 35 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 14
    }
  }
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

function PopOut({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={popIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  )
}

function AnimatedLogo({ size = 43 }) {
  const { settings } = useSiteSettings()

  return (
    <motion.img
      src={settings.logoUrl || DEFAULTS.logoUrl}
      alt={settings.siteName || DEFAULTS.siteName}
      style={{
        width: size,
        height: size,
        maxWidth: size,
        objectFit: 'contain',
        borderRadius: 6,
        flexShrink: 0
      }}
      animate={{ y: [0, -3, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
      whileHover={{ scale: 1.08, rotate: 4 }}
    />
  )
}

/* =====================================================
   PREMIUM WEBSITE LOADER
===================================================== */

function WebsiteLoader() {
  const { settings } = useSiteSettings()
  const logo = settings.logoUrl || DEFAULTS.logoUrl

  const pieces = [
    { x: -70, y: -70, position: '0% 0%' },
    { x: 70, y: -70, position: '100% 0%' },
    { x: -70, y: 70, position: '0% 100%' },
    { x: 70, y: 70, position: '100% 100%' }
  ]

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.035 }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#06152D',
        color: '#fff'
      }}
    >
      <motion.div
        style={{
          position: 'absolute',
          width: 280,
          height: 280,
          borderRadius: '50%',
          background: 'rgba(243,106,43,0.10)',
          filter: 'blur(75px)'
        }}
        animate={{
          scale: [0.85, 1.15, 0.85],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />

      <div
        style={{
          position: 'relative',
          width: 140,
          height: 140,
          display: 'grid',
          placeItems: 'center'
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            inset: -14,
            borderRadius: '50%',
            border: '1px solid rgba(243,106,43,0.35)',
            borderTop: '2px solid #F36A2B',
            borderRight: '2px solid #D9A16F'
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear'
          }}
        />

        <motion.div
          style={{
            position: 'absolute',
            inset: -5,
            borderRadius: '50%',
            border: '1px solid rgba(217,161,111,0.2)',
            borderBottom: '2px solid #D9A16F'
          }}
          animate={{ rotate: -360 }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'linear'
          }}
        />

        <div
          style={{
            position: 'relative',
            width: 100,
            height: 100,
            filter: 'drop-shadow(0 0 16px rgba(243,106,43,0.22))'
          }}
        >
          {pieces.map((piece, index) => (
            <motion.div
              key={index}
              initial={{
                x: piece.x,
                y: piece.y,
                rotate: index % 2 === 0 ? -35 : 35,
                opacity: 0,
                scale: 0.45
              }}
              animate={{
                x: 0,
                y: 0,
                rotate: 0,
                opacity: 1,
                scale: 1
              }}
              transition={{
                delay: 0.2 + index * 0.13,
                type: 'spring',
                stiffness: 125,
                damping: 13,
                mass: 0.8
              }}
              style={{
                position: 'absolute',
                width: '50%',
                height: '50%',
                left: index % 2 === 0 ? 0 : '50%',
                top: index < 2 ? 0 : '50%',
                backgroundImage: `url("${logo}")`,
                backgroundSize: '200% 200%',
                backgroundPosition: piece.position,
                backgroundRepeat: 'no-repeat'
              }}
            />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        style={{
          textAlign: 'center',
          marginTop: 38,
          padding: '0 20px'
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 900,
            letterSpacing: 3,
            color: '#D9A16F',
            marginBottom: 13
          }}
        >
          {settings.siteName || DEFAULTS.siteName}
        </div>

        <motion.div
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: '#CBD5E1',
            letterSpacing: 1.5
          }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 1.5,
            repeat: Infinity
          }}
        >
          PREPARING YOUR EXPERIENCE
        </motion.div>
      </motion.div>

      <div
        style={{
          width: 145,
          height: 3,
          borderRadius: 20,
          background: 'rgba(255,255,255,0.12)',
          overflow: 'hidden',
          marginTop: 25
        }}
      >
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
          style={{
            height: '100%',
            borderRadius: 20,
            background: 'linear-gradient(90deg,#F36A2B,#D9A16F)'
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 35,
          fontSize: 10,
          color: '#718096',
          letterSpacing: 2
        }}
      >
        POWERED BY IGASHIP
      </div>
    </motion.div>
  )
}

function DeveloperCredit() {
  const { settings } = useSiteSettings()

  return (
    <span className="developer-credit">
      {settings.footerDeveloper || 'Developed By Joma’s Media'}
    </span>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001
  })

  const { settings } = useSiteSettings()

  return (
    <motion.div
      style={{
        scaleX,
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: settings.primaryColor || DEFAULTS.primaryColor,
        transformOrigin: '0%',
        zIndex: 2000
      }}
    />
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

/* =====================================================
   ANNOUNCEMENT
===================================================== */

function AnnouncementBar() {
  const { settings } = useSiteSettings()

  if (!settings.announcementEnabled || !settings.announcementText) {
    return null
  }

  const content = (
    <div className="iga-announcement-content">
      <Sparkles size={15} />
      <span>{settings.announcementText}</span>
      {settings.announcementLink && <ArrowUpRight size={15} />}
    </div>
  )

  return (
    <div
      style={{
        background: settings.primaryColor || DEFAULTS.primaryColor,
        color: '#fff',
        padding: '11px 16px',
        textAlign: 'center',
        fontSize: 12,
        fontWeight: 800
      }}
    >
      {settings.announcementLink ? (
        <a
          href={settings.announcementLink}
          style={{ color: 'inherit', textDecoration: 'none' }}
        >
          {content}
        </a>
      ) : content}

      <style>{`
        .iga-announcement-content {
          display:flex;
          align-items:center;
          justify-content:center;
          gap:9px;
          flex-wrap:wrap;
        }
      `}</style>
    </div>
  )
}

/* =====================================================
   HEADER WITH OUR WORK NAVIGATION
===================================================== */

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { settings } = useSiteSettings()

  const links = [
    ['Home', '/'],
    ['How It Works', '/how-it-works', settings.showServices],
    ['Our Work', '/#our-work', settings.showOurWork !== false],
    ['Resources', '/resources', settings.showResources],
    ['About IGA', '/about', settings.showAbout],
    ['Terms & Payouts', '/terms-payouts'],
    ['Contact', '/contact', settings.showContact]
  ].filter(item => item.length === 2 || item[2] !== false)

  function handleNavigation(event, path) {
    setOpen(false)

    if (path !== '/#our-work') return

    event.preventDefault()

    if (location.pathname === '/') {
      document.getElementById('our-work')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })

      return
    }

    navigate('/#our-work')
  }

  return (
    <motion.header
      className="site-header"
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.75, ease }}
    >
      <div className="nav-container">
        <Link
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <AnimatedLogo size={42} />
          <span>
            <strong>{settings.siteName || DEFAULTS.siteName}</strong>
            <small>SHIP REPAIR YARD</small>
          </span>
        </Link>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([label, path], i) => (
            <motion.div
              key={path}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                to={path}
                onClick={event => handleNavigation(event, path)}
                className={
                  path === '/#our-work'
                    ? ''
                    : location.pathname === path ? 'active' : ''
                }
              >
                {label}
              </Link>
            </motion.div>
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
          <Link to="/login" className="nav-login">
            Login
          </Link>

          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Link to="/join" className="button button-orange">
              Become an Affiliate <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={open ? 'close' : 'menu'}
              initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
            >
              {open ? <X /> : <Menu />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
    </motion.header>
  )
}

/* =====================================================
   MARQUEE AND FOOTER
===================================================== */

function Marquee() {
  const items = [
    'CONNECT WITH OPPORTUNITY',
    'SHARE YOUR NETWORK',
    'TRACK YOUR REFERRALS',
    'GROW WITH IGASHIP AFFILIATE'
  ]

  return (
    <div className="marquee">
      <motion.div
        className="marquee-track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 32,
          ease: 'linear',
          repeat: Infinity
        }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i}>
            {item}<b>✦</b>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

function Footer() {
  const { settings } = useSiteSettings()

  const socials = [
    ['Instagram', settings.instagram],
    ['Facebook', settings.facebook],
    ['TikTok', settings.tiktok],
    ['LinkedIn', settings.linkedin],
    ['YouTube', settings.youtube],
    ['X', settings.x]
  ].filter(([, url]) => url)

  const address = [
    settings.contactAddress,
    settings.contactLocation,
    settings.contactCity,
    settings.contactState,
    settings.contactCountry
  ].filter(Boolean).join(', ')

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-logo">
            <AnimatedLogo size={43} />
            <strong>{settings.siteName || DEFAULTS.siteName}</strong>
          </div>

          <p>{settings.footerDescription || DEFAULTS.footerDescription}</p>

          {settings.showSocials && socials.length > 0 && (
            <div className="iga-footer-socials">
              {socials.map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                >
                  {name}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="footer-column">
          <h4>EXPLORE</h4>
          <Link to="/">Home</Link>
          {settings.showServices && <Link to="/how-it-works">How It Works</Link>}
          {settings.showOurWork !== false && (
            <Link to="/#our-work">Our Work</Link>
          )}
          {settings.showResources && <Link to="/resources">Resources</Link>}
          {settings.showAbout && <Link to="/about">About IGA</Link>}
          <Link to="/terms-payouts">Terms & Payouts</Link>
          {settings.showContact && <Link to="/contact">Contact</Link>}
        </div>

        <div className="footer-column">
          <h4>YOUR ACCOUNT</h4>
          <Link to="/join">Become an Affiliate</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-column">
          <h4>CONTACT</h4>

          {settings.contactEmail && (
            <a href={`mailto:${settings.contactEmail}`}>
              <Mail size={16} /> {settings.contactEmail}
            </a>
          )}

          {settings.contactEmail2 && (
            <a href={`mailto:${settings.contactEmail2}`}>
              <Mail size={16} /> {settings.contactEmail2}
            </a>
          )}

          {settings.contactPhone && (
            <a href={`tel:${settings.contactPhone}`}>
              <Phone size={16} /> {settings.contactPhone}
            </a>
          )}

          {address && (
            <span><MapPin size={16} /> {address}</span>
          )}

          {settings.contactOfficeHours && (
            <span><Clock size={16} /> {settings.contactOfficeHours}</span>
          )}

          {!settings.contactEmail && !settings.contactPhone && !address && (
            <span>Contact information will be published here.</span>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {settings.footerCopyright || DEFAULTS.footerCopyright}
        </span>
        <DeveloperCredit />
        <span>{settings.siteName || DEFAULTS.siteName}</span>
      </div>

      <style>{`
        .iga-footer-socials {
          display:flex;
          flex-wrap:wrap;
          gap:12px;
          margin-top:15px;
        }
        .iga-footer-socials a {
          color:#D9A16F;
          font-size:11px;
          text-decoration:none;
        }
      `}</style>
    </footer>
  )
}

/* =====================================================
   REUSABLE PAGE COMPONENTS
===================================================== */

function PageHero({ label, title, accent, description }) {
  return (
    <section className="inner-hero">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="eyebrow"><span /> {label}</span>
          <motion.h1
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease }}
          >
            {title} <em>{accent}</em>
          </motion.h1>
          <p>{description}</p>
        </motion.div>
      </div>
    </section>
  )
}

function SectionHeading({ label, title, accent, description }) {
  return (
    <Reveal className="section-heading">
      <span className="eyebrow eyebrow-dark">{label}</span>
      <motion.h2
        initial={{ opacity: 0, y: 25, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease }}
      >
        {title} <em>{accent}</em>
      </motion.h2>
      {description && <p>{description}</p>}
    </Reveal>
  )
}

function FeatureCard({ icon: Icon, title, text, number }) {
  return (
    <PopOut>
      <motion.div
        className="feature-card"
        whileHover={{
          y: -10,
          scale: 1.025,
          boxShadow: '0 20px 45px rgba(6,21,45,0.12)'
        }}
        whileTap={{ scale: 0.98 }}
        transition={spring}
      >
        <motion.div
          className="feature-icon"
          whileHover={{ rotate: -10, scale: 1.13 }}
          transition={spring}
        >
          <Icon size={24} />
        </motion.div>

        {number && <span className="feature-number">{number}</span>}
        <h3>{title}</h3>
        <p>{text}</p>

        <motion.div className="feature-arrow" whileHover={{ x: 6 }}>
          <ChevronRight />
        </motion.div>
      </motion.div>
    </PopOut>
  )
}

/* =====================================================
   OUR WORK GALLERY
===================================================== */

function OurWork() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  useEffect(() => {
    let active = true

    async function loadProjects() {
      const { data, error } = await supabase
        .from('our_work_projects')
        .select(`
          id,
          title,
          description,
          category,
          image_url,
          video_url,
          created_at,
          sort_order
        `)
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false })

      if (!active) return

      if (error) {
        console.error('Unable to load projects:', error)
      } else {
        setProjects(data || [])
      }

      setLoading(false)
    }

    loadProjects()

    const channel = supabase
      .channel('igaship-public-our-work')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'our_work_projects'
        },
        () => {
          loadProjects()
        }
      )
      .subscribe(status => {
        if (status === 'CHANNEL_ERROR') {
          console.error('Our Work live updates could not connect.')
        }
      })

    return () => {
      active = false
      supabase.removeChannel(channel)
    }
  }, [])

  // Scroll to OUR WORK after navigating from another page.
  // This waits until the published projects have finished loading.
  useEffect(() => {
    if (
      location.hash === '#our-work' &&
      !loading &&
      projects.length > 0
    ) {
      const timer = setTimeout(() => {
        document.getElementById('our-work')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }, 150)

      return () => clearTimeout(timer)
    }
  }, [location.hash, loading, projects.length])

  if (loading || projects.length === 0) {
    return null
  }

  return (
    <section className="section section-white" id="our-work">
      <div className="page-container">
        <SectionHeading
          label="OUR WORK"
          title="Projects and"
          accent="experience."
          description="Explore selected projects and activities from IGA Shipbuilding and Repair Yard Limited."
        />

        <div className="iga-work-grid">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <motion.article
                className="iga-work-card"
                whileHover={{ y: -8 }}
                transition={spring}
              >
                {project.video_url ? (
                  <video
                    src={project.video_url}
                    poster={project.image_url || undefined}
                    controls
                    playsInline
                    preload="metadata"
                  />
                ) : project.image_url ? (
                  <img
                    src={project.image_url}
                    alt={project.title}
                    loading="lazy"
                  />
                ) : (
                  <div className="iga-work-placeholder">
                    <Ship size={42} />
                  </div>
                )}

                <div className="iga-work-info">
                  <span>{project.category || 'IGA PROJECT'}</span>
                  <h3>{project.title}</h3>

                  {project.description && (
                    <p>{project.description}</p>
                  )}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .iga-work-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .iga-work-card {
          overflow: hidden;
          background: #fff;
          border: 1px solid #E5EAF1;
          border-radius: 15px;
          box-shadow: 0 8px 25px rgba(6,21,45,.05);
          height: 100%;
        }

        .iga-work-card > img,
        .iga-work-card > video,
        .iga-work-placeholder {
          width: 100%;
          height: 230px;
          display: block;
          object-fit: cover;
          background: #06152D;
        }

        .iga-work-placeholder {
          display: grid;
          place-items: center;
          color: #D9A16F;
        }

        .iga-work-info {
          padding: 20px;
        }

        .iga-work-info > span {
          color: #F36A2B;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .iga-work-info h3 {
          color: #0B203B;
          font-size: 18px;
          margin: 10px 0;
        }

        .iga-work-info p {
          color: #64748B;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        @media(max-width: 850px) {
          .iga-work-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media(max-width: 560px) {
          .iga-work-grid {
            grid-template-columns: 1fr;
          }

          .iga-work-card > img,
          .iga-work-card > video,
          .iga-work-placeholder {
            height: 220px;
          }
        }
      `}</style>
    </section>
  )
}

/* =====================================================
   HOMEPAGE
===================================================== */

function Home() {
  const { settings } = useSiteSettings()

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
        <div
          className="hero-image"
          style={settings.heroImage ? {
            backgroundImage: `url("${settings.heroImage}")`
          } : {}}
        />
        <div className="hero-overlay" />

        <div className="hero-content page-container">
          <motion.div
            style={{ width: 53, height: 53, marginBottom: 25 }}
            initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, type: 'spring' }}
          >
            <AnimatedLogo size={53} />
          </motion.div>

          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span /> {settings.heroLabel}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 55, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease }}
          >
            {settings.heroTitle}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {settings.heroDescription}
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.div whileHover={{ scale: 1.055, y: -4 }} whileTap={{ scale: 0.96 }}>
              <Link
                to={settings.heroButtonLink || '/join'}
                className="button button-orange button-large"
              >
                {settings.heroButtonText || 'Become an Affiliate'}
                <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04, y: -3 }} whileTap={{ scale: 0.97 }}>
              <Link to="/how-it-works" className="button button-outline button-large">
                How It Works
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-trust"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ShieldCheck size={18} />
            <span>Track your referrals and commission records</span>
          </motion.div>
        </div>

        <div className="hero-caption">
          <span>{settings.companyName || DEFAULTS.companyName}</span>
          <span>01 / 06</span>
        </div>

        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '8%',
            top: '18%',
            color: 'rgba(255,255,255,.16)'
          }}
          animate={{ y: [0, 20, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        >
          <Anchor size={65} strokeWidth={0.8} />
        </motion.div>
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
            initial={{ opacity: 0, y: 25, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, ...spring }}
            whileHover={{ y: -7, scale: 1.05 }}
          >
            <Icon />
            <span>{label}</span>
          </motion.div>
        ))}
      </section>

      {settings.showAbout && (
        <section className="section section-white">
          <div className="page-container intro-grid">
            <Reveal>
              <span className="eyebrow eyebrow-dark">ABOUT THE PROGRAMME</span>
              <motion.h2
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={spring}
              >
                {settings.aboutTitle}
              </motion.h2>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="intro-copy">{settings.aboutText}</p>
              <Link to="/about" className="text-link">
                Discover About IGA <ArrowRight size={17} />
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {settings.showServices && (
        <section className="section section-light">
          <div className="page-container">
            <SectionHeading
              label="WHY BECOME AN AFFILIATE"
              title={settings.servicesTitle || 'Our Programme'}
              accent=""
              description={settings.servicesDescription}
            />

            <div className="feature-grid">
              {features.map((item, i) => (
                <FeatureCard key={item.title} {...item} number={`0${i + 1}`} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Marquee />

      <section className="section process-section">
        <div className="page-container">
          <SectionHeading
            label="HOW IT WORKS"
            title="Start in three"
            accent="steps."
            description="Understand the process and get started with your affiliate account."
          />

          <div className="steps-grid">
            {steps.map((item, i) => (
              <PopOut key={item.title}>
                <motion.div
                  className="step-card"
                  whileHover={{ y: -10, scale: 1.025 }}
                  transition={spring}
                >
                  <div className="step-top">
                    <span>0{i + 1}</span>
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.3
                      }}
                    >
                      <item.icon size={27} />
                    </motion.div>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.div>
              </PopOut>
            ))}
          </div>

          <div className="center-action">
            <Link to="/how-it-works" className="button button-orange">
              See How It Works <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {settings.showOurWork !== false && <OurWork />}

      <section className="cta-section">
        <div className="page-container cta-content">
          <Reveal>
            <motion.div
              animate={{ y: [0, -5, 0], rotate: [0, 3, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{ display: 'inline-flex', color: '#D9A16F' }}
            >
              <Sparkles size={30} />
            </motion.div>

            <span className="eyebrow">YOUR NEXT OPPORTUNITY STARTS HERE</span>
            <h2>Turn connections into<br /><em>opportunities.</em></h2>
            <p>Take the next step and become part of the IGASHIP Affiliate Programme.</p>

            <motion.div whileHover={{ scale: 1.06, y: -4 }} whileTap={{ scale: 0.96 }}>
              <Link to="/join" className="button button-orange button-large">
                Become an Affiliate <ArrowRight size={18} />
              </Link>
            </motion.div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

/* =====================================================
   ABOUT PAGE
===================================================== */

function About() {
  const { settings } = useSiteSettings()

  const items = [
    [Handshake, 'Connections', 'Introduce prospective clients to IGA.'],
    [ShieldCheck, 'Transparency', 'Keep referral and commission records organised.'],
    [TrendingUp, 'Performance', 'Monitor your activity and referral progress.'],
    [Wallet, 'Payout Management', 'Submit and follow payout requests.']
  ]

  return (
    <>
      <PageHero
        label="ABOUT IGA"
        title="Connecting people with"
        accent="opportunities."
        description="Learn about the IGASHIP AFFILIATE platform and its role in connecting referrals with IGA Shipbuilding and Repair Yard Limited."
      />

      <section className="section section-white">
        <div className="page-container split-section">
          <Reveal>
            <span className="eyebrow eyebrow-dark">WHO WE ARE</span>
            <h2>{settings.aboutTitle}</h2>
            <p>{settings.aboutText}</p>
            <p>
              The platform helps affiliates introduce prospective clients,
              monitor referral activity and manage commission and payout records.
            </p>
          </Reveal>

          <PopOut>
            <motion.div className="about-visual" whileHover={{ scale: 1.025 }}>
              {settings.aboutImage ? (
                <img
                  src={settings.aboutImage}
                  alt="About the company"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: 'inherit'
                  }}
                />
              ) : (
                <>
                  <motion.div
                    animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                  >
                    <Ship size={70} strokeWidth={1.1} />
                  </motion.div>
                  <span>{settings.companyName}</span>
                  <strong>Connections create opportunities.</strong>
                </>
              )}
            </motion.div>
          </PopOut>
        </div>
      </section>

      <section className="section section-light">
        <div className="page-container">
          <SectionHeading
            label="OUR APPROACH"
            title="A structured way to manage"
            accent="referrals."
          />
          <div className="feature-grid">
            {items.map(([Icon, title, text], i) => (
              <FeatureCard
                key={title}
                icon={Icon}
                title={title}
                text={text}
                number={`0${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/* =====================================================
   HOW IT WORKS
===================================================== */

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
                <motion.div
                  className="timeline-item"
                  whileHover={{ x: 7, backgroundColor: '#FAFBFD' }}
                >
                  <motion.span
                    className="timeline-number"
                    whileHover={{ scale: 1.15, rotate: 5 }}
                  >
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

/* =====================================================
   RESOURCES
===================================================== */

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
        description="Explore resources designed to help you understand and use the IGASHIP AFFILIATE platform."
      />

      <section className="section section-light">
        <div className="page-container">
          <SectionHeading
            label="RESOURCE CENTRE"
            title="Everything starts with"
            accent="understanding."
            description="Explore the information available to affiliates."
          />

          <div className="feature-grid">
            {resources.map(([Icon, title, text], i) => (
              <FeatureCard
                key={title}
                icon={Icon}
                title={title}
                text={text}
                number={`0${i + 1}`}
              />
            ))}
          </div>

          <Reveal>
            <p className="form-notice">
              Detailed programme guides and downloadable documents will be published here when officially approved.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}

/* =====================================================
   TERMS AND PAYOUTS
===================================================== */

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
          <SectionHeading
            label="PROGRAMME GUIDELINES"
            title="Know how the programme"
            accent="works."
            description="Review the programme information before participating."
          />

          <div className="timeline">
            {topics.map(([title, text], i) => (
              <Reveal key={title}>
                <motion.div className="timeline-item" whileHover={{ x: 6 }}>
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
                  The official commission schedule, eligibility rules, payout minimums,
                  processing timelines and complete legal terms must be confirmed and
                  published by IGA before the programme opens to affiliates.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

/* =====================================================
   CONTACT
===================================================== */

function Contact() {
  const { settings } = useSiteSettings()
  const [sent, setSent] = useState(false)

  const address = [
    settings.contactAddress,
    settings.contactLocation,
    settings.contactCity,
    settings.contactState,
    settings.contactCountry
  ].filter(Boolean).join(', ')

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
        description="Have a question about the IGASHIP AFFILIATE Programme? Send an enquiry."
      />

      <section className="section section-white">
        <div className="page-container contact-grid">
          <Reveal>
            <span className="eyebrow eyebrow-dark">GET IN TOUCH</span>
            <h2>We're here to help.</h2>
            <p>
              {settings.contactPerson
                ? `Contact ${settings.contactPerson} for enquiries.`
                : 'Use the contact information below to reach the IGASHIP AFFILIATE team.'}
            </p>

            {settings.contactEmail && (
              <div className="contact-detail">
                <Mail />
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${settings.contactEmail}`}>
                    {settings.contactEmail}
                  </a>
                </div>
              </div>
            )}

            {settings.contactEmail2 && (
              <div className="contact-detail">
                <Mail />
                <div>
                  <strong>Alternative email</strong>
                  <a href={`mailto:${settings.contactEmail2}`}>
                    {settings.contactEmail2}
                  </a>
                </div>
              </div>
            )}

            {settings.contactPhone && (
              <div className="contact-detail">
                <Phone />
                <div>
                  <strong>Phone</strong>
                  <a href={`tel:${settings.contactPhone}`}>
                    {settings.contactPhone}
                  </a>
                </div>
              </div>
            )}

            {settings.contactWhatsApp && (
              <div className="contact-detail">
                <Phone />
                <div>
                  <strong>WhatsApp</strong>
                  <a
                    href={`https://wa.me/${settings.contactWhatsApp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            )}

            {address && (
              <div className="contact-detail">
                <MapPin />
                <div>
                  <strong>Location</strong>
                  <span>{address}</span>
                  {settings.contactMapUrl && (
                    <a
                      href={settings.contactMapUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View on map
                    </a>
                  )}
                </div>
              </div>
            )}

            {settings.contactOfficeHours && (
              <div className="contact-detail">
                <Clock />
                <div>
                  <strong>Office hours</strong>
                  <span>{settings.contactOfficeHours}</span>
                </div>
              </div>
            )}

            {settings.contactSupportHours && (
              <div className="contact-detail">
                <Clock />
                <div>
                  <strong>Support hours</strong>
                  <span>{settings.contactSupportHours}</span>
                </div>
              </div>
            )}
          </Reveal>

          <PopOut>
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

              <motion.button
                className="button button-orange"
                type="submit"
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
              >
                Submit Enquiry <Send size={17} />
              </motion.button>

              {sent && (
                <p className="form-notice">
                  The enquiry form is not connected to a message-delivery service yet.
                  Please use the official contact details shown on this page.
                </p>
              )}
            </form>
          </PopOut>
        </div>
      </section>
    </>
  )
}

/* =====================================================
   MAINTENANCE PAGE
===================================================== */

function MaintenancePage() {
  const { settings } = useSiteSettings()

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 25,
        textAlign: 'center',
        color: '#fff',
        background: settings.secondaryColor || '#06152D'
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        style={{ maxWidth: 520 }}
      >
        <AnimatedLogo size={75} />

        <div
          style={{
            color: settings.primaryColor || '#F36A2B',
            fontWeight: 950,
            letterSpacing: 2,
            fontSize: 11,
            marginTop: 25
          }}
        >
          {settings.siteName || DEFAULTS.siteName}
        </div>

        <h1 style={{ fontSize: 'clamp(28px, 6vw, 45px)', margin: '15px 0' }}>
          {settings.maintenanceTitle || DEFAULTS.maintenanceTitle}
        </h1>

        <p style={{ color: '#CBD5E1', lineHeight: 1.9 }}>
          {settings.maintenanceMessage || DEFAULTS.maintenanceMessage}
        </p>

        {settings.maintenanceContact && (
          <p style={{ color: '#D9A16F', marginTop: 20 }}>
            {settings.maintenanceContact}
          </p>
        )}

        <div
          style={{
            width: 45,
            height: 4,
            borderRadius: 10,
            margin: '28px auto',
            background: settings.primaryColor || '#F36A2B'
          }}
        />
      </motion.div>
    </div>
  )
}

function Placeholder({ title }) {
  return (
    <section className="section section-white placeholder-page">
      <div className="page-container">
        <PopOut>
          <span className="eyebrow eyebrow-dark">IGASHIP AFFILIATE</span>
          <motion.h1
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={spring}
          >
            {title}
          </motion.h1>
          <p>This section is being prepared.</p>
          <Link to="/" className="button button-orange">
            Return Home <ArrowRight size={17} />
          </Link>
        </PopOut>
      </div>
    </section>
  )
}

/* =====================================================
   REFERRAL TRACKING
===================================================== */

function ReferralRedirect() {
  const { affiliateCode } = useParams()
  const navigate = useNavigate()
  const { settings } = useSiteSettings()
  const [message, setMessage] = useState(
    'Connecting you with an opportunity...'
  )

  useEffect(() => {
    let active = true

    async function trackReferral() {
      try {
        const cleanCode = (affiliateCode || '').trim()

        if (!cleanCode || cleanCode.length > 30) {
          setMessage('This referral link is not valid.')
          if (active) navigate('/', { replace: true })
          return
        }

        const storageKey = 'igaship_referral_visitor'
        let visitorToken = localStorage.getItem(storageKey)

        if (!visitorToken) {
          visitorToken =
            globalThis.crypto?.randomUUID?.() ||
            `${Date.now()}-${Math.random().toString(36).slice(2)}`

          localStorage.setItem(storageKey, visitorToken)
        }

        const { error } = await supabase.rpc(
          'record_referral_click',
          {
            p_affiliate_code: cleanCode,
            p_visitor_token: visitorToken
          }
        )

        if (error) {
          console.error('Referral tracking failed:', error)
          setMessage('Opening the IGA affiliate platform...')
        }
      } catch (error) {
        console.error('Referral tracking error:', error)
        setMessage('Opening the IGA affiliate platform...')
      } finally {
        if (active) navigate('/', { replace: true })
      }
    }

    trackReferral()

    return () => {
      active = false
    }
  }, [affiliateCode, navigate])

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: '#06152D',
        color: '#fff',
        textAlign: 'center',
        padding: 24
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        style={{ maxWidth: 340 }}
      >
        <motion.img
          src={settings.logoUrl || DEFAULTS.logoUrl}
          alt={settings.siteName || DEFAULTS.siteName}
          style={{
            width: 68,
            height: 68,
            objectFit: 'contain',
            borderRadius: 8,
            marginBottom: 22
          }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />

        <h2 style={{ margin: '0 0 12px' }}>
          {settings.siteName || DEFAULTS.siteName}
        </h2>

        <p style={{ color: '#D9A16F', lineHeight: 1.7 }}>
          {message}
        </p>
      </motion.div>
    </div>
  )
}

/* =====================================================
   ROUTES AND INITIAL LOADING
===================================================== */

function AnimatedRoutes() {
  const location = useLocation()
  const { maintenance, settingsLoaded } = useSiteSettings()
  const [introComplete, setIntroComplete] = useState(false)

  useEffect(() => {
    if (!settingsLoaded) {
      setIntroComplete(false)
      return
    }

    const timer = setTimeout(() => {
      setIntroComplete(true)
    }, 2200)

    return () => clearTimeout(timer)
  }, [settingsLoaded])

  const isAccountPage = [
    '/join',
    '/login',
    '/forgot-password',
    '/reset-password',
    '/dashboard',
    '/admin-login',
    '/admin',
    '/admin/website-settings'
  ].includes(location.pathname) ||
    location.pathname.startsWith('/r/')

  if (!settingsLoaded || !introComplete) {
    return (
      <AnimatePresence mode="wait">
        <WebsiteLoader key="website-loader" />
      </AnimatePresence>
    )
  }

  if (maintenance && !isAccountPage) {
    return <MaintenancePage />
  }

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.4, ease }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms-payouts" element={<TermsPayouts />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/join" element={<AffiliateRegistration />} />
          <Route path="/login" element={<AffiliateLogin />} />
          <Route path="/forgot-password" element={<AffiliateForgotPassword />} />
          <Route path="/reset-password" element={<AffiliateResetPassword />} />
          <Route path="/dashboard" element={<AffiliateDashboard />} />

          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />

          <Route
            path="/admin/website-settings"
            element={<AdminWebsiteSettingsPage />}
          />

          <Route
            path="/r/:affiliateCode"
            element={<ReferralRedirect />}
          />

          <Route
            path="*"
            element={<Placeholder title="Page Not Found" />}
          />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

/* =====================================================
   MAIN WEBSITE LAYOUT
===================================================== */

function WebsiteLayout() {
  const location = useLocation()
  const { maintenance, settingsLoaded } = useSiteSettings()

  const isAccountPage = [
    '/join',
    '/login',
    '/forgot-password',
    '/reset-password',
    '/dashboard',
    '/admin-login',
    '/admin',
    '/admin/website-settings'
  ].includes(location.pathname) ||
    location.pathname.startsWith('/r/')

  const showPublicWebsite = !isAccountPage && !maintenance

  return (
    <>
      {showPublicWebsite && <ScrollProgress />}
      <ScrollToTop />

      {showPublicWebsite && settingsLoaded && (
        <>
          <AnnouncementBar />
          <Header />
        </>
      )}

      <AnimatedRoutes />

      {showPublicWebsite && settingsLoaded && <Footer />}
    </>
  )
}

/* =====================================================
   APP ENTRY
===================================================== */

export default function App() {
  return (
    <SiteSettingsProvider>
      <WebsiteLayout />
    </SiteSettingsProvider>
  )
}
