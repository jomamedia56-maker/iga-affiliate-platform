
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
  Clock3,
  Ban,
  ArrowUpRight,
  Activity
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
    width: 260,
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
    marginBottom: 36,
    textDecoration: 'none',
    color: '#fff'
  },
  logo: {
    width: 43,
    height: 43,
    objectFit: 'contain',
    borderRadius: 8,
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
    borderRadius: 10,
    background: 'transparent',
    color: '#CBD5E1',
    cursor: 'pointer',
    textAlign: 'left',
    fontSize: 13,
    fontWeight: 750,
    width: '100%',
    transition: 'background .2s ease, transform .2s ease'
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
    marginBottom: 28,
    flexWrap: 'wrap'
  },
  card: {
    background: '#fff',
    padding: 21,
    borderRadius: 15,
    border: `1px solid ${COLORS.border}`,
    boxShadow: '0 5px 20px rgba(6,21,45,.035)'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit,minmax(175px,1fr))',
    gap: 15,
    marginBottom: 20
  },
  button: {
    border: 0,
    borderRadius: 8,
    padding: '10px 13px',
    background: COLORS.orange,
    color: '#fff',
    fontWeight: 800,
    cursor: 'pointer',
    fontSize: 12,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    transition: 'opacity .2s ease, transform .2s ease'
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
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: COLORS.muted,
        fontSize: 12,
        fontWeight: 750
      }}>
        {label}
        <span style={{
          background: '#FFF1E9',
          padding: 9,
          borderRadius: 10
        }}>
          <Icon size={19} color={COLORS.orange} />
        </span>
      </div>

      <div style={{
        fontSize: 27,
        fontWeight: 900,
        marginTop: 14,
        letterSpacing: '-1px'
      }}>
        {value}
      </div>

      {description && (
        <div style={{
          fontSize: 10,
          color: COLORS.muted,
          marginTop: 5
        }}>
          {description}
        </div>
      )}
    </div>
  )
}

export default function AdminDashboard() {
  const [user, setUser] = useState(null)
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
        supabase
          .from('affiliates')
          .select('*')
          .order('created_at', { ascending: false }),

        supabase
          .from('referrals')
          .select('*')
          .order('created_at', { ascending: false }),

        supabase
          .from('commissions')
          .select('*')
          .order('created_at', { ascending: false }),

        supabase
          .from('payout_requests')
          .select('*')
          .order('created_at', { ascending: false })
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
      notify(
        error.message || 'Unable to load management records.',
        'error'
      )
    } finally {
      setLoading(false)
    }
  }, [notify])

  useEffect(() => {
    let mounted = true

    async function verifyAdmin() {
      try {
        const { data: auth, error: authError } =
          await supabase.auth.getUser()

        if (authError || !auth?.user) {
          window.location.replace('/admin-login')
          return
        }

        const { data: profile, error: profileError } =
          await supabase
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

        setUser(auth.user)
        setAdminName(
          profile.full_name ||
          auth.user.email ||
          'Administrator'
        )
        setAdminRole(profile.role)
        setAuthorized(true)

      } catch (error) {
        if (mounted) {
          notify(
            error.message || 'Unable to verify administrator access.',
            'error'
          )
        }
      } finally {
        if (mounted) setChecking(false)
      }
    }

    verifyAdmin()

    return () => {
      mounted = false
    }
  }, [notify])

  useEffect(() => {
    if (authorized) loadData()
  }, [authorized, loadData])

  useEffect(() => {
    if (!notice) return

    const timer = window.setTimeout(() => {
      setNotice(null)
    }, 4500)

    return () => window.clearTimeout(timer)
  }, [notice])

  async function updateRecord(
    table,
    id,
    updates,
    successMessage
  ) {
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
        throw new Error(
          'No record was updated. Check administrator permissions and whether the record still exists.'
        )
      }

      notify(successMessage, 'success')
      await loadData()
      return true

    } catch (error) {
      notify(
        error.message || 'The update could not be completed.',
        'error'
      )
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

    const confirmed = window.confirm(
      `Are you sure you want to ${labels[status]} affiliate ${affiliate.affiliate_code}?`
    )

    if (!confirmed) return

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

    if (!window.confirm(
      `Change this referral status to ${status}?`
    )) return

    await updateRecord(
      'referrals',
      referral.id,
      { referral_status: status },
      `Referral successfully marked ${status}.`
    )
  }

  async function changeCommissionStatus(commission, status) {
    if (!STATUS_VALUES.commissions.includes(status)) return

    if (!window.confirm(
      `Change this commission status to ${status}?`
    )) return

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
      note = window.prompt(
        'Enter the reason for rejecting this payout:',
        ''
      )

      if (note === null) return

      if (!note.trim()) {
        notify('Please provide a reason for rejecting this payout.', 'error')
        return
      }
    } else {
      note = window.prompt(
        'Add an optional administrative note:',
        payout.admin_note || ''
      )

      if (note === null) return
    }

    if (!window.confirm(
      `Are you sure you want to mark this payout as ${status}?`
    )) return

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
    const confirmed = window.confirm(
      'Are you sure you want to sign out?'
    )

    if (!confirmed) return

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
        String(item[field] ?? '')
          .toLowerCase()
          .includes(term)
      )
    )
  }

  const totalPending = data.commissions
    .filter(item => item.status === 'pending')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0)

  const totalPaid = data.commissions
    .filter(item => item.status === 'paid')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0)

  const pendingAffiliates = data.affiliates.filter(
    item => item.status === 'pending'
  ).length

  const pendingPayouts = data.payouts.filter(
    item => item.status === 'pending'
  ).length

  const pendingCommissions = data.commissions.filter(
    item => item.status === 'pending'
  ).length

  function renderTable(items, columns, emptyText) {
    if (!items.length) {
      return (
        <div style={{
          padding: 40,
          textAlign: 'center',
          color: COLORS.muted
        }}>
          <Activity
            size={28}
            style={{ marginBottom: 10, opacity: .5 }}
          />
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
                <th style={styles.th} key={column.label}>
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {items.map(item => (
              <tr key={item.id}>
                {columns.map(column => (
                  <td style={styles.td} key={column.label}>
                    {column.render
                      ? column.render(item)
                      : String(item[column.key] ?? '—')}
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
      <div style={{
        display: 'flex',
        gap: 6,
        flexWrap: 'wrap'
      }}>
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
            {isBusy ? (
              <RefreshCw size={12} className="iga-spin" />
            ) : null}
            {button.label}
          </button>
        ))}
      </div>
    )
  }

  function renderOverview() {
    return (
      <>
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
          <div style={styles.card}>
            <h3 style={{ marginTop: 0 }}>Affiliate status</h3>

            <div className="iga-stat-line">
              <span>Active</span>
              <strong>
                {data.affiliates.filter(x => x.status === 'active').length}
              </strong>
            </div>

            <div className="iga-stat-line">
              <span>Pending</span>
              <strong style={{ color: COLORS.orange }}>
                {pendingAffiliates}
              </strong>
            </div>

            <div className="iga-stat-line">
              <span>Suspended</span>
              <strong>
                {data.affiliates.filter(x => x.status === 'suspended').length}
              </strong>
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={{ marginTop: 0 }}>Pending payouts</h3>
            <strong style={{
              fontSize: 32,
              color: COLORS.orange
            }}>
              {pendingPayouts}
            </strong>
            <p style={{
              color: COLORS.muted,
              fontSize: 12
            }}>
              Awaiting administrative review
            </p>
            <button
              style={styles.button}
              onClick={() => setTab('payouts')}
            >
              Review payouts <ArrowUpRight size={14} />
            </button>
          </div>

          <div style={styles.card}>
            <h3 style={{ marginTop: 0 }}>Pending affiliate applications</h3>
            <strong style={{
              fontSize: 32,
              color: COLORS.orange
            }}>
              {pendingAffiliates}
            </strong>
            <p style={{
              color: COLORS.muted,
              fontSize: 12
            }}>
              Applications awaiting approval
            </p>
            <button
              style={styles.button}
              onClick={() => setTab('affiliates')}
            >
              Review affiliates <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        <div style={styles.card}>
          <h3 style={{ marginTop: 0 }}>
            IGASHIP AFFILIATE Administration
          </h3>

          <p style={{
            color: COLORS.muted,
            fontSize: 13,
            lineHeight: 1.9
          }}>
            Manage affiliate applications, monitor referrals,
            review commissions and process payout requests
            from one secure administration workspace.
          </p>

          <div style={{
            display: 'flex',
            gap: 9,
            flexWrap: 'wrap',
            marginTop: 16
          }}>
            <Status value="active" />
            <span style={{
              fontSize: 11,
              color: COLORS.muted
            }}>
              Signed in as {adminRole.replace('_', ' ')}
            </span>
          </div>
        </div>
      </>
    )
  }

  function renderAffiliates() {
    const rows = filtered(
      data.affiliates,
      ['affiliate_code', 'status', 'user_id']
    )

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
          {
            label: 'Affiliate ID',
            key: 'affiliate_code'
          },
          {
            label: 'User ID',
            render: x => (
              <span title={x.user_id}>
                {x.user_id?.slice(0, 13) || '—'}...
              </span>
            )
          },
          {
            label: 'Commission rate',
            render: x => `${x.commission_rate ?? 0}%`
          },
          {
            label: 'Date joined',
            render: x => x.created_at
              ? new Date(x.created_at).toLocaleDateString()
              : '—'
          },
          {
            label: 'Status',
            render: x => <Status value={x.status} />
          },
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
    const rows = filtered(
      data.referrals,
      ['referred_company', 'referral_status', 'affiliate_id']
    )

    return (
      <div style={styles.card}>
        <div className="iga-section-heading">
          <div>
            <h3>Referral Management</h3>
            <p>Monitor and update referral records.</p>
          </div>
        </div>

        {renderTable(rows, [
          {
            label: 'Company',
            key: 'referred_company'
          },
          {
            label: 'Affiliate ID',
            render: x => x.affiliate_id?.slice(0, 13) || '—'
          },
          {
            label: 'Date',
            render: x => x.created_at
              ? new Date(x.created_at).toLocaleDateString()
              : '—'
          },
          {
            label: 'Status',
            render: x => <Status value={x.referral_status} />
          },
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
    const rows = filtered(
      data.commissions,
      ['status', 'affiliate_id', 'referral_id', 'currency']
    )

    return (
      <div style={styles.card}>
        <div className="iga-section-heading">
          <div>
            <h3>Commission Management</h3>
            <p>Approve, reject and record commission payments.</p>
          </div>
        </div>

        {renderTable(rows, [
          {
            label: 'Affiliate ID',
            render: x => x.affiliate_id?.slice(0, 13) || '—'
          },
          {
            label: 'Referral ID',
            render: x => x.referral_id?.slice(0, 13) || '—'
          },
          {
            label: 'Amount',
            render: x => `${x.currency || ''} ${money(x.amount)}`
          },
          {
            label: 'Date',
            render: x => x.created_at
              ? new Date(x.created_at).toLocaleDateString()
              : '—'
          },
          {
            label: 'Status',
            render: x => <Status value={x.status} />
          },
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

              ...(x.status === 'approved' ? [
                {
                  label: 'Mark paid',
                  color: COLORS.blue,
                  onClick: () => changeCommissionStatus(x, 'paid')
                }
              ] : [])
            ], x)
          }
        ], 'No commission records found.')}
      </div>
    )
  }

  function renderPayouts() {
    const rows = filtered(
      data.payouts,
      ['status', 'affiliate_id', 'admin_note', 'currency']
    )

    return (
      <div style={styles.card}>
        <div className="iga-section-heading">
          <div>
            <h3>Payout Requests</h3>
            <p>Review payout requests and update their processing status.</p>
          </div>
        </div>

        {renderTable(rows, [
          {
            label: 'Affiliate ID',
            render: x => x.affiliate_id?.slice(0, 13) || '—'
          },
          {
            label: 'Amount',
            render: x => `${x.currency || ''} ${money(x.amount)}`
          },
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
          {
            label: 'Admin note',
            render: x => x.admin_note || '—'
          },
          {
            label: 'Status',
            render: x => <Status value={x.status} />
          },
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

              ...(x.status === 'approved' ? [
                {
                  label: 'Mark paid',
                  color: COLORS.blue,
                  onClick: () => changePayoutStatus(x, 'paid')
                }
              ] : [])
            ], x)
          }
        ], 'No payout requests found.')}
      </div>
    )
  }

  function renderContent() {
    switch (tab) {
      case 'affiliates':
        return renderAffiliates()
      case 'referrals':
        return renderReferrals()
      case 'commissions':
        return renderCommissions()
      case 'payouts':
        return renderPayouts()
      default:
        return renderOverview()
    }
  }

  if (checking) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'grid',
        placeContent: 'center',
        textAlign: 'center',
        fontFamily: 'Manrope, sans-serif',
        color: COLORS.blue
      }}>
        <RefreshCw
          size={30}
          className="iga-spin"
          style={{ margin: '0 auto 15px', color: COLORS.orange }}
        />
        <strong>Verifying administrator access...</strong>
      </div>
    )
  }

  if (!authorized) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'grid',
        placeContent: 'center',
        padding: 25,
        textAlign: 'center',
        fontFamily: 'Manrope, sans-serif'
      }}>
        <ShieldCheck
          size={48}
          color={COLORS.orange}
          style={{ margin: 'auto' }}
        />
        <h2>Administrator access required</h2>
        <p>
          Your account does not have permission to access this area.
        </p>
        <Link to="/admin-login">
          Return to administrator login
        </Link>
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
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Link to="/" style={styles.brand}>
            <img
              src={LOGO}
              alt="IGASHIP logo"
              style={styles.logo}
            />

            <span>
              <strong style={{
                display: 'block',
                fontSize: 13
              }}>
                IGASHIP AFFILIATE
              </strong>

              <small style={{
                color: COLORS.gold,
                fontSize: 9,
                letterSpacing: 1
              }}>
                ADMINISTRATION
              </small>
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

        <div style={{
          color: '#94A3B8',
          fontSize: 10,
          fontWeight: 850,
          marginBottom: 13,
          letterSpacing: 1
        }}>
          MANAGEMENT
        </div>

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
                  background: active
                    ? COLORS.orange
                    : 'transparent',
                  color: active ? '#fff' : '#CBD5E1'
                }}
              >
                <Icon size={18} />
                {item.label}

                {item.id === 'affiliates' && pendingAffiliates > 0 && (
                  <span className="iga-nav-count">
                    {pendingAffiliates}
                  </span>
                )}

                {item.id === 'payouts' && pendingPayouts > 0 && (
                  <span className="iga-nav-count">
                    {pendingPayouts}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div style={{ marginTop: 'auto' }}>
          <div style={{
            borderTop: '1px solid #263750',
            paddingTop: 18,
            marginTop: 30
          }}>
            <div style={{
              fontSize: 12,
              fontWeight: 850,
              overflowWrap: 'anywhere'
            }}>
              {adminName}
            </div>

            <small style={{
              color: COLORS.gold,
              display: 'block',
              marginTop: 5,
              textTransform: 'capitalize'
            }}>
              {adminRole.replace('_', ' ')}
            </small>

            <small style={{
              color: '#94A3B8',
              display: 'block',
              marginTop: 5
            }}>
              Authorised administrator
            </small>
          </div>

          <button
            onClick={logout}
            type="button"
            style={{
              ...styles.navButton,
              marginTop: 17,
              width: '100%',
              background: 'rgba(255,255,255,.07)'
            }}
          >
            <LogOut size={18} />
            Sign Out
          </button>

          <small style={{
            color: '#94A3B8',
            display: 'block',
            marginTop: 20,
            fontSize: 10
          }}>
            Developed By Joma’s Media
          </small>
        </div>
      </aside>

      <section className="iga-admin-main" style={styles.main}>
        <header style={styles.top}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12
          }}>
            <button
              onClick={() => setMobileMenu(true)}
              className="iga-admin-menu"
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div>
              <div style={{
                color: COLORS.orange,
                fontSize: 10,
                fontWeight: 900,
                letterSpacing: 1.4
              }}>
                IGASHIP AFFILIATE
              </div>

              <h1 style={{
                fontSize: 24,
                margin: '5px 0 0',
                fontWeight: 900
              }}>
                {currentTab?.label || 'Overview'}
              </h1>

              <div style={{
                fontSize: 11,
                color: COLORS.muted,
                marginTop: 5
              }}>
                Administration workspace
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap'
          }}>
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
              <RefreshCw
                size={15}
                className={loading ? 'iga-spin' : ''}
              />
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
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
            <button
              onClick={() => setNotice(null)}
              aria-label="Dismiss notification"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {tab !== 'overview' && (
          <div style={{
            ...styles.card,
            marginBottom: 18,
            display: 'flex',
            gap: 10,
            alignItems: 'center'
          }}>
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
              <button
                onClick={() => setSearch('')}
                style={{
                  border: 0,
                  background: 'transparent',
                  color: COLORS.muted,
                  cursor: 'pointer'
                }}
              >
                <X size={17} />
              </button>
            )}
          </div>
        )}

        {loading && (
          <div style={{
            color: COLORS.muted,
            marginBottom: 15,
            fontSize: 11,
            display: 'flex',
            alignItems: 'center',
            gap: 7
          }}>
            <RefreshCw size={13} className="iga-spin" />
            Synchronising database records...
          </div>
        )}

        {renderContent()}

        <footer style={{
          padding: '30px 0',
          color: COLORS.muted,
          fontSize: 11,
          display: 'flex',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap'
        }}>
          <span>
            © {new Date().getFullYear()} IGA Shipbuilding and Repair Yard Limited.
          </span>

          <span>
            Developed By Joma’s Media
          </span>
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
          transition: transform .3s ease;
        }

        .iga-admin-main {
          margin-left: 260px;
        }

        .iga-admin-menu,
        .iga-mobile-close {
          display: none;
          border: 0;
          background: #fff;
          color: ${COLORS.blue};
          padding: 10px;
          border-radius: 9px;
          cursor: pointer;
        }

        .iga-sidebar-overlay {
          display: none;
        }

        .iga-nav-count {
          margin-left: auto;
          background: rgba(255,255,255,.18);
          padding: 3px 7px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 900;
        }

        .iga-metric {
          transition: transform .25s ease, box-shadow .25s ease;
          animation: iga-rise .45s ease both;
        }

        .iga-metric:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(6,21,45,.08);
        }

        .iga-stat-line {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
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
        }

        .iga-section-heading p {
          margin: 6px 0 0;
          color: ${COLORS.muted};
          font-size: 11px;
          line-height: 1.7;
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

        .iga-spin {
          animation: iga-spin 1s linear infinite;
        }

        @keyframes iga-spin {
          to { transform: rotate(360deg); }
        }

        @keyframes iga-rise {
          from {
            opacity: 0;
            transform: translateY(9px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media(max-width: 800px) {
          .iga-admin-sidebar {
            width: 275px !important;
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
            margin-top: -25px;
            margin-bottom: 25px;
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
            background: rgba(3,12,27,.6);
            border: 0;
            width: 100%;
            height: 100%;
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
        }
      `}</style>
    </main>
  )
}
