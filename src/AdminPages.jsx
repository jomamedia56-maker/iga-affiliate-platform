import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from './supabase.js'
import {
  LayoutDashboard, Users, MousePointerClick, CircleDollarSign,
  Wallet, RefreshCw, LogOut, ShieldCheck, Search,
  AlertCircle, Menu
} from 'lucide-react'

const LOGO = 'https://ik.imagekit.io/74xswq0gzg/IMG-20261213-WA0050.jpg'

const tabs = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'affiliates', label: 'Affiliates', icon: Users },
  { id: 'referrals', label: 'Referrals', icon: MousePointerClick },
  { id: 'commissions', label: 'Commissions', icon: CircleDollarSign },
  { id: 'payouts', label: 'Payouts', icon: Wallet }
]

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f3f5f9',
    color: '#0B203B',
    display: 'flex',
    fontFamily: 'Manrope, sans-serif'
  },
  sidebar: {
    width: 255,
    background: '#06152D',
    color: '#fff',
    padding: 22,
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0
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
    width: 42,
    height: 42,
    objectFit: 'contain',
    borderRadius: 7
  },
  nav: { display: 'grid', gap: 8 },
  navButton: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '13px 12px',
    border: 0,
    borderRadius: 9,
    background: 'transparent',
    color: '#cbd5e1',
    cursor: 'pointer',
    textAlign: 'left',
    fontSize: 13,
    fontWeight: 700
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
    marginBottom: 30,
    flexWrap: 'wrap'
  },
  card: {
    background: '#fff',
    padding: 21,
    borderRadius: 14,
    border: '1px solid #e6eaf0',
    boxShadow: '0 5px 20px rgba(6,21,45,.035)'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))',
    gap: 15,
    marginBottom: 22
  },
  button: {
    border: 0,
    borderRadius: 8,
    padding: '10px 13px',
    background: '#F36A2B',
    color: '#fff',
    fontWeight: 800,
    cursor: 'pointer',
    fontSize: 12
  },
  input: {
    width: '100%',
    padding: 12,
    border: '1px solid #dce2eb',
    borderRadius: 8,
    outline: 'none',
    fontSize: 13,
    boxSizing: 'border-box'
  },
  tableWrap: { overflowX: 'auto', width: '100%' },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: 650,
    fontSize: 12
  },
  th: {
    textAlign: 'left',
    padding: 13,
    color: '#64748b',
    background: '#f8fafc',
    borderBottom: '1px solid #e8edf3',
    whiteSpace: 'nowrap'
  },
  td: {
    padding: 13,
    borderBottom: '1px solid #edf0f4',
    verticalAlign: 'middle'
  }
}

function Status({ value }) {
  const colors = {
    active: ['#dcfce7', '#166534'],
    approved: ['#dbeafe', '#1d4ed8'],
    converted: ['#dcfce7', '#166534'],
    paid: ['#dcfce7', '#166534'],
    pending: ['#fff7ed', '#c2410c'],
    rejected: ['#fee2e2', '#b91c1c'],
    suspended: ['#fee2e2', '#b91c1c'],
    click: ['#e0e7ff', '#3730a3']
  }

  const pair = colors[value] || ['#e2e8f0', '#475569']

  return (
    <span style={{
      background: pair[0],
      color: pair[1],
      padding: '5px 9px',
      borderRadius: 30,
      fontSize: 10,
      fontWeight: 800,
      textTransform: 'capitalize',
      whiteSpace: 'nowrap'
    }}>
      {value || 'Unknown'}
    </span>
  )
}

function MetricCard({ label, value, icon: Icon }) {
  return (
    <div style={styles.card}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        color: '#64748b',
        fontSize: 12,
        fontWeight: 700
      }}>
        {label}
        <Icon size={19} color="#F36A2B" />
      </div>

      <div style={{
        fontSize: 27,
        fontWeight: 900,
        marginTop: 15
      }}>
        {value}
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  const [user, setUser] = useState(null)
  const [adminName, setAdminName] = useState('Administrator')
  const [authorized, setAuthorized] = useState(false)
  const [checking, setChecking] = useState(true)
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState('overview')
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)

  const [data, setData] = useState({
    affiliates: [],
    referrals: [],
    commissions: [],
    payouts: []
  })

  const notify = message => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 4000)
  }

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
      notify(error.message || 'Unable to load management records.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let mounted = true

    async function verifyAdmin() {
      try {
        const { data: auth, error } = await supabase.auth.getUser()

        if (error || !auth?.user) {
          window.location.href = '/admin-login'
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
          setChecking(false)
          setAuthorized(false)
          return
        }

        setUser(auth.user)
        setAdminName(profile.full_name || auth.user.email)
        setAuthorized(true)
      } catch (error) {
        notify(error.message || 'Unable to verify administrator access.')
      } finally {
        if (mounted) setChecking(false)
      }
    }

    verifyAdmin()

    return () => { mounted = false }
  }, [])

  useEffect(() => {
    if (authorized) loadData()
  }, [authorized, loadData])

  async function updateRecord(table, id, updates, successMessage) {
    const { error } = await supabase
      .from(table)
      .update(updates)
      .eq('id', id)

    if (error) {
      notify(error.message)
      return
    }

    notify(successMessage)
    loadData()
  }

  async function changeAffiliateStatus(affiliate, status) {
    await updateRecord(
      'affiliates',
      affiliate.id,
      { status },
      `Affiliate ${status}.`
    )
  }

  async function changeReferralStatus(referral, status) {
    await updateRecord(
      'referrals',
      referral.id,
      { referral_status: status },
      `Referral marked ${status}.`
    )
  }

  async function changeCommissionStatus(commission, status) {
    await updateRecord(
      'commissions',
      commission.id,
      { status },
      `Commission marked ${status}.`
    )
  }

  async function changePayoutStatus(payout, status) {
    const note = window.prompt('Add an optional administrative note:', '')
    if (note === null) return

    const updates = {
      status,
      admin_note: note.trim(),
      reviewed_at: new Date().toISOString()
    }

    await updateRecord(
      'payout_requests',
      payout.id,
      updates,
      `Payout request marked ${status}.`
    )
  }

  async function logout() {
    await supabase.auth.signOut()
    window.location.href = '/admin-login'
  }

  const money = amount => Number(amount || 0).toLocaleString()

  const filtered = (items, fields) => items.filter(item =>
    fields.some(field =>
      String(item[field] || '').toLowerCase().includes(search.toLowerCase())
    )
  )

  if (checking) {
    return (
      <div style={{ padding: 40, fontFamily: 'Manrope' }}>
        Verifying administrator access...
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
        fontFamily: 'Manrope'
      }}>
        <ShieldCheck
          size={48}
          color="#F36A2B"
          style={{ margin: 'auto' }}
        />
        <h2>Administrator access required</h2>
        <p>Your account does not have permission to access this area.</p>
        <Link to="/admin-login">
          Return to administrator login
        </Link>
      </div>
    )
  }

  const totalPending = data.commissions
    .filter(item => item.status === 'pending')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0)

  const totalPaid = data.commissions
    .filter(item => item.status === 'paid')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0)

  function renderTable(items, columns, emptyText) {
    if (!items.length) {
      return (
        <div style={{
          padding: 35,
          textAlign: 'center',
          color: '#64748b'
        }}>
          {emptyText}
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

  function actions(buttons) {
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
            onClick={button.onClick}
            style={{
              ...styles.button,
              background: button.color || '#0B203B',
              padding: '7px 9px'
            }}
          >
            {button.label}
          </button>
        ))}
      </div>
    )
  }

  function renderContent() {
    if (tab === 'overview') {
      return (
        <>
          <div style={styles.grid}>
            <MetricCard
              label="Total affiliates"
              value={data.affiliates.length}
              icon={Users}
            />

            <MetricCard
              label="Total referrals"
              value={data.referrals.length}
              icon={MousePointerClick}
            />

            <MetricCard
              label="Pending commissions"
              value={money(totalPending)}
              icon={CircleDollarSign}
            />

            <MetricCard
              label="Paid commissions"
              value={money(totalPaid)}
              icon={Wallet}
            />
          </div>

          <div style={styles.grid}>
            <div style={styles.card}>
              <h3>Affiliate status</h3>
              <p>
                Active: <strong>{data.affiliates.filter(x => x.status === 'active').length}</strong>
              </p>
              <p>
                Pending: <strong>{data.affiliates.filter(x => x.status === 'pending').length}</strong>
              </p>
              <p>
                Suspended: <strong>{data.affiliates.filter(x => x.status === 'suspended').length}</strong>
              </p>
            </div>

            <div style={styles.card}>
              <h3>Pending payout requests</h3>
              <strong style={{ fontSize: 28 }}>
                {data.payouts.filter(x => x.status === 'pending').length}
              </strong>
              <p style={{ color: '#64748b', fontSize: 12 }}>
                Awaiting administrative review
              </p>
            </div>

            <div style={styles.card}>
              <h3>Pending commission reviews</h3>
              <strong style={{ fontSize: 28 }}>
                {data.commissions.filter(x => x.status === 'pending').length}
              </strong>
              <p style={{ color: '#64748b', fontSize: 12 }}>
                Awaiting commission approval
              </p>
            </div>
          </div>

          <div style={styles.card}>
            <h3>Administrator workspace</h3>
            <p style={{
              color: '#64748b',
              fontSize: 13,
              lineHeight: 1.8
            }}>
              Manage affiliate accounts, review referrals, approve commission
              records and process payout requests from one place.
            </p>
          </div>
        </>
      )
    }

    if (tab === 'affiliates') {
      const rows = filtered(
        data.affiliates,
        ['affiliate_code', 'status', 'user_id']
      )

      return (
        <div style={styles.card}>
          <h3>Affiliate Management</h3>

          {renderTable(rows, [
            { label: 'Affiliate ID', key: 'affiliate_code' },
            {
              label: 'User ID',
              render: x => (
                <span title={x.user_id}>
                  {x.user_id?.slice(0, 12) || '—'}...
                </span>
              )
            },
            {
              label: 'Commission rate',
              render: x => `${x.commission_rate ?? 0}%`
            },
            {
              label: 'Status',
              render: x => <Status value={x.status} />
            },
            {
              label: 'Actions',
              render: x => actions([
                ...(x.status !== 'active' ? [{
                  label: 'Activate',
                  color: '#15803d',
                  onClick: () => changeAffiliateStatus(x, 'active')
                }] : []),
                ...(x.status !== 'suspended' ? [{
                  label: 'Suspend',
                  color: '#b91c1c',
                  onClick: () => changeAffiliateStatus(x, 'suspended')
                }] : []),
                ...(x.status !== 'pending' ? [{
                  label: 'Pending',
                  color: '#c2410c',
                  onClick: () => changeAffiliateStatus(x, 'pending')
                }] : [])
              ])
            }
          ], 'No affiliate accounts found.')}
        </div>
      )
    }

    if (tab === 'referrals') {
      const rows = filtered(
        data.referrals,
        ['referred_company', 'referral_status', 'affiliate_id']
      )

      return (
        <div style={styles.card}>
          <h3>Referral Management</h3>

          {renderTable(rows, [
            { label: 'Company', key: 'referred_company' },
            {
              label: 'Affiliate ID',
              render: x => x.affiliate_id?.slice(0, 12) || '—'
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
                {
                  label: 'Convert',
                  color: '#15803d',
                  onClick: () => changeReferralStatus(x, 'converted')
                },
                {
                  label: 'Reject',
                  color: '#b91c1c',
                  onClick: () => changeReferralStatus(x, 'rejected')
                }
              ])
            }
          ], 'No referral records found.')}
        </div>
      )
    }

    if (tab === 'commissions') {
      const rows = filtered(
        data.commissions,
        ['status', 'affiliate_id', 'referral_id']
      )

      return (
        <div style={styles.card}>
          <h3>Commission Management</h3>

          {renderTable(rows, [
            {
              label: 'Affiliate ID',
              render: x => x.affiliate_id?.slice(0, 12) || '—'
            },
            {
              label: 'Referral ID',
              render: x => x.referral_id?.slice(0, 12) || '—'
            },
            {
              label: 'Amount',
              render: x => `${x.currency || ''} ${money(x.amount)}`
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
                    color: '#15803d',
                    onClick: () => changeCommissionStatus(x, 'approved')
                  },
                  {
                    label: 'Reject',
                    color: '#b91c1c',
                    onClick: () => changeCommissionStatus(x, 'rejected')
                  }
                ] : []),
                ...(x.status === 'approved' ? [
                  {
                    label: 'Mark paid',
                    color: '#0B203B',
                    onClick: () => changeCommissionStatus(x, 'paid')
                  }
                ] : [])
              ])
            }
          ], 'No commission records found.')}
        </div>
      )
    }

    if (tab === 'payouts') {
      const rows = filtered(
        data.payouts,
        ['status', 'affiliate_id', 'admin_note']
      )

      return (
        <div style={styles.card}>
          <h3>Payout Requests</h3>

          {renderTable(rows, [
            {
              label: 'Affiliate ID',
              render: x => x.affiliate_id?.slice(0, 12) || '—'
            },
            {
              label: 'Amount',
              render: x => `${x.currency || ''} ${money(x.amount)}`
            },
            {
              label: 'Payout details',
              render: x => (
                <span style={{ whiteSpace: 'pre-wrap' }}>
                  {JSON.stringify(x.payout_details || {})}
                </span>
              )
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
                    color: '#15803d',
                    onClick: () => changePayoutStatus(x, 'approved')
                  },
                  {
                    label: 'Reject',
                    color: '#b91c1c',
                    onClick: () => changePayoutStatus(x, 'rejected')
                  }
                ] : []),
                ...(x.status === 'approved' ? [
                  {
                    label: 'Mark paid',
                    color: '#0B203B',
                    onClick: () => changePayoutStatus(x, 'paid')
                  }
                ] : [])
              ])
            }
          ], 'No payout requests found.')}
        </div>
      )
    }
  }

  return (
    <main style={styles.page}>
      <aside
        style={{
          ...styles.sidebar,
          position: 'fixed',
          inset: '0 auto 0 0',
          zIndex: 30,
          transform: mobileMenu ? 'translateX(0)' : undefined
        }}
        className="iga-admin-sidebar"
      >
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
              color: '#D9A16F',
              fontSize: 9
            }}>
              ADMINISTRATION
            </small>
          </span>
        </Link>

        <div style={{
          color: '#94a3b8',
          fontSize: 10,
          fontWeight: 800,
          marginBottom: 12
        }}>
          MANAGEMENT
        </div>

        <nav style={styles.nav}>
          {tabs.map(item => {
            const Icon = item.icon
            const active = tab === item.id

            return (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id)
                  setMobileMenu(false)
                  setSearch('')
                }}
                style={{
                  ...styles.navButton,
                  background: active ? '#F36A2B' : 'transparent',
                  color: active ? '#fff' : '#cbd5e1'
                }}
              >
                <Icon size={18} />
                {item.label}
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
              fontWeight: 800
            }}>
              {adminName}
            </div>

            <small style={{ color: '#94a3b8' }}>
              Authorised administrator
            </small>
          </div>

          <button
            onClick={logout}
            style={{
              ...styles.navButton,
              marginTop: 15,
              width: '100%'
            }}
          >
            <LogOut size={18} /> Sign Out
          </button>

          <small style={{
            color: '#94a3b8',
            display: 'block',
            marginTop: 18,
            fontSize: 10
          }}>
            Developed By Joma’s Media
          </small>
        </div>
      </aside>

      <section style={{
        ...styles.main,
        marginLeft: 255
      }}>
        <header style={styles.top}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12
          }}>
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="iga-admin-menu"
              style={{
                border: 0,
                background: '#fff',
                padding: 9,
                borderRadius: 8
              }}
            >
              <Menu size={20} />
            </button>

            <div>
              <div style={{
                color: '#F36A2B',
                fontSize: 10,
                fontWeight: 900,
                letterSpacing: 1
              }}>
                IGASHIP AFFILIATE
              </div>

              <h1 style={{
                fontSize: 23,
                margin: '5px 0 0'
              }}>
                {tabs.find(x => x.id === tab)?.label}
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={loadData}
              disabled={loading}
              style={{
                ...styles.button,
                background: '#0B203B',
                display: 'flex',
                alignItems: 'center',
                gap: 7
              }}
            >
              <RefreshCw size={15} /> Refresh
            </button>
          </div>
        </header>

        {notice && (
          <div style={{
            ...styles.card,
            marginBottom: 18,
            color: '#0B203B',
            display: 'flex',
            gap: 10
          }}>
            <AlertCircle size={18} color="#F36A2B" />
            {notice}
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
            <Search size={18} color="#64748b" />

            <input
              style={{
                ...styles.input,
                border: 0,
                padding: 5
              }}
              placeholder="Search records..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        )}

        {loading && (
          <div style={{
            color: '#64748b',
            marginBottom: 15,
            fontSize: 12
          }}>
            Updating records...
          </div>
        )}

        {renderContent()}

        <footer style={{
          padding: '30px 0',
          color: '#64748b',
          fontSize: 11
        }}>
          © {new Date().getFullYear()} IGA Shipbuilding and Repair Yard Limited.
          <span style={{ float: 'right' }}>
            Developed By Joma’s Media
          </span>
        </footer>
      </section>

      <style>{`
        @media(max-width:800px) {
          .iga-admin-sidebar {
            width:255px !important;
            transform:translateX(-105%) !important;
            transition:transform .3s ease;
          }

          .iga-admin-sidebar[style*="translateX(0)"] {
            transform:translateX(0) !important;
          }

          .iga-admin-menu {
            display:block !important;
          }

          .iga-admin-sidebar + section {
            margin-left:0 !important;
            padding:20px 14px !important;
          }
        }

        @media(min-width:801px) {
          .iga-admin-menu {
            display:none !important;
          }
        }
      `}</style>
    </main>
  )
              }
