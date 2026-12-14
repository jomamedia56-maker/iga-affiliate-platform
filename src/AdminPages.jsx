
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from './supabase.js'
import {
  LayoutDashboard,
  Users,
  MousePointerClick,
  CircleDollarSign,
  Wallet,
  RefreshCw,
  LogOut,
  ShieldCheck,
  Search,
  AlertCircle,
  Menu,
  X,
  CheckCircle2,
  ArrowUpRight,
  Activity,
  Settings,
  Globe,
  ChevronRight,
  Sparkles
} from 'lucide-react'

const LOGO = 'https://ik.imagekit.io/74xswq0gzg/IMG-20261213-WA0050.jpg'

const NAVIGATION = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'affiliates', label: 'Affiliates', icon: Users },
  { id: 'referrals', label: 'Referrals', icon: MousePointerClick },
  { id: 'commissions', label: 'Commissions', icon: CircleDollarSign },
  { id: 'payouts', label: 'Payouts', icon: Wallet }
]

const COLORS = {
  navy: '#06152D',
  blue: '#0B203B',
  orange: '#F36A2B',
  gold: '#D9A16F',
  background: '#F3F5F9',
  border: '#E6EAF0',
  muted: '#64748B',
  green: '#15803D',
  red: '#B91C1C'
}

const STATUS_VALUES = {
  affiliates: ['pending', 'active', 'suspended'],
  referrals: ['click', 'pending', 'converted', 'rejected'],
  commissions: ['pending', 'approved', 'rejected', 'paid'],
  payouts: ['pending', 'approved', 'rejected', 'paid']
}

const styles = {
  page: {
    minHeight: '100vh',
    background: COLORS.background,
    color: COLORS.blue,
    display: 'flex',
    fontFamily: 'Manrope, sans-serif'
  },
  sidebar: {
    width: 270,
    height: '100vh',
    background: COLORS.navy,
    color: '#fff',
    padding: 22,
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    boxSizing: 'border-box',
    overflowY: 'auto'
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 11,
    marginBottom: 35,
    textDecoration: 'none',
    color: '#fff'
  },
  logo: {
    width: 45,
    height: 45,
    objectFit: 'contain',
    borderRadius: 10,
    background: '#fff'
  },
  nav: {
    display: 'grid',
    gap: 8
  },
  navButton: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '13px 12px',
    border: 0,
    borderRadius: 11,
    background: 'transparent',
    color: '#CBD5E1',
    cursor: 'pointer',
    textAlign: 'left',
    fontSize: 13,
    fontWeight: 750,
    width: '100%',
    textDecoration: 'none',
    transition: 'all .25s ease'
  },
  main: {
    flex: 1,
    minWidth: 0,
    padding: '28px 4%',
    overflow: 'hidden'
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 15,
    marginBottom: 22,
    flexWrap: 'wrap'
  },
  card: {
    background: '#fff',
    padding: 21,
    borderRadius: 17,
    border: `1px solid ${COLORS.border}`,
    boxShadow: '0 5px 22px rgba(6,21,45,.04)'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit,minmax(175px,1fr))',
    gap: 16,
    marginBottom: 20
  },
  button: {
    border: 0,
    borderRadius: 10,
    padding: '11px 14px',
    background: COLORS.orange,
    color: '#fff',
    fontWeight: 800,
    cursor: 'pointer',
    fontSize: 12,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    transition: 'all .25s ease'
  },
  input: {
    width: '100%',
    padding: 12,
    border: '1px solid #DCE2EB',
    borderRadius: 9,
    outline: 'none',
    fontSize: 13,
    boxSizing: 'border-box',
    fontFamily: 'inherit'
  },
  tableWrap: {
    overflowX: 'auto',
    width: '100%',
    marginTop: 12
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: 690,
    fontSize: 12
  },
  th: {
    textAlign: 'left',
    padding: 14,
    color: '#64748B',
    background: '#F8FAFC',
    borderBottom: '1px solid #E8EDF3',
    whiteSpace: 'nowrap'
  },
  td: {
    padding: 14,
    borderBottom: '1px solid #EDF0F4',
    verticalAlign: 'middle'
  }
}

function Status({ value }) {
  const colors = {
    active: ['#DCFCE7', '#166534'],
    approved: ['#DBEAFE', '#1D4ED8'],
    converted: ['#DCFCE7', '#166534'],
    paid: ['#DCFCE7', '#166534'],
    pending: ['#FFF7ED', '#C2410C'],
    rejected: ['#FEE2E2', '#B91C1C'],
    suspended: ['#FEE2E2', '#B91C1C'],
    click: ['#E0E7FF', '#3730A3']
  }

  const pair = colors[value] || ['#E2E8F0', '#475569']

  return (
    <span style={{
      background: pair[0],
      color: pair[1],
      padding: '5px 10px',
      borderRadius: 30,
      fontSize: 10,
      fontWeight: 850,
      textTransform: 'capitalize',
      whiteSpace: 'nowrap'
    }}>
      {value || 'Unknown'}
    </span>
  )
}

function MetricCard({ label, value, icon: Icon, description }) {
  return (
    <div style={styles.card} className="iga-metric">
      <div className="iga-metric-top">
        <span>{label}</span>
        <span className="iga-metric-icon">
          <Icon size={20} color={COLORS.orange} />
        </span>
      </div>

      <div className="iga-metric-value iga-pop-text">
        {value}
      </div>

      {description && (
        <div className="iga-metric-description">
          {description}
        </div>
      )}
    </div>
  )
}

export default function AdminDashboard() {
  const [adminName, setAdminName] = useState('Administrator')
  const [adminRole, setAdminRole] = useState('')
  const [authorized, setAuthorized] = useState(false)
  const [checking, setChecking] = useState(true)
  const [loading, setLoading] = useState(false)
  const [working, setWorking] = useState('')
  const [tab, setTab] = useState('overview')
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)

  const [data, setData] = useState({
    affiliates: [],
    referrals: [],
    commissions: [],
    payouts: []
  })

  const notify = useCallback((message, type = 'success') => {
    setNotice({ message, type })
  }, [])

  const loadData = useCallback(async () => {
    setLoading(true)

    try {
      const [
        affiliatesResult,
        referralsResult,
        commissionsResult,
        payoutsResult
      ] = await Promise.all([
        supabase.from('affiliates').select('*').order('created_at', { ascending: false }),
        supabase.from('referrals').select('*').order('created_at', { ascending: false }),
        supabase.from('commissions').select('*').order('created_at', { ascending: false }),
        supabase.from('payout_requests').select('*').order('created_at', { ascending: false })
      ])

      const results = [
        affiliatesResult,
        referralsResult,
        commissionsResult,
        payoutsResult
      ]

      const failed = results.find(result => result.error)
      if (failed) throw failed.error

      setData({
        affiliates: affiliatesResult.data || [],
        referrals: referralsResult.data || [],
        commissions: commissionsResult.data || [],
        payouts: payoutsResult.data || []
      })
    } catch (error) {
      notify(error.message || 'Unable to load management records.', 'error')
    } finally {
      setLoading(false)
    }
  }, [notify])

  useEffect(() => {
    let mounted = true

    async function verifyAdmin() {
      try {
        const { data: auth, error: authError } = await supabase.auth.getUser()

        if (authError || !auth?.user) {
          window.location.replace('/admin-login')
          return
        }

        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('full_name, role')
          .eq('id', auth.user.id)
          .maybeSingle()

        if (!mounted) return
        if (profileError) throw profileError

        if (!['admin', 'super_admin'].includes(profile?.role)) {
          setAuthorized(false)
          setChecking(false)
          return
        }

        setAdminName(profile.full_name || auth.user.email || 'Administrator')
        setAdminRole(profile.role)
        setAuthorized(true)
      } catch (error) {
        if (mounted) {
          notify(error.message || 'Unable to verify administrator access.', 'error')
        }
      } finally {
        if (mounted) setChecking(false)
      }
    }

    verifyAdmin()
    return () => { mounted = false }
  }, [notify])

  useEffect(() => {
    if (authorized) loadData()
  }, [authorized, loadData])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 4500)
    return () => window.clearTimeout(timer)
  }, [notice])

  async function updateRecord(table, id, updates, successMessage) {
    const key = `${table}-${id}`

    if (!id || !updates || typeof updates !== 'object') {
      notify('Invalid update request.', 'error')
      return false
    }

    setWorking(key)

    try {
      const { data: updatedRows, error } = await supabase
        .from(table)
        .update(updates)
        .eq('id', id)
        .select('id')

      if (error) throw error

      if (!updatedRows || updatedRows.length === 0) {
        throw new Error('No record was updated. Check administrator permissions and whether the record still exists.')
      }

      notify(successMessage)
      await loadData()
      return true
    } catch (error) {
      notify(error.message || 'The update could not be completed.', 'error')
      return false
    } finally {
      setWorking('')
    }
  }

  async function changeAffiliateStatus(affiliate, status) {
    if (!STATUS_VALUES.affiliates.includes(status)) return

    const labels = {
      active: 'approve and activate',
      suspended: 'suspend',
      pending: 'return to pending'
    }

    if (!window.confirm(`Are you sure you want to ${labels[status]} affiliate ${affiliate.affiliate_code}?`)) return

    await updateRecord(
      'affiliates',
      affiliate.id,
      { status },
      status === 'active'
        ? 'Affiliate successfully approved and activated.'
        : `Affiliate status changed to ${status}.`
    )
  }

  async function changeReferralStatus(referral, status) {
    if (!STATUS_VALUES.referrals.includes(status)) return
    if (!window.confirm(`Change this referral status to ${status}?`)) return

    await updateRecord(
      'referrals',
      referral.id,
      { referral_status: status },
      `Referral successfully marked ${status}.`
    )
  }

  async function changeCommissionStatus(commission, status) {
    if (!STATUS_VALUES.commissions.includes(status)) return
    if (!window.confirm(`Change this commission status to ${status}?`)) return

    await updateRecord(
      'commissions',
      commission.id,
      { status },
      `Commission successfully marked ${status}.`
    )
  }

  async function changePayoutStatus(payout, status) {
    if (!STATUS_VALUES.payouts.includes(status)) return

    let note = ''

    if (status === 'rejected') {
      note = window.prompt('Enter the reason for rejecting this payout:', '')
      if (note === null) return

      if (!note.trim()) {
        notify('Please provide a reason for rejecting this payout.', 'error')
        return
      }
    } else {
      note = window.prompt('Add an optional administrative note:', payout.admin_note || '')
      if (note === null) return
    }

    if (!window.confirm(`Are you sure you want to mark this payout as ${status}?`)) return

    await updateRecord(
      'payout_requests',
      payout.id,
      {
        status,
        admin_note: note.trim(),
        reviewed_at: new Date().toISOString()
      },
      `Payout request successfully marked ${status}.`
    )
  }

  async function logout() {
    if (!window.confirm('Are you sure you want to sign out?')) return
    await supabase.auth.signOut()
    window.location.replace('/admin-login')
  }

  const money = amount =>
    Number(amount || 0).toLocaleString('en-NG', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })

  const filtered = (items, fields) => {
    const term = search.trim().toLowerCase()
    if (!term) return items

    return items.filter(item =>
      fields.some(field =>
        String(item[field] ?? '').toLowerCase().includes(term)
      )
    )
  }

  const totalPending = data.commissions
    .filter(item => item.status === 'pending')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0)

  const totalPaid = data.commissions
    .filter(item => item.status === 'paid')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0)

  const pendingAffiliates = data.affiliates.filter(item => item.status === 'pending').length
  const pendingPayouts = data.payouts.filter(item => item.status === 'pending').length
  const pendingCommissions = data.commissions.filter(item => item.status === 'pending').length

  function renderTable(items, columns, emptyText) {
    if (!items.length) {
      return (
        <div className="iga-empty">
          <Activity size={30} />
          <div>{emptyText}</div>
        </div>
      )
    }

    return (
      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr>
              {columns.map(column => (
                <th style={styles.th} key={column.label}>{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id} className="iga-table-row">
                {columns.map(column => (
                  <td style={styles.td} key={column.label}>
                    {column.render ? column.render(item) : String(item[column.key] ?? '—')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  function actions(buttons, item) {
    const isBusy = working.endsWith(`-${item.id}`)

    return (
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {buttons.map(button => (
          <button
            key={button.label}
            type="button"
            disabled={isBusy || loading}
            onClick={button.onClick}
            style={{
              ...styles.button,
              background: button.color || COLORS.blue,
              padding: '8px 10px',
              opacity: isBusy || loading ? .55 : 1,
              cursor: isBusy || loading ? 'not-allowed' : 'pointer'
            }}
          >
            {isBusy && <RefreshCw size={12} className="iga-spin" />}
            {button.label}
          </button>
        ))}
      </div>
    )
  }

  function renderOverview() {
    return (
      <>
        <div className="iga-welcome-banner">
          <div className="iga-welcome-glow" />
          <div className="iga-welcome-content">
            <span className="iga-welcome-label">
              <Sparkles size={14} /> ADMINISTRATION CENTRE
            </span>
            <h2 className="iga-bounce">
              Welcome back, {adminName.split(' ')[0]}!
            </h2>
            <p>
              Your IGASHIP AFFILIATE management workspace is ready.
            </p>
          </div>
          <ShieldCheck className="iga-welcome-shield" size={75} />
        </div>

        <div className="iga-ticker">
          <div className="iga-ticker-label">IGASHIP UPDATE</div>
          <div className="iga-ticker-window">
            <div className="iga-ticker-track">
              <span>
                IGASHIP AFFILIATE ADMINISTRATION • MANAGE YOUR AFFILIATE NETWORK • MONITOR REFERRALS • REVIEW COMMISSIONS • MANAGE PAYOUTS •
              </span>
              <span>
                IGASHIP AFFILIATE ADMINISTRATION • MANAGE YOUR AFFILIATE NETWORK • MONITOR REFERRALS • REVIEW COMMISSIONS • MANAGE PAYOUTS •
              </span>
            </div>
          </div>
        </div>

        <div style={styles.grid}>
          <MetricCard
            label="Total affiliates"
            value={data.affiliates.length}
            icon={Users}
            description={`${pendingAffiliates} awaiting approval`}
          />
          <MetricCard
            label="Total referrals"
            value={data.referrals.length}
            icon={MousePointerClick}
            description="All recorded referrals"
          />
          <MetricCard
            label="Pending commissions"
            value={money(totalPending)}
            icon={CircleDollarSign}
            description={`${pendingCommissions} awaiting review`}
          />
          <MetricCard
            label="Paid commissions"
            value={money(totalPaid)}
            icon={Wallet}
            description="Total recorded as paid"
          />
        </div>

        <div style={styles.grid}>
          <div style={styles.card} className="iga-content-card">
            <h3 className="iga-card-heading">Affiliate status</h3>

            <div className="iga-stat-line">
              <span>Active</span>
              <strong>{data.affiliates.filter(x => x.status === 'active').length}</strong>
            </div>
            <div className="iga-stat-line">
              <span>Pending</span>
              <strong style={{ color: COLORS.orange }}>{pendingAffiliates}</strong>
            </div>
            <div className="iga-stat-line">
              <span>Suspended</span>
              <strong>{data.affiliates.filter(x => x.status === 'suspended').length}</strong>
            </div>
          </div>

          <div style={styles.card} className="iga-content-card">
            <h3 className="iga-card-heading">Pending payouts</h3>
            <strong className="iga-large-number">{pendingPayouts}</strong>
            <p className="iga-description">Awaiting administrative review</p>
            <button style={styles.button} onClick={() => setTab('payouts')}>
              Review payouts <ArrowUpRight size={14} />
            </button>
          </div>

          <div style={styles.card} className="iga-content-card">
            <h3 className="iga-card-heading">Pending affiliate applications</h3>
            <strong className="iga-large-number">{pendingAffiliates}</strong>
            <p className="iga-description">Applications awaiting approval</p>
            <button style={styles.button} onClick={() => setTab('affiliates')}>
              Review affiliates <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        <div style={styles.card} className="iga-content-card">
          <h3 className="iga-card-heading">
            IGASHIP AFFILIATE Administration
          </h3>
          <p className="iga-description iga-long-description">
            Manage affiliate applications, monitor referrals, review commissions
            and process payout requests from one secure administration workspace.
          </p>
          <div className="iga-status-footer">
            <Status value="active" />
            <span>Signed in as {adminRole.replace('_', ' ')}</span>
          </div>
        </div>
      </>
    )
  }

  function renderAffiliates() {
    const rows = filtered(data.affiliates, ['affiliate_code', 'status', 'user_id'])

    return (
      <div style={styles.card}>
        <div className="iga-section-heading">
          <div>
            <h3>Affiliate Management</h3>
            <p>Review applications and manage affiliate accounts.</p>
          </div>
          <Status value={`${rows.length} records`} />
        </div>

        {renderTable(rows, [
          { label: 'Affiliate ID', key: 'affiliate_code' },
          {
            label: 'User ID',
            render: x => <span title={x.user_id}>{x.user_id?.slice(0, 13) || '—'}...</span>
          },
          { label: 'Commission rate', render: x => `${x.commission_rate ?? 0}%` },
          {
            label: 'Date joined',
            render: x => x.created_at ? new Date(x.created_at).toLocaleDateString() : '—'
          },
          { label: 'Status', render: x => <Status value={x.status} /> },
          {
            label: 'Actions',
            render: x => actions([
              ...(x.status === 'pending' ? [{
                label: 'Approve',
                color: COLORS.green,
                onClick: () => changeAffiliateStatus(x, 'active')
              }] : []),
              ...(x.status === 'active' ? [{
                label: 'Suspend',
                color: COLORS.red,
                onClick: () => changeAffiliateStatus(x, 'suspended')
              }] : []),
              ...(x.status === 'suspended' ? [{
                label: 'Restore',
                color: COLORS.green,
                onClick: () => changeAffiliateStatus(x, 'active')
              }] : []),
              ...(x.status !== 'pending' ? [{
                label: 'Set pending',
                color: '#C2410C',
                onClick: () => changeAffiliateStatus(x, 'pending')
              }] : [])
            ], x)
          }
        ], 'No affiliate accounts found.')}
      </div>
    )
  }

  function renderReferrals() {
    const rows = filtered(data.referrals, ['referred_company', 'referral_status', 'affiliate_id'])

    return (
      <div style={styles.card}>
        <div className="iga-section-heading">
          <div>
            <h3>Referral Management</h3>
            <p>Monitor and update referral records.</p>
          </div>
        </div>

        {renderTable(rows, [
          { label: 'Company', key: 'referred_company' },
          { label: 'Affiliate ID', render: x => x.affiliate_id?.slice(0, 13) || '—' },
          {
            label: 'Date',
            render: x => x.created_at ? new Date(x.created_at).toLocaleDateString() : '—'
          },
          { label: 'Status', render: x => <Status value={x.referral_status} /> },
          {
            label: 'Actions',
            render: x => actions([
              ...(x.referral_status !== 'converted' ? [{
                label: 'Convert',
                color: COLORS.green,
                onClick: () => changeReferralStatus(x, 'converted')
              }] : []),
              ...(x.referral_status !== 'rejected' ? [{
                label: 'Reject',
                color: COLORS.red,
                onClick: () => changeReferralStatus(x, 'rejected')
              }] : []),
              ...(x.referral_status !== 'pending' ? [{
                label: 'Set pending',
                color: COLORS.orange,
                onClick: () => changeReferralStatus(x, 'pending')
              }] : [])
            ], x)
          }
        ], 'No referral records found.')}
      </div>
    )
  }

  function renderCommissions() {
    const rows = filtered(data.commissions, ['status', 'affiliate_id', 'referral_id', 'currency'])

    return (
      <div style={styles.card}>
        <div className="iga-section-heading">
          <div>
            <h3>Commission Management</h3>
            <p>Approve, reject and record commission payments.</p>
          </div>
        </div>

        {renderTable(rows, [
          { label: 'Affiliate ID', render: x => x.affiliate_id?.slice(0, 13) || '—' },
          { label: 'Referral ID', render: x => x.referral_id?.slice(0, 13) || '—' },
          { label: 'Amount', render: x => `${x.currency || ''} ${money(x.amount)}` },
          {
            label: 'Date',
            render: x => x.created_at ? new Date(x.created_at).toLocaleDateString() : '—'
          },
          { label: 'Status', render: x => <Status value={x.status} /> },
          {
            label: 'Actions',
            render: x => actions([
              ...(x.status === 'pending' ? [
                {
                  label: 'Approve',
                  color: COLORS.green,
                  onClick: () => changeCommissionStatus(x, 'approved')
                },
                {
                  label: 'Reject',
                  color: COLORS.red,
                  onClick: () => changeCommissionStatus(x, 'rejected')
                }
              ] : []),
              ...(x.status === 'approved' ? [{
                label: 'Mark paid',
                color: COLORS.blue,
                onClick: () => changeCommissionStatus(x, 'paid')
              }] : [])
            ], x)
          }
        ], 'No commission records found.')}
      </div>
    )
  }

  function renderPayouts() {
    const rows = filtered(data.payouts, ['status', 'affiliate_id', 'admin_note', 'currency'])

    return (
      <div style={styles.card}>
        <div className="iga-section-heading">
          <div>
            <h3>Payout Requests</h3>
            <p>Review payout requests and update their processing status.</p>
          </div>
        </div>

        {renderTable(rows, [
          { label: 'Affiliate ID', render: x => x.affiliate_id?.slice(0, 13) || '—' },
          { label: 'Amount', render: x => `${x.currency || ''} ${money(x.amount)}` },
          {
            label: 'Payout details',
            render: x => (
              <span style={{
                whiteSpace: 'pre-wrap',
                display: 'block',
                maxWidth: 220,
                overflowWrap: 'anywhere'
              }}>
                {JSON.stringify(x.payout_details || {})}
              </span>
            )
          },
          { label: 'Admin note', render: x => x.admin_note || '—' },
          { label: 'Status', render: x => <Status value={x.status} /> },
          {
            label: 'Actions',
            render: x => actions([
              ...(x.status === 'pending' ? [
                {
                  label: 'Approve',
                  color: COLORS.green,
                  onClick: () => changePayoutStatus(x, 'approved')
                },
                {
                  label: 'Reject',
                  color: COLORS.red,
                  onClick: () => changePayoutStatus(x, 'rejected')
                }
              ] : []),
              ...(x.status === 'approved' ? [{
                label: 'Mark paid',
                color: COLORS.blue,
                onClick: () => changePayoutStatus(x, 'paid')
              }] : [])
            ], x)
          }
        ], 'No payout requests found.')}
      </div>
    )
  }

  function renderContent() {
    switch (tab) {
      case 'affiliates': return renderAffiliates()
      case 'referrals': return renderReferrals()
      case 'commissions': return renderCommissions()
      case 'payouts': return renderPayouts()
      default: return renderOverview()
    }
  }

  if (checking) {
    return (
      <div className="iga-loading-screen">
        <RefreshCw size={32} className="iga-spin" color={COLORS.orange} />
        <strong>Verifying administrator access...</strong>
      </div>
    )
  }

  if (!authorized) {
    return (
      <div className="iga-loading-screen">
        <ShieldCheck size={48} color={COLORS.orange} />
        <h2>Administrator access required</h2>
        <p>Your account does not have permission to access this area.</p>
        <Link to="/admin-login">Return to administrator login</Link>
      </div>
    )
  }

  const currentTab = NAVIGATION.find(x => x.id === tab)

  return (
    <main style={styles.page}>
      {mobileMenu && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileMenu(false)}
          className="iga-sidebar-overlay"
        />
      )}

      <aside
        className={`iga-admin-sidebar ${mobileMenu ? 'iga-sidebar-open' : ''}`}
        style={styles.sidebar}
      >
        <div className="iga-sidebar-brand-row">
          <Link to="/" style={styles.brand}>
            <img src={LOGO} alt="IGASHIP logo" style={styles.logo} />
            <span>
              <strong className="iga-brand-title">IGASHIP AFFILIATE</strong>
              <small className="iga-brand-subtitle">ADMINISTRATION</small>
            </span>
          </Link>

          <button
            className="iga-mobile-close"
            onClick={() => setMobileMenu(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="iga-sidebar-label">MANAGEMENT</div>

        <nav style={styles.nav}>
          {NAVIGATION.map(item => {
            const Icon = item.icon
            const active = tab === item.id

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id)
                  setMobileMenu(false)
                  setSearch('')
                }}
                style={{
                  ...styles.navButton,
                  background: active ? COLORS.orange : 'transparent',
                  color: active ? '#fff' : '#CBD5E1'
                }}
                className="iga-nav-item"
              >
                <Icon size={19} />
                {item.label}

                {item.id === 'affiliates' && pendingAffiliates > 0 && (
                  <span className="iga-nav-count">{pendingAffiliates}</span>
                )}

                {item.id === 'payouts' && pendingPayouts > 0 && (
                  <span className="iga-nav-count">{pendingPayouts}</span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="iga-sidebar-label iga-website-label">WEBSITE CONTROL</div>

        <Link
          to="/admin/website-settings"
          onClick={() => setMobileMenu(false)}
          className="iga-settings-link"
        >
          <Settings size={19} />
          Website Settings
          <ChevronRight size={16} className="iga-settings-arrow" />
        </Link>

        <Link
          to="/"
          onClick={() => setMobileMenu(false)}
          className="iga-settings-link"
        >
          <Globe size={19} />
          View Live Website
          <ArrowUpRight size={15} className="iga-settings-arrow" />
        </Link>

        <div className="iga-sidebar-bottom">
          <div className="iga-admin-identity">
            <div className="iga-admin-avatar">
              {adminName.charAt(0).toUpperCase()}
            </div>
            <div style={{ minWidth: 0 }}>
              <div className="iga-admin-name">{adminName}</div>
              <small className="iga-admin-role">{adminRole.replace('_', ' ')}</small>
            </div>
          </div>

          <div className="iga-authorised">Authorised administrator</div>

          <button onClick={logout} type="button" className="iga-logout">
            <LogOut size={18} />
            Sign Out
          </button>

          <small className="iga-sidebar-footer">Developed By Joma’s Media</small>
        </div>
      </aside>

      <section className="iga-admin-main" style={styles.main}>
        <header style={styles.top}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={() => setMobileMenu(true)}
              className="iga-admin-menu"
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div>
              <div className="iga-eyebrow">IGASHIP AFFILIATE</div>
              <h1 className="iga-page-title">
                {currentTab?.label || 'Overview'}
              </h1>
              <div className="iga-page-subtitle">Administration workspace</div>
            </div>
          </div>

          <button
            onClick={loadData}
            disabled={loading}
            type="button"
            style={{
              ...styles.button,
              background: COLORS.blue,
              opacity: loading ? .6 : 1
            }}
          >
            <RefreshCw size={15} className={loading ? 'iga-spin' : ''} />
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </header>

        {notice && (
          <div
            className={`iga-notice ${notice.type === 'error' ? 'iga-notice-error' : ''}`}
            role="status"
          >
            {notice.type === 'error'
              ? <AlertCircle size={19} />
              : <CheckCircle2 size={19} />}
            <span>{notice.message}</span>
            <button onClick={() => setNotice(null)} aria-label="Dismiss notification">
              <X size={16} />
            </button>
          </div>
        )}

        {tab !== 'overview' && (
          <div className="iga-search-box">
            <Search size={19} color={COLORS.muted} />
            <input
              style={{
                ...styles.input,
                border: 0,
                padding: 5,
                background: 'transparent'
              }}
              placeholder={`Search ${currentTab?.label.toLowerCase()}...`}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch('')} className="iga-clear-search">
                <X size={17} />
              </button>
            )}
          </div>
        )}

        {loading && (
          <div className="iga-sync-message">
            <RefreshCw size={13} className="iga-spin" />
            Synchronising database records...
          </div>
        )}

        <div key={tab} className="iga-page-content">
          {renderContent()}
        </div>

        <footer className="iga-main-footer">
          <span>
            © {new Date().getFullYear()} IGA Shipbuilding and Repair Yard Limited.
          </span>
          <span>Developed By Joma’s Media</span>
        </footer>
      </section>

      <style>{`
        * {
          box-sizing: border-box;
        }

        .iga-admin-sidebar {
          position: fixed;
          inset: 0 auto 0 0;
          z-index: 50;
          transition: transform .35s cubic-bezier(.2,.8,.2,1);
        }

        .iga-admin-main {
          margin-left: 270px;
          width: calc(100% - 270px);
        }

        .iga-sidebar-brand-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .iga-brand-title {
          display: block;
          font-size: 13px;
          letter-spacing: -.2px;
        }

        .iga-brand-subtitle {
          display: block;
          color: ${COLORS.gold};
          font-size: 9px;
          letter-spacing: 1.3px;
          margin-top: 6px;
        }

        .iga-sidebar-label {
          color: #94A3B8;
          font-size: 10px;
          font-weight: 900;
          margin-bottom: 13px;
          letter-spacing: 1.5px;
        }

        .iga-website-label {
          margin-top: 30px;
        }

        .iga-nav-item:hover {
          background: rgba(255,255,255,.11) !important;
          color: #fff !important;
          transform: translateX(4px);
        }

        .iga-nav-count {
          margin-left: auto;
          background: rgba(255,255,255,.2);
          padding: 3px 7px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 900;
        }

        .iga-settings-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 12px;
          border-radius: 10px;
          color: #CBD5E1;
          font-size: 13px;
          font-weight: 750;
          text-decoration: none;
          transition: all .25s ease;
        }

        .iga-settings-link:hover {
          color: #fff;
          background: rgba(255,255,255,.1);
          transform: translateX(4px);
        }

        .iga-settings-arrow {
          margin-left: auto;
          opacity: .65;
        }

        .iga-sidebar-bottom {
          margin-top: auto;
          border-top: 1px solid #263750;
          padding-top: 18px;
        }

        .iga-admin-identity {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .iga-admin-avatar {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: ${COLORS.orange};
          color: white;
          font-weight: 900;
          font-size: 17px;
          flex-shrink: 0;
        }

        .iga-admin-name {
          font-size: 12px;
          font-weight: 850;
          overflow-wrap: anywhere;
        }

        .iga-admin-role {
          color: ${COLORS.gold};
          display: block;
          margin-top: 5px;
          text-transform: capitalize;
        }

        .iga-authorised {
          color: #94A3B8;
          font-size: 10px;
          margin-top: 10px;
        }

        .iga-logout {
          margin-top: 17px;
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 10px;
          background: rgba(255,255,255,.07);
          color: white;
          cursor: pointer;
          font-size: 12px;
          font-weight: 800;
          transition: all .25s ease;
        }

        .iga-logout:hover {
          background: ${COLORS.orange};
          transform: translateY(-2px);
        }

        .iga-sidebar-footer {
          color: #94A3B8;
          display: block;
          margin-top: 20px;
          font-size: 10px;
        }

        .iga-admin-menu,
        .iga-mobile-close {
          display: none;
          border: 0;
          background: #fff;
          color: ${COLORS.blue};
          padding: 10px;
          border-radius: 10px;
          cursor: pointer;
        }

        .iga-sidebar-overlay {
          display: none;
        }

        .iga-eyebrow {
          color: ${COLORS.orange};
          font-size: 10px;
          font-weight: 950;
          letter-spacing: 1.5px;
        }

        .iga-page-title {
          font-size: 25px;
          margin: 5px 0 0;
          font-weight: 950;
          letter-spacing: -.8px;
          animation: iga-pop-in .5s ease both;
        }

        .iga-page-subtitle {
          font-size: 11px;
          color: ${COLORS.muted};
          margin-top: 5px;
        }

        .iga-welcome-banner {
          min-height: 185px;
          padding: 27px;
          margin-bottom: 20px;
          border-radius: 19px;
          background: linear-gradient(120deg, #06152D 0%, #102D4C 65%, #173A5A 100%);
          color: #fff;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          box-shadow: 0 12px 35px rgba(6,21,45,.14);
        }

        .iga-welcome-glow {
          position: absolute;
          width: 240px;
          height: 240px;
          right: 60px;
          top: -120px;
          border-radius: 50%;
          background: ${COLORS.orange};
          opacity: .17;
          filter: blur(35px);
          animation: iga-glow 5s ease-in-out infinite alternate;
        }

        .iga-welcome-content {
          position: relative;
          z-index: 2;
        }

        .iga-welcome-label {
          display: flex;
          align-items: center;
          gap: 7px;
          color: ${COLORS.gold};
          font-size: 10px;
          letter-spacing: 1.7px;
          font-weight: 900;
        }

        .iga-welcome-banner h2 {
          font-size: clamp(22px, 3vw, 31px);
          margin: 14px 0 8px;
          letter-spacing: -1px;
        }

        .iga-welcome-banner p {
          color: #CBD5E1;
          font-size: 12px;
          margin: 0;
          line-height: 1.7;
        }

        .iga-welcome-shield {
          position: absolute;
          right: 35px;
          color: ${COLORS.gold};
          opacity: .2;
          animation: iga-float 4s ease-in-out infinite;
        }

        .iga-bounce {
          animation: iga-bounce 2.8s ease-in-out infinite;
          transform-origin: center;
        }

        .iga-ticker {
          height: 43px;
          display: flex;
          align-items: center;
          border-radius: 10px;
          overflow: hidden;
          background: #fff;
          border: 1px solid ${COLORS.border};
          margin-bottom: 21px;
        }

        .iga-ticker-label {
          height: 100%;
          display: flex;
          align-items: center;
          padding: 0 13px;
          flex-shrink: 0;
          color: #fff;
          background: ${COLORS.orange};
          font-size: 9px;
          font-weight: 950;
          letter-spacing: .8px;
          z-index: 2;
        }

        .iga-ticker-window {
          overflow: hidden;
          white-space: nowrap;
          flex: 1;
        }

        .iga-ticker-track {
          width: max-content;
          display: flex;
          animation: iga-marquee 30s linear infinite;
        }

        .iga-ticker-track span {
          padding-right: 35px;
          color: ${COLORS.blue};
          font-size: 10px;
          font-weight: 850;
          letter-spacing: .7px;
        }

        .iga-ticker:hover .iga-ticker-track {
          animation-play-state: paused;
        }

        .iga-metric {
          animation: iga-rise .55s ease both;
          transition: transform .3s ease, box-shadow .3s ease;
        }

        .iga-metric:nth-child(2) { animation-delay: .08s; }
        .iga-metric:nth-child(3) { animation-delay: .16s; }
        .iga-metric:nth-child(4) { animation-delay: .24s; }

        .iga-metric:hover {
          transform: translateY(-7px) scale(1.015);
          box-shadow: 0 16px 32px rgba(6,21,45,.1);
        }

        .iga-metric-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: ${COLORS.muted};
          font-size: 12px;
          font-weight: 800;
          gap: 10px;
        }

        .iga-metric-icon {
          display: grid;
          place-items: center;
          width: 43px;
          height: 43px;
          border-radius: 12px;
          background: #FFF1E9;
          transition: transform .35s ease;
        }

        .iga-metric:hover .iga-metric-icon {
          transform: rotate(-9deg) scale(1.12);
        }

        .iga-metric-value {
          font-size: 27px;
          font-weight: 950;
          margin-top: 14px;
          letter-spacing: -1px;
          color: ${COLORS.blue};
        }

        .iga-pop-text {
          animation: iga-pop-in .7s cubic-bezier(.2,1.5,.5,1) both;
        }

        .iga-metric-description {
          font-size: 10px;
          color: ${COLORS.muted};
          margin-top: 5px;
        }

        .iga-content-card {
          transition: transform .3s ease, box-shadow .3s ease;
          animation: iga-rise .5s ease both;
        }

        .iga-content-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 13px 28px rgba(6,21,45,.075);
        }

        .iga-card-heading {
          margin-top: 0;
          color: ${COLORS.blue};
          font-size: 17px;
          font-weight: 900;
        }

        .iga-large-number {
          display: inline-block;
          font-size: 34px;
          color: ${COLORS.orange};
          animation: iga-pop-in .6s ease both;
        }

        .iga-description {
          color: ${COLORS.muted};
          font-size: 12px;
          line-height: 1.8;
        }

        .iga-long-description {
          font-size: 13px;
        }

        .iga-status-footer {
          display: flex;
          gap: 10px;
          align-items: center;
          margin-top: 15px;
          flex-wrap: wrap;
          font-size: 11px;
          color: ${COLORS.muted};
        }

        .iga-stat-line {
          display: flex;
          justify-content: space-between;
          padding: 11px 0;
          border-bottom: 1px solid #EDF0F4;
          font-size: 12px;
          color: ${COLORS.muted};
        }

        .iga-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 14px;
        }

        .iga-section-heading h3 {
          margin: 0;
          font-size: 16px;
          font-weight: 900;
        }

        .iga-section-heading p {
          margin: 6px 0 0;
          color: ${COLORS.muted};
          font-size: 11px;
          line-height: 1.7;
        }

        .iga-table-row {
          transition: background .2s ease;
        }

        .iga-table-row:hover {
          background: #FFF8F4;
        }

        .iga-empty {
          padding: 40px;
          text-align: center;
          color: ${COLORS.muted};
          font-size: 12px;
          display: grid;
          justify-items: center;
          gap: 12px;
        }

        .iga-notice {
          background: #DCFCE7;
          border: 1px solid #BBF7D0;
          color: #166534;
          border-radius: 11px;
          padding: 13px 15px;
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          font-weight: 750;
          animation: iga-rise .25s ease both;
        }

        .iga-notice-error {
          background: #FEE2E2;
          border-color: #FECACA;
          color: #991B1B;
        }

        .iga-notice button {
          margin-left: auto;
          border: 0;
          background: transparent;
          color: inherit;
          cursor: pointer;
          display: flex;
          align-items: center;
        }

        .iga-search-box {
          background: #fff;
          padding: 11px 14px;
          border-radius: 13px;
          border: 1px solid ${COLORS.border};
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .iga-clear-search {
          border: 0;
          background: transparent;
          color: ${COLORS.muted};
          cursor: pointer;
        }

        .iga-sync-message {
          color: ${COLORS.muted};
          margin-bottom: 15px;
          font-size: 11px;
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .iga-page-content {
          animation: iga-page-enter .35s ease both;
        }

        .iga-main-footer {
          padding: 30px 0;
          color: ${COLORS.muted};
          font-size: 10px;
          display: flex;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .iga-loading-screen {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
          text-align: center;
          padding: 25px;
          font-family: Manrope, sans-serif;
          color: ${COLORS.blue};
        }

        .iga-spin {
          animation: iga-spin 1s linear infinite;
        }

        button:disabled {
          cursor: not-allowed !important;
        }

        button:not(:disabled):active {
          transform: scale(.97);
        }

        @keyframes iga-spin {
          to { transform: rotate(360deg); }
        }

        @keyframes iga-rise {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes iga-page-enter {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes iga-pop-in {
          0% { opacity: 0; transform: scale(.75); }
          70% { transform: scale(1.07); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes iga-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes iga-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(5deg); }
        }

        @keyframes iga-glow {
          from { transform: scale(.8); opacity: .12; }
          to { transform: scale(1.25); opacity: .24; }
        }

        @keyframes iga-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @media(max-width: 800px) {
          .iga-admin-sidebar {
            width: 285px !important;
            max-width: 85vw;
            transform: translateX(-110%);
          }

          .iga-admin-sidebar.iga-sidebar-open {
            transform: translateX(0);
          }

          .iga-mobile-close {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .iga-admin-menu {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .iga-admin-main {
            margin-left: 0 !important;
            padding: 20px 14px !important;
            width: 100%;
          }

          .iga-sidebar-overlay {
            display: block;
            position: fixed;
            inset: 0;
            z-index: 40;
            background: rgba(3,12,27,.65);
            border: 0;
            width: 100%;
            height: 100%;
          }

          .iga-welcome-shield {
            right: 15px;
            opacity: .12;
          }
        }

        @media(max-width: 480px) {
          .iga-admin-main h1 {
            font-size: 21px !important;
          }

          .iga-admin-main {
            padding: 17px 12px !important;
          }

          .iga-metric {
            padding: 17px !important;
          }

          .iga-welcome-banner {
            min-height: 165px;
            padding: 20px;
          }

          .iga-welcome-banner h2 {
            font-size: 23px;
          }

          .iga-ticker-label {
            padding: 0 8px;
            font-size: 8px;
          }

          .iga-main-footer {
            flex-direction: column;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>
    </main>
  )
}
