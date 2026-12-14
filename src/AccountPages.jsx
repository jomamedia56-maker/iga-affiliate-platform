
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { supabase } from './supabase.js'
import {
  ArrowRight, ArrowUpRight, Eye, EyeOff, LockKeyhole,
  Mail, User, Phone, Copy, Check, Wallet, MousePointerClick,
  Users, TrendingUp, Clock3, LogOut, ExternalLink,
  ShieldCheck, CreditCard
} from 'lucide-react'

function AccountShell({ children, eyebrow, title, description }) {
  return (
    <main className="account-page">
      <div className="account-background" />
      <motion.div
        className="account-card"
        initial={{ opacity: 0, y: 35, scale: .97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: .65, ease: [.22, 1, .36, 1] }}
      >
        <Link to="/" className="account-brand">
          <img
            src="https://ik.imagekit.io/74xswq0gzg/IMG-20261213-WA0050.jpg"
            alt="IGA logo"
          />
          <span>
            <strong>IGA AFFILIATE</strong>
            <small>SHIP REPAIR YARD</small>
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
            type === 'email'
              ? 'email'
              : type === 'tel'
                ? 'tel'
                : 'name'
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

    async function checkConfirmation() {
      const { data } = await supabase.auth.getSession()

      if (!mounted) return

      const user = data?.session?.user

      if (user?.email_confirmed_at) {
        setConfirmed(true)
        setNotice(
          'Your email has been confirmed successfully. You can now proceed to sign in.'
        )
      }
    }

    checkConfirmation()

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (
        mounted &&
        session?.user?.email_confirmed_at &&
        (event === 'SIGNED_IN' || event === 'INITIAL_SESSION')
      ) {
        setConfirmed(true)
        setNotice(
          'Your email has been confirmed successfully. You can now proceed to sign in.'
        )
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
      setNotice(
        error.message || 'Unable to sign in. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <AccountShell
      eyebrow="AFFILIATE ACCOUNT"
      title="Welcome back."
      description="Sign in to access your affiliate account and performance records."
    >
      {confirmed && (
        <div className="account-notice" style={{ color: '#16834A' }}>
          <strong>Email confirmed successfully!</strong>
          <p>Your email address is verified. Please proceed to sign in below.</p>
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
            <input type="checkbox" />
            Remember me
          </label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>

        <button
          className="account-submit"
          type="submit"
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign In'}
          {!loading && <ArrowRight size={18} />}
        </button>

        {notice && !confirmed && (
          <p className="account-notice" role="status">
            {notice}
          </p>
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
          <p
            className="account-notice"
            role="status"
            style={{ color: success ? '#16834A' : undefined }}
          >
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

    async function checkRecoverySession() {
      const { data, error } = await supabase.auth.getSession()

      if (!mounted) return

      if (error) {
        setNotice(error.message)
      } else if (data?.session) {
        setReady(true)
      } else {
        setNotice(
          'This password reset link is invalid or has expired. Please request a new one.'
        )
      }

      setChecking(false)
    }

    checkRecoverySession()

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
      setNotice('Your password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setNotice('Your passwords do not match.')
      return
    }

    setLoading(true)

    try {
      const { error } = await supabase.auth.updateUser({
        password
      })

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
      description="Choose a new password to regain access to your IGA Affiliate account."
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
            placeholder="Enter your new password again"
          />

          <button
            className="account-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Updating password...' : 'Save New Password'}
            {!loading && <ArrowRight size={18} />}
          </button>

          {notice && (
            <p className="account-notice" role="status">
              {notice}
            </p>
          )}
        </form>
      ) : (
        <div className="account-notice" role="status">
          <p style={{ color: success ? '#16834A' : undefined }}>
            {notice}
          </p>
          {success && <p>Redirecting you to the login page...</p>}
          {!success && <Link to="/forgot-password">Request another reset link</Link>}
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
      setNotice('Please enter your full name.')
      return
    }

    if (form.password.length < 8) {
      setNotice('Your password must contain at least 8 characters.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setNotice('Your passwords do not match.')
      return
    }

    if (!form.accepted) {
      setNotice('Please accept the programme terms to continue.')
      return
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
      eyebrow="BECOME AN AFFILIATE"
      title="Create your account."
      description="Register to access the IGA Affiliate Programme."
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
            <Link to="/terms-payouts">Terms & Payouts</Link>{' '}
            of the IGA Affiliate Programme.
          </span>
        </label>

        <button
          className="account-submit"
          type="submit"
          disabled={loading}
        >
          {loading ? 'Creating account...' : 'Create Affiliate Account'}
          {!loading && <ArrowRight size={18} />}
        </button>

        {notice && (
          <p
            className="account-notice"
            role="status"
            style={{ color: success ? '#16834A' : undefined }}
          >
            {notice}
          </p>
        )}

        {success && (
          <div className="account-notice">
            <strong>What's next?</strong>
            <p>
              Open the confirmation email sent to your registered email
              address. Follow its confirmation button to verify your account.
              You will then be redirected to the login page.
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

/* DASHBOARD */

function Metric({ icon: Icon, label, value, detail }) {
  return (
    <motion.div
      className="dashboard-metric"
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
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

export function AffiliateDashboard() {
  const [copied, setCopied] = useState(false)
  const referralLink = ''

  async function copyReferral() {
    if (!referralLink) return

    try {
      await navigator.clipboard.writeText(referralLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link to="/" className="dashboard-brand">
          <img
            src="https://ik.imagekit.io/74xswq0gzg/IMG-20261213-WA0050.jpg"
            alt="IGA logo"
          />
          <span>
            <strong>IGA AFFILIATE</strong>
            <small>PARTNER DASHBOARD</small>
          </span>
        </Link>

        <div className="dashboard-header-actions">
          <span className="dashboard-status"><i /> Affiliate portal</span>
          <button
            type="button"
            className="dashboard-logout"
            onClick={async () => {
              await supabase.auth.signOut()
              window.location.href = '/login'
            }}
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <div className="dashboard-container">
        <motion.section
          className="dashboard-welcome"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <span className="account-eyebrow">YOUR AFFILIATE SPACE</span>
            <h1>Welcome back<span>.</span></h1>
            <p>Your referrals, performance and commission records in one place.</p>
          </div>
          <div className="affiliate-id">
            <ShieldCheck size={19} />
            <span>
              <small>AFFILIATE ID</small>
              <strong>Assigned after registration</strong>
            </span>
          </div>
        </motion.section>

        <section className="referral-panel">
          <div className="referral-panel-heading">
            <div>
              <span className="account-eyebrow">YOUR PERSONAL LINK</span>
              <h2>Referral link</h2>
              <p>Share your personal link with prospective clients.</p>
            </div>
            <div className="referral-link-icon">
              <ExternalLink size={22} />
            </div>
          </div>

          <div className="referral-copy-row">
            <div className="referral-url">
              {referralLink || 'Your referral link will appear here after your account is activated.'}
            </div>
            <button type="button" onClick={copyReferral} disabled={!referralLink}>
              {copied ? <Check size={17} /> : <Copy size={17} />}
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>

          <div className="referral-footnote">
            <Clock3 size={15} />
            Referral attribution settings will be displayed here.
          </div>
        </section>

        <section className="dashboard-metrics">
          <Metric icon={MousePointerClick} label="Clicks" value="0" detail="Total referral clicks" />
          <Metric icon={Users} label="Conversions" value="0" detail="Confirmed referrals" />
          <Metric icon={Wallet} label="Pending" value="—" detail="Awaiting commission confirmation" />
          <Metric icon={TrendingUp} label="Paid" value="—" detail="Total paid commissions" />
        </section>

        <section className="dashboard-content-grid">
          <div className="dashboard-table-panel">
            <div className="dashboard-panel-heading">
              <div>
                <span className="account-eyebrow">YOUR ACTIVITY</span>
                <h2>Recent referrals</h2>
              </div>
              <button type="button" className="dashboard-filter" disabled>
                All activity
              </button>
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
                        <Users size={27} />
                        <strong>No referrals yet</strong>
                        <span>Your referral activity will appear here.</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <aside className="dashboard-payout-panel">
            <div className="payout-icon">
              <CreditCard size={23} />
            </div>
            <span className="account-eyebrow">PAYOUT CENTRE</span>
            <h2>Manage your payouts.</h2>
            <p>Review your commission records and submit payout requests when eligible.</p>
            <button type="button" disabled className="payout-request-button">
              Request a payout <ArrowUpRight size={17} />
            </button>
            <small>
              Payout requests will be enabled when your account and payment details are connected.
            </small>
          </aside>
        </section>

        <footer className="dashboard-footer">
          <span>© {new Date().getFullYear()} IGA Shipbuilding and Repair Yard Limited.</span>
          <span>Developed By <strong>Joma’s Media</strong></span>
        </footer>
      </div>
    </main>
  )
}
