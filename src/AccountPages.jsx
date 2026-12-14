
import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from './supabase.js'
import {
  ArrowRight, ArrowUpRight, Eye, EyeOff, LockKeyhole,
  Mail, User, Phone, Copy, Check, Wallet, MousePointerClick,
  Users, TrendingUp, Clock3, LogOut, ExternalLink,
  ShieldCheck, CreditCard, Menu, X, LayoutDashboard,
  CircleDollarSign, HelpCircle, Building2, Activity, Sparkles
} from 'lucide-react'

const LOGO = 'https://ik.imagekit.io/74xswq0gzg/IMG-20261213-WA0050.jpg'

/* SHARED ACCOUNT LAYOUT */

function AccountShell({ children, eyebrow, title, description }) {
  return (
    <main className="account-page">
      <div className="account-background" />
      <div className="account-watermark">
        <img src={LOGO} alt="" />
      </div>

      <motion.div
        className="account-card"
        initial={{ opacity: 0, y: 35, scale: .96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: .65, ease: [.22, 1, .36, 1] }}
      >
        <Link to="/" className="account-brand">
          <img src={LOGO} alt="IGASHIP AFFILIATE logo" />
          <span>
            <strong>IGASHIP AFFILIATE</strong>
            <small>SHIPBUILDING & REPAIR YARD</small>
          </span>
        </Link>

        <div className="account-heading">
          <span className="account-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        {children}

        <div className="account-bottom">
          <span>© {new Date().getFullYear()} IGA Shipbuilding and Repair Yard Limited.</span>
          <span>Developed By <strong>Joma’s Media</strong></span>
        </div>
      </motion.div>
    </main>
  )
}

function Field({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  icon: Icon,
  required = true
}) {
  return (
    <label className="account-field">
      <span>{label}</span>
      <div className="account-input-wrap">
        {Icon && <Icon size={17} />}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          autoComplete={
            type === 'email' ? 'email' :
            type === 'tel' ? 'tel' : 'name'
          }
        />
      </div>
    </label>
  )
}

function PasswordField({ label, value, onChange, placeholder }) {
  const [visible, setVisible] = useState(false)

  return (
    <label className="account-field">
      <span>{label}</span>
      <div className="account-input-wrap">
        <LockKeyhole size={17} />
        <input
          type={visible ? 'text' : 'password'}
          placeholder={placeholder || 'Enter your password'}
          value={value}
          onChange={onChange}
          required
          minLength={8}
          autoComplete="new-password"
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
    </label>
  )
}

/* LOGIN */

export function AffiliateLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let mounted = true

    async function checkSession() {
      const { data } = await supabase.auth.getSession()

      if (mounted && data?.session?.user?.email_confirmed_at) {
        setConfirmed(true)
      }
    }

    checkSession()

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (
        mounted &&
        session?.user?.email_confirmed_at &&
        ['SIGNED_IN', 'INITIAL_SESSION'].includes(event)
      ) {
        setConfirmed(true)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  async function submit(e) {
    e.preventDefault()
    setNotice('')
    setLoading(true)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password
      })

      if (error) throw error

      window.location.href = '/dashboard'
    } catch (error) {
      setNotice(error.message || 'Unable to sign in. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AccountShell
      eyebrow="IGASHIP AFFILIATE ACCOUNT"
      title={<>Welcome <span className="account-title-accent">back.</span></>}
      description="Sign in to access your affiliate account and performance records."
    >
      {confirmed && (
        <div className="account-notice account-success">
          Your email has been confirmed. You can now sign in.
        </div>
      )}

      <form className="account-form" onSubmit={submit}>
        <Field
          label="Email address"
          type="email"
          placeholder="Enter your email address"
          icon={Mail}
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <PasswordField
          label="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <div className="account-form-options">
          <label className="remember-option">
            <input type="checkbox" /> Remember me
          </label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>

        <button className="account-submit" type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
          {!loading && <ArrowRight size={18} />}
        </button>

        {notice && (
          <p className="account-notice" role="status">{notice}</p>
        )}
      </form>

      <div className="account-switch">
        Don't have an account? <Link to="/join">Become an Affiliate</Link>
      </div>
    </AccountShell>
  )
}

/* FORGOT PASSWORD */

export function AffiliateForgotPassword() {
  const [email, setEmail] = useState('')
  const [notice, setNotice] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setNotice('')
    setSuccess(false)
    setLoading(true)

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim().toLowerCase(),
        {
          redirectTo: `${window.location.origin}/reset-password`
        }
      )

      if (error) throw error

      setSuccess(true)
      setNotice(
        'If an account exists for this email, a password reset link has been sent. Please check your inbox.'
      )
    } catch (error) {
      setNotice(error.message || 'Unable to send the reset email.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AccountShell
      eyebrow="ACCOUNT RECOVERY"
      title="Forgot your password?"
      description="Enter your registered email address to receive a secure password reset link."
    >
      <form className="account-form" onSubmit={submit}>
        <Field
          label="Email address"
          type="email"
          placeholder="Enter your registered email"
          icon={Mail}
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <button className="account-submit" type="submit" disabled={loading}>
          {loading ? 'Sending...' : 'Send Reset Link'}
          {!loading && <ArrowRight size={18} />}
        </button>

        {notice && (
          <p className={`account-notice ${success ? 'account-success' : ''}`}>
            {notice}
          </p>
        )}
      </form>

      <div className="account-switch">
        Remember your password? <Link to="/login">Back to Login</Link>
      </div>
    </AccountShell>
  )
}

/* RESET PASSWORD */

export function AffiliateResetPassword() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    let mounted = true

    async function checkSession() {
      const { data, error } = await supabase.auth.getSession()

      if (!mounted) return

      if (error) setNotice(error.message)
      else if (data?.session) setReady(true)
      else {
        setNotice(
          'This password reset link is invalid or has expired. Please request a new one.'
        )
      }

      setChecking(false)
    }

    checkSession()

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return

      if (event === 'PASSWORD_RECOVERY' && session) {
        setReady(true)
        setNotice('')
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  async function submit(e) {
    e.preventDefault()
    setNotice('')

    if (password.length < 8) {
      return setNotice('Your password must contain at least 8 characters.')
    }

    if (password !== confirmPassword) {
      return setNotice('Your passwords do not match.')
    }

    setLoading(true)

    try {
      const { error } = await supabase.auth.updateUser({ password })

      if (error) throw error

      setSuccess(true)
      setNotice('Your password has been changed successfully.')

      await supabase.auth.signOut()

      setTimeout(() => {
        window.location.href = '/login'
      }, 1800)
    } catch (error) {
      setNotice(error.message || 'Unable to update your password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AccountShell
      eyebrow="SECURE ACCOUNT RECOVERY"
      title="Create a new password."
      description="Choose a new password to regain access to your IGASHIP AFFILIATE account."
    >
      {checking ? (
        <p className="account-notice">Verifying your reset link...</p>
      ) : ready && !success ? (
        <form className="account-form" onSubmit={submit}>
          <PasswordField
            label="New password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Minimum 8 characters"
          />

          <PasswordField
            label="Confirm new password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder="Enter your password again"
          />

          <button className="account-submit" type="submit" disabled={loading}>
            {loading ? 'Updating password...' : 'Save New Password'}
            {!loading && <ArrowRight size={18} />}
          </button>

          {notice && <p className="account-notice">{notice}</p>}
        </form>
      ) : (
        <div className={`account-notice ${success ? 'account-success' : ''}`}>
          {notice}
          {success && <p>Redirecting you to the login page...</p>}
          {!success && (
            <p><Link to="/forgot-password">Request another reset link</Link></p>
          )}
        </div>
      )}

      <div className="account-switch">
        <Link to="/login">Back to Login</Link>
      </div>
    </AccountShell>
  )
}

/* REGISTRATION */

export function AffiliateRegistration() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    password: '',
    confirmPassword: '',
    accepted: false
  })

  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  function update(key, value) {
    setForm(previous => ({ ...previous, [key]: value }))
  }

  async function submit(e) {
    e.preventDefault()
    setNotice('')
    setSuccess(false)

    if (form.fullName.trim().length < 2) {
      return setNotice('Please enter your full name.')
    }

    if (form.password.length < 8) {
      return setNotice('Your password must contain at least 8 characters.')
    }

    if (form.password !== form.confirmPassword) {
      return setNotice('Your passwords do not match.')
    }

    if (!form.accepted) {
      return setNotice('Please accept the programme terms to continue.')
    }

    setLoading(true)

    try {
      const { data, error } = await supabase.auth.signUp({
        email: form.email.trim().toLowerCase(),
        password: form.password,
        options: {
          emailRedirectTo: `${window.location.origin}/login`,
          data: {
            full_name: form.fullName.trim(),
            phone: form.phone.trim(),
            country: form.country.trim(),
            accepted_programme_terms: true
          }
        }
      })

      if (error) throw error

      if (!data.user) {
        throw new Error('Registration could not be completed. Please try again.')
      }

      if (data.session) {
        await supabase.auth.signOut()
      }

      setSuccess(true)
      setNotice(
        'Your registration was received. Please check your email and confirm your email address before signing in.'
      )

      setForm(previous => ({
        ...previous,
        password: '',
        confirmPassword: ''
      }))
    } catch (error) {
      setNotice(error.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AccountShell
      eyebrow="BECOME AN IGASHIP AFFILIATE"
      title={<>Your journey <span className="account-title-accent">starts here.</span></>}
      description="Create your account and access the IGASHIP Affiliate Programme."
    >
      <form className="account-form" onSubmit={submit}>
        <div className="account-form-grid">
          <Field
            label="Full name"
            placeholder="Enter your full name"
            icon={User}
            value={form.fullName}
            onChange={e => update('fullName', e.target.value)}
          />

          <Field
            label="Email address"
            type="email"
            placeholder="Enter your email"
            icon={Mail}
            value={form.email}
            onChange={e => update('email', e.target.value)}
          />

          <Field
            label="Phone number"
            type="tel"
            placeholder="Enter your phone number"
            icon={Phone}
            value={form.phone}
            onChange={e => update('phone', e.target.value)}
          />

          <Field
            label="Country"
            placeholder="Enter your country"
            icon={ExternalLink}
            value={form.country}
            onChange={e => update('country', e.target.value)}
          />
        </div>

        <PasswordField
          label="Create password"
          value={form.password}
          onChange={e => update('password', e.target.value)}
          placeholder="Minimum 8 characters"
        />

        <PasswordField
          label="Confirm password"
          value={form.confirmPassword}
          onChange={e => update('confirmPassword', e.target.value)}
          placeholder="Enter your password again"
        />

        <label className="terms-check">
          <input
            type="checkbox"
            checked={form.accepted}
            onChange={e => update('accepted', e.target.checked)}
          />
          <span>
            I have read and agree to the{' '}
            <Link to="/terms-payouts">Terms & Payouts</Link> of the IGASHIP Affiliate Programme.
          </span>
        </label>

        <button className="account-submit" type="submit" disabled={loading}>
          {loading ? 'Creating account...' : 'Create Affiliate Account'}
          {!loading && <ArrowRight size={18} />}
        </button>

        {notice && (
          <p className={`account-notice ${success ? 'account-success' : ''}`}>
            {notice}
          </p>
        )}

        {success && (
          <div className="account-notice">
            <strong>What's next?</strong>
            <p>
              Open the confirmation email sent to your registered email address and follow its confirmation button.
            </p>
          </div>
        )}
      </form>

      <div className="account-switch">
        Already registered? <Link to="/login">Sign in</Link>
      </div>
    </AccountShell>
  )
}

/* DASHBOARD COMPONENTS */

function Metric({ icon: Icon, label, value, detail, index }) {
  return (
    <motion.div
      className="dashboard-metric"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * .08, duration: .5 }}
      whileHover={{ y: -6, scale: 1.015 }}
    >
      <div className="dashboard-metric-top">
        <span>{label}</span>
        <div><Icon size={20} /></div>
      </div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </motion.div>
  )
}

const menuItems = [
  { label: 'Overview', icon: LayoutDashboard, target: 'overview' },
  { label: 'Referrals', icon: Users, target: 'referrals' },
  { label: 'Commissions', icon: CircleDollarSign, target: 'commissions' },
  { label: 'Payouts', icon: Wallet, target: 'payouts' }
]

/* AFFILIATE DASHBOARD */

export function AffiliateDashboard() {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [affiliate, setAffiliate] = useState(null)

  const [stats, setStats] = useState({
    clicks: 0,
    conversions: 0,
    pending: 0,
    paid: 0
  })

  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let mounted = true

    async function loadDashboard() {
      try {
        const { data: authData, error: authError } =
          await supabase.auth.getUser()

        if (authError || !authData?.user) {
          window.location.href = '/login'
          return
        }

        const currentUser = authData.user

        if (!mounted) return
        setUser(currentUser)

        const [profileResult, affiliateResult] = await Promise.all([
          supabase.from('profiles')
            .select('full_name, role')
            .eq('id', currentUser.id)
            .maybeSingle(),

          supabase.from('affiliates')
            .select('id, affiliate_code, status, commission_rate')
            .eq('user_id', currentUser.id)
            .maybeSingle()
        ])

        if (profileResult.error) throw profileResult.error
        if (affiliateResult.error) throw affiliateResult.error

        if (!mounted) return

        setProfile(profileResult.data || null)
        setAffiliate(affiliateResult.data || null)

        if (affiliateResult.data?.id) {
          const affiliateId = affiliateResult.data.id

          const [
            clicksResult,
            conversionsResult,
            commissionsResult
          ] = await Promise.all([
            supabase.rpc('get_my_referral_click_count'),

            supabase.from('referrals')
              .select('id', { count: 'exact', head: true })
              .eq('affiliate_id', affiliateId)
              .eq('referral_status', 'converted'),

            supabase.from('commissions')
              .select('amount, status')
              .eq('affiliate_id', affiliateId)
          ])

          if (clicksResult.error) throw clicksResult.error
          if (conversionsResult.error) throw conversionsResult.error
          if (commissionsResult.error) throw commissionsResult.error

          if (!mounted) return

          const commissions = commissionsResult.data || []

          setStats({
            clicks: Number(clicksResult.data || 0),
            conversions: conversionsResult.count || 0,

            pending: commissions
              .filter(item => ['pending', 'approved'].includes(item.status))
              .reduce((sum, item) => sum + Number(item.amount || 0), 0),

            paid: commissions
              .filter(item => item.status === 'paid')
              .reduce((sum, item) => sum + Number(item.amount || 0), 0)
          })
        }
      } catch (error) {
        console.error('Dashboard loading error:', error)
        if (mounted) setLoadError(error.message || 'Unable to load dashboard data.')
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadDashboard()

    return () => {
      mounted = false
    }
  }, [])

  const fullName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'Affiliate'

  const firstName = fullName.trim().split(/\s+/)[0]
  const affiliateStatus = affiliate?.status || 'pending'

  // Automatically uses the domain currently hosting the website.
  const referralLink = affiliate?.affiliate_code
    ? `${window.location.origin}/r/${encodeURIComponent(affiliate.affiliate_code)}`
    : ''

  async function copyReferral() {
    if (!referralLink || affiliateStatus !== 'active') return

    try {
      await navigator.clipboard.writeText(referralLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  async function logout() {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  function navigateTo(target) {
    document.getElementById(target)?.scrollIntoView({
      behavior: 'smooth'
    })
    setSidebarOpen(false)
  }

  return (
    <main className="dashboard-page">
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="dashboard-mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <aside className={`dashboard-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <Link to="/" className="dashboard-side-brand">
          <img src={LOGO} alt="IGASHIP AFFILIATE logo" />
          <span>
            <strong>IGASHIP AFFILIATE</strong>
            <small>PARTNER PORTAL</small>
          </span>

          <button
            className="sidebar-close"
            type="button"
            onClick={e => {
              e.preventDefault()
              setSidebarOpen(false)
            }}
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>
        </Link>

        <div className="sidebar-profile">
          <div className="sidebar-avatar">
            {firstName.charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{fullName}</strong>
            <small>Affiliate Partner</small>
          </div>
        </div>

        <span className="sidebar-label">WORKSPACE</span>

        <nav className="dashboard-side-nav">
          {menuItems.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.button
                key={item.target}
                type="button"
                onClick={() => navigateTo(item.target)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * .06 }}
              >
                <Icon size={18} />
                {item.label}
                {item.target === 'overview' && (
                  <span className="side-active-dot" />
                )}
              </motion.button>
            )
          })}
        </nav>

        <span className="sidebar-label sidebar-tools-label">SUPPORT</span>

        <nav className="dashboard-side-nav">
          <Link to="/contact">
            <HelpCircle size={18} /> Help & Support
          </Link>
          <Link to="/">
            <Building2 size={18} /> Main Website
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-security">
            <ShieldCheck size={18} />
            <span>
              <strong>Secure portal</strong>
              <small>Your account is protected</small>
            </span>
          </div>

          <button className="sidebar-logout" type="button" onClick={logout}>
            <LogOut size={18} /> Sign Out
          </button>

          <small className="sidebar-credit">
            Developed By <strong>Joma’s Media</strong>
          </small>
        </div>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="dashboard-topbar-left">
            <button
              className="dashboard-menu-button"
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div>
              <span className="dashboard-topbar-eyebrow">
                IGASHIP AFFILIATE PORTAL
              </span>
              <strong>Partner Dashboard</strong>
            </div>
          </div>

          <div className="dashboard-topbar-actions">
            <span className="dashboard-live-status">
              <i /> Portal active
            </span>
            <div className="dashboard-topbar-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="dashboard-container">
          <motion.section
            className="dashboard-welcome dashboard-hero"
            id="overview"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .65 }}
          >
            <div className="dashboard-hero-watermark">
              <img src={LOGO} alt="" />
            </div>

            <div className="dashboard-hero-content">
              <span className="account-eyebrow">YOUR AFFILIATE SPACE</span>

              <div className="dashboard-welcome-tag">
                <Sparkles size={15} /> YOUR PARTNER JOURNEY
              </div>

              <h1>
                Welcome back, <span>{firstName}</span><b>.</b>
              </h1>

              <p>
                Your referrals, performance and commission records, all in one place.
              </p>

              <div className="dashboard-ticker">
                <div className="dashboard-ticker-track">
                  <span>BUILD CONNECTIONS</span><b>✦</b>
                  <span>CREATE OPPORTUNITIES</span><b>✦</b>
                  <span>GROW WITH IGASHIP</span><b>✦</b>
                  <span>BUILD CONNECTIONS</span><b>✦</b>
                  <span>CREATE OPPORTUNITIES</span><b>✦</b>
                  <span>GROW WITH IGASHIP</span><b>✦</b>
                </div>
              </div>
            </div>

            <motion.div
              className="affiliate-id"
              initial={{ opacity: 0, scale: .85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: .35 }}
            >
              <ShieldCheck size={22} />
              <span>
                <small>YOUR AFFILIATE ID</small>
                <strong>
                  {affiliate?.affiliate_code ||
                    (loading ? 'Loading...' : 'Pending assignment')}
                </strong>
                <em className={`affiliate-status status-${affiliateStatus}`}>
                  {affiliateStatus.replace('_', ' ')}
                </em>
              </span>
            </motion.div>
          </motion.section>

          {loadError && (
            <div className="account-notice" role="alert">
              {loadError}
            </div>
          )}

          <motion.section
            className="referral-panel"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .15 }}
          >
            <div className="referral-panel-heading">
              <div>
                <span className="account-eyebrow">YOUR PERSONAL LINK</span>
                <h2>Referral link</h2>
                <p>Share your personal link with prospective clients.</p>
              </div>

              <motion.div
                className="referral-link-icon"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                <ExternalLink size={23} />
              </motion.div>
            </div>

            <div className="referral-copy-row">
              <div className="referral-url">
                {referralLink ||
                  (loading
                    ? 'Loading your referral link...'
                    : 'Your referral link will appear here after your affiliate account is created.')}
              </div>

              <button
                type="button"
                onClick={copyReferral}
                disabled={!referralLink || affiliateStatus !== 'active'}
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}
                {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>

            <div className="referral-footnote">
              <Clock3 size={15} />
              Your link automatically uses the domain currently hosting this website.
            </div>

            {affiliateStatus !== 'active' && (
              <p className="account-notice">
                Your referral link can be copied when your affiliate account is active.
              </p>
            )}
          </motion.section>

          <section className="dashboard-metrics" id="commissions">
            <Metric
              index={0}
              icon={MousePointerClick}
              label="Clicks"
              value={loading ? '—' : stats.clicks.toLocaleString()}
              detail="Recorded referral clicks"
            />

            <Metric
              index={1}
              icon={Users}
              label="Conversions"
              value={loading ? '—' : stats.conversions.toLocaleString()}
              detail="Confirmed referrals"
            />

            <Metric
              index={2}
              icon={Wallet}
              label="Unpaid commissions"
              value={loading ? '—' : stats.pending.toLocaleString()}
              detail="Pending and approved amounts"
            />

            <Metric
              index={3}
              icon={TrendingUp}
              label="Paid commissions"
              value={loading ? '—' : stats.paid.toLocaleString()}
              detail="Total paid commissions"
            />
          </section>

          <section className="dashboard-content-grid">
            <div className="dashboard-table-panel" id="referrals">
              <div className="dashboard-panel-heading">
                <div>
                  <span className="account-eyebrow">YOUR ACTIVITY</span>
                  <h2>Recent referrals</h2>
                </div>

                <span className="dashboard-panel-tag">
                  <Activity size={14} /> Activity
                </span>
              </div>

              <div className="dashboard-table-scroll">
                <table className="affiliate-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Company</th>
                      <th>Status</th>
                      <th>Payout</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td colSpan="4" className="empty-referrals">
                        <div>
                          <Users size={28} />
                          <strong>
                            {loading ? 'Loading your activity...' : 'No referrals yet'}
                          </strong>
                          <span>
                            Your referral activity will appear here when recorded.
                          </span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <aside className="dashboard-payout-panel" id="payouts">
              <div className="payout-icon">
                <CreditCard size={23} />
              </div>

              <span className="account-eyebrow">PAYOUT CENTRE</span>
              <h2>Keep your earnings in view.</h2>

              <p>
                Review your commission records and payout information from your partner portal.
              </p>

              <button
                type="button"
                disabled
                className="payout-request-button"
              >
                Payout requests <ArrowUpRight size={17} />
              </button>

              <small>
                Payout requests will become available when the payout workflow is connected.
              </small>
            </aside>
          </section>

          <footer className="dashboard-footer">
            <span>
              © {new Date().getFullYear()} IGA Shipbuilding and Repair Yard Limited.
            </span>
            <span>
              Developed By <strong>Joma’s Media</strong>
            </span>
          </footer>
        </div>
      </section>
    </main>
  )
}

/* REFERRAL REDIRECT AND CLICK TRACKING */

export function ReferralRedirect() {
  const { affiliateCode } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    let active = true

    async function trackReferral() {
      try {
        let visitorToken = localStorage.getItem('igaship_referral_visitor')

        if (!visitorToken) {
          visitorToken =
            typeof crypto !== 'undefined' && crypto.randomUUID
              ? crypto.randomUUID()
              : `visitor-${Date.now()}-${Math.random().toString(36).slice(2)}`

          localStorage.setItem('igaship_referral_visitor', visitorToken)
        }

        const { error } = await supabase.rpc('record_referral_click', {
          p_affiliate_code: affiliateCode || '',
          p_visitor_token: visitorToken
        })

        if (error) {
          console.error('Referral tracking error:', error)
        }
      } catch (error) {
        console.error('Referral tracking error:', error)
      } finally {
        if (active) {
          navigate('/', { replace: true })
        }
      }
    }

    trackReferral()

    return () => {
      active = false
    }
  }, [affiliateCode, navigate])

  return (
    <main className="account-page">
      <div className="account-background" />
      <div
        className="account-card"
        style={{ textAlign: 'center', maxWidth: 480 }}
      >
        <img
          src={LOGO}
          alt="IGASHIP AFFILIATE"
          style={{
            width: 64,
            height: 64,
            objectFit: 'contain',
            marginBottom: 20
          }}
        />
        <h1 style={{ color: '#0B203B' }}>IGASHIP AFFILIATE</h1>
        <p>Connecting you to IGA...</p>
      </div>
    </main>
  )
}

/* SEPARATE ADMINISTRATOR LOGIN */

export function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const [visible, setVisible] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setNotice('')
    setLoading(true)

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password
      })

      if (error) throw error

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .maybeSingle()

      if (profileError) throw profileError

      if (!['admin', 'super_admin'].includes(profile?.role)) {
        await supabase.auth.signOut()
        throw new Error('This account is not authorised to access administration.')
      }

      window.location.href = '/admin'
    } catch (error) {
      setNotice(error.message || 'Unable to sign in.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,#06152D,#102640)',
      display: 'grid',
      placeItems: 'center',
      padding: 20,
      fontFamily: 'Manrope,sans-serif'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 35, scale: .96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        style={{
          width: '100%',
          maxWidth: 440,
          background: '#fff',
          borderRadius: 20,
          padding: '35px 28px',
          boxSizing: 'border-box',
          boxShadow: '0 25px 80px rgba(0,0,0,.25)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <motion.img
            src="https://ik.imagekit.io/74xswq0gzg/IMG-20261213-WA0050.jpg"
            alt="IGASHIP"
            style={{ width: 70, height: 70, objectFit: 'contain', borderRadius: 9 }}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          <h2 style={{ color: '#0B203B', margin: '18px 0 5px', fontSize: 21 }}>
            IGASHIP AFFILIATE
          </h2>

          <div style={{
            color: '#F36A2B',
            fontSize: 10,
            fontWeight: 900,
            letterSpacing: 2
          }}>
            ADMINISTRATION PORTAL
          </div>

          <p style={{ color: '#64748b', fontSize: 13, marginTop: 18 }}>
            Sign in with your authorised administrator account.
          </p>
        </div>

        <form onSubmit={submit} style={{ display: 'grid', gap: 18 }}>
          <label style={{ display: 'grid', gap: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: '#0B203B' }}>
              Administrator Email
            </span>
            <input
              type="email"
              required
              autoComplete="username"
              placeholder="Enter administrator email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{
                padding: 14,
                border: '1px solid #dce2eb',
                borderRadius: 9,
                outlineColor: '#F36A2B',
                fontSize: 13
              }}
            />
          </label>

          <label style={{ display: 'grid', gap: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: '#0B203B' }}>
              Password
            </span>

            <div style={{ display: 'flex', border: '1px solid #dce2eb', borderRadius: 9 }}>
              <input
                type={visible ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: 14,
                  border: 0,
                  outline: 0,
                  background: 'transparent',
                  fontSize: 13
                }}
              />
              <button
                type="button"
                onClick={() => setVisible(!visible)}
                style={{
                  border: 0,
                  background: 'transparent',
                  padding: '0 13px',
                  color: '#64748b'
                }}
              >
                {visible ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{
              background: '#F36A2B',
              color: '#fff',
              border: 0,
              borderRadius: 9,
              padding: 15,
              fontWeight: 900,
              cursor: loading ? 'wait' : 'pointer',
              marginTop: 5
            }}
          >
            {loading ? 'VERIFYING ACCESS...' : 'SECURE ADMIN SIGN IN'}
          </button>

          {notice && (
            <p style={{
              color: '#b91c1c',
              background: '#fef2f2',
              padding: 12,
              borderRadius: 8,
              fontSize: 12,
              lineHeight: 1.6
            }}>
              {notice}
            </p>
          )}
        </form>

        <div style={{
          textAlign: 'center',
          borderTop: '1px solid #edf0f4',
          marginTop: 25,
          paddingTop: 20,
          fontSize: 11,
          color: '#64748b'
        }}>
          Protected Administrator Access
          <br /><br />
          Developed By <strong>Joma’s Media</strong>
        </div>
      </motion.div>
    </main>
  )
}
