
import { useEffect, useState } from 'react'
import { supabase } from './supabase.js'
import AdminOurWork from './AdminOurWork.jsx'

import {
  Save, Settings, Palette, Globe, Type,
  Mail, Share2, Search, Wrench, Layout,
  Building2, Megaphone, RotateCcw, MapPin,
  Phone, Clock, Menu, X, CheckCircle2,
  AlertCircle, MessageCircle, Image as ImageIcon
} from 'lucide-react'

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

  showAbout: true,
  showServices: true,
  showResources: true,
  showContact: true,
  showSocials: true,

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

const GROUPS = [
  {
    id: 'general',
    title: 'General Information',
    description: 'Manage the basic identity and information of your website.',
    icon: Settings,
    fields: [
      ['siteName', 'Website name'],
      ['companyName', 'Official company name'],
      ['websiteUrl', 'Website URL']
    ]
  },
  {
    id: 'branding',
    title: 'Branding and Appearance',
    description: 'Control the visual identity of IGASHIP AFFILIATE.',
    icon: Palette,
    fields: [
      ['logoUrl', 'Logo image URL'],
      ['faviconUrl', 'Favicon image URL'],
      ['primaryColor', 'Primary brand colour'],
      ['secondaryColor', 'Secondary brand colour'],
      ['backgroundColor', 'Website background colour'],
      ['fontFamily', 'Website font family']
    ]
  },
  {
    id: 'homepage',
    title: 'Homepage Management',
    description: 'Edit the main content visitors see on your homepage.',
    icon: Layout,
    fields: [
      ['heroLabel', 'Hero small heading'],
      ['heroTitle', 'Main homepage headline'],
      ['heroDescription', 'Homepage description'],
      ['heroImage', 'Homepage banner image URL'],
      ['heroButtonText', 'Main button text'],
      ['heroButtonLink', 'Main button destination']
    ]
  },
  {
    id: 'about',
    title: 'About Us',
    description: 'Manage the company introduction and About section.',
    icon: Building2,
    fields: [
      ['aboutTitle', 'About heading'],
      ['aboutText', 'About description'],
      ['aboutImage', 'About section image URL']
    ]
  },
  {
    id: 'services',
    title: 'Programme and Services',
    description: 'Manage the programme introduction and service information.',
    icon: Type,
    fields: [
      ['servicesTitle', 'Programme section heading'],
      ['servicesDescription', 'Programme description']
    ]
  },
  {
    id: 'contact',
    title: 'Contact Information',
    description: 'Manage all official company contact details and location.',
    icon: MapPin,
    fields: [
      ['contactPerson', 'Contact person / department'],
      ['contactEmail', 'Primary official email'],
      ['contactEmail2', 'Alternative email address'],
      ['contactPhone', 'Primary phone number'],
      ['contactPhone2', 'Alternative phone number'],
      ['contactWhatsApp', 'WhatsApp number'],
      ['contactAddress', 'Full street / office address'],
      ['contactLocation', 'Area / nearest landmark'],
      ['contactCity', 'City / town'],
      ['contactState', 'State'],
      ['contactCountry', 'Country'],
      ['contactMapUrl', 'Google Maps location link'],
      ['contactOfficeHours', 'Office opening hours'],
      ['contactSupportHours', 'Customer support hours']
    ]
  },
  {
    id: 'socials',
    title: 'Social Media',
    description: 'Add or update official social media links.',
    icon: Share2,
    fields: [
      ['instagram', 'Instagram URL'],
      ['facebook', 'Facebook URL'],
      ['tiktok', 'TikTok URL'],
      ['linkedin', 'LinkedIn URL'],
      ['youtube', 'YouTube URL'],
      ['x', 'X / Twitter URL']
    ]
  },
  {
    id: 'footer',
    title: 'Navigation and Footer',
    description: 'Control website sections and footer information.',
    icon: Globe,
    fields: [
      ['footerDescription', 'Footer description'],
      ['footerCopyright', 'Copyright text'],
      ['footerDeveloper', 'Website developer credit']
    ]
  },
  {
    id: 'seo',
    title: 'SEO and Search Visibility',
    description: 'Manage information used by search engines.',
    icon: Search,
    fields: [
      ['seoTitle', 'SEO page title'],
      ['seoDescription', 'SEO description'],
      ['seoKeywords', 'SEO keywords']
    ]
  },
  {
    id: 'announcement',
    title: 'Website Announcement',
    description: 'Display notices and announcements to visitors.',
    icon: Megaphone,
    fields: [
      ['announcementText', 'Announcement message'],
      ['announcementLink', 'Announcement link']
    ]
  }
]

const inputStyle = {
  width: '100%',
  minWidth: 0,
  boxSizing: 'border-box',
  padding: '13px 12px',
  border: '1px solid #DCE3EC',
  borderRadius: 10,
  background: '#fff',
  color: '#0B203B',
  fontSize: 14,
  outlineColor: '#F36A2B',
  fontFamily: 'inherit'
}

function Field({ name, label, value, update }) {
  const longFields = [
    'heroDescription',
    'aboutText',
    'servicesDescription',
    'footerDescription',
    'seoDescription',
    'announcementText',
    'contactAddress'
  ]

  const isLong = longFields.includes(name)
  const isColor = name.toLowerCase().includes('color')

  let inputType = 'text'

  if (name.toLowerCase().includes('email')) inputType = 'email'

  if (
    name.toLowerCase().includes('phone') ||
    name === 'contactWhatsApp'
  ) inputType = 'tel'

  if (
    name.toLowerCase().includes('url') ||
    name.toLowerCase().includes('link') ||
    name === 'websiteUrl'
  ) inputType = 'url'

  return (
    <label className="iga-setting-field">
      <span>{label}</span>

      {isLong ? (
        <textarea
          rows={4}
          style={{ ...inputStyle, resize: 'vertical' }}
          value={value || ''}
          onChange={e => update(name, e.target.value)}
        />
      ) : isColor ? (
        <div className="iga-color-field">
          <input
            type="color"
            value={
              /^#[0-9A-Fa-f]{6}$/.test(value || '')
                ? value
                : '#0B203B'
            }
            onChange={e => update(name, e.target.value)}
          />
          <input
            style={inputStyle}
            value={value || ''}
            onChange={e => update(name, e.target.value)}
          />
        </div>
      ) : (
        <input
          type={inputType}
          style={inputStyle}
          value={value || ''}
          onChange={e => update(name, e.target.value)}
        />
      )}
    </label>
  )
}

export default function AdminWebsiteSettings() {
  const [settings, setSettings] = useState(DEFAULTS)
  const [maintenance, setMaintenance] = useState(false)
  const [active, setActive] = useState('general')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)

  useEffect(() => {
    let mounted = true

    async function loadSettings() {
      try {
        const { data, error } = await supabase
          .from('site_settings')
          .select('*')
          .eq('id', true)
          .maybeSingle()

        if (error) throw error
        if (!mounted) return

        if (data) {
          setSettings({
            ...DEFAULTS,
            ...(data.site_content || {})
          })

          setMaintenance(Boolean(data.maintenance_enabled))
        }
      } catch (err) {
        if (mounted) {
          setNotice(err.message || 'Unable to load website settings.')
          setError(true)
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadSettings()

    return () => {
      mounted = false
    }
  }, [])

  function update(key, value) {
    setSettings(current => ({
      ...current,
      [key]: value
    }))
  }

  function toggle(key) {
    update(key, !settings[key])
  }

  async function saveSettings() {
    setSaving(true)
    setNotice('')
    setError(false)

    try {
      const { data: auth, error: authError } =
        await supabase.auth.getUser()

      if (authError) throw authError

      if (!auth?.user) {
        throw new Error('Your administrator session has expired. Please sign in again.')
      }

      const { error: saveError } = await supabase
        .from('site_settings')
        .upsert({
          id: true,
          site_content: settings,
          maintenance_enabled: maintenance,
          maintenance_title: settings.maintenanceTitle,
          maintenance_message: settings.maintenanceMessage,
          updated_by: auth.user.id,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'id'
        })

      if (saveError) throw saveError

      setNotice('Website settings saved successfully.')
      setError(false)
    } catch (err) {
      setNotice(err.message || 'Unable to save website settings.')
      setError(true)
    } finally {
      setSaving(false)
    }
  }

  function restoreDefaults() {
    if (!window.confirm(
      'Restore all website settings to their default values? Save to apply these changes.'
    )) return

    setSettings(DEFAULTS)
    setMaintenance(false)
    setNotice('Default values restored locally. Save to apply them.')
    setError(false)
  }

  const activeGroup = GROUPS.find(x => x.id === active)
  const ActiveIcon = activeGroup?.icon

  if (loading) {
    return (
      <div className="iga-settings-loading">
        <span className="iga-settings-spinner" />
        <strong>Loading website settings...</strong>
      </div>
    )
  }

  return (
    <div className="iga-settings-root">
      <style>{`
        .iga-settings-root,
        .iga-settings-root * {
          box-sizing: border-box;
        }

        .iga-settings-root {
          width: 100%;
          max-width: 100%;
          min-width: 0;
          color: #0B203B;
          font-family: Manrope, sans-serif;
          overflow-x: clip;
        }

        .iga-settings-hero {
          background: linear-gradient(125deg, #06152D, #0B203B);
          color: #fff;
          padding: 24px;
          border-radius: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 18px;
          position: relative;
          overflow: hidden;
          margin-bottom: 18px;
        }

        .iga-settings-hero::after {
          content: '';
          position: absolute;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: rgba(243,106,43,.12);
          right: -60px;
          top: -80px;
          pointer-events: none;
        }

        .iga-settings-eyebrow {
          color: #F36A2B;
          font-size: 10px;
          font-weight: 950;
          letter-spacing: 1.8px;
        }

        .iga-settings-hero h2 {
          font-size: clamp(19px, 3vw, 25px);
          margin: 8px 0;
          font-weight: 950;
        }

        .iga-settings-hero p {
          color: #CBD5E1;
          font-size: 12px;
          line-height: 1.7;
          margin: 0;
        }

        .iga-settings-layout {
          display: grid;
          grid-template-columns: 245px minmax(0, 1fr);
          gap: 17px;
          align-items: start;
          width: 100%;
          min-width: 0;
        }

        .iga-settings-card {
          background: #fff;
          border: 1px solid #E6EAF0;
          border-radius: 14px;
          padding: 21px;
          min-width: 0;
          width: 100%;
          box-shadow: 0 5px 18px rgba(6,21,45,.035);
        }

        .iga-settings-nav {
          display: grid;
          gap: 5px;
          margin-top: 14px;
        }

        .iga-settings-nav button {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 0;
          background: transparent;
          color: #526176;
          padding: 12px 11px;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 800;
          text-align: left;
          cursor: pointer;
          min-width: 0;
          transition: background .2s ease, color .2s ease,
            transform .2s ease;
        }

        .iga-settings-nav button:hover {
          background: #F8FAFC;
          transform: translateX(2px);
        }

        .iga-settings-nav button.active {
          background: #FFF0E8;
          color: #E45D24;
        }

        .iga-settings-content {
          display: grid;
          gap: 16px;
          min-width: 0;
        }

        .iga-settings-heading {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 22px;
        }

        .iga-settings-heading h2 {
          margin: 0;
          font-size: 19px;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .iga-settings-heading p {
          color: #64748B;
          font-size: 12px;
          line-height: 1.7;
          margin: 5px 0 0;
        }

        .iga-settings-fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
          min-width: 0;
        }

        .iga-setting-field {
          display: grid;
          gap: 8px;
          min-width: 0;
          font-size: 12px;
          font-weight: 850;
          color: #263B54;
        }

        .iga-setting-field input:focus,
        .iga-setting-field textarea:focus {
          border-color: #F36A2B !important;
          box-shadow: 0 0 0 3px rgba(243,106,43,.1);
          outline: none;
        }

        .iga-color-field {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
        }

        .iga-color-field input[type="color"] {
          width: 46px;
          height: 45px;
          flex-shrink: 0;
          padding: 3px;
          border: 1px solid #DCE3EC;
          border-radius: 9px;
          background: #fff;
        }

        .iga-settings-save {
          border: 0;
          background: #F36A2B;
          color: #fff;
          border-radius: 10px;
          padding: 13px 17px;
          font-weight: 900;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 12px;
          transition: transform .2s ease, box-shadow .2s ease;
          position: relative;
          z-index: 1;
        }

        .iga-settings-save:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(243,106,43,.25);
        }

        .iga-settings-save:disabled {
          opacity: .6;
          cursor: not-allowed;
          transform: none;
        }

        .iga-settings-secondary {
          border: 1px solid #DCE3EC;
          background: #fff;
          color: #475569;
          border-radius: 9px;
          padding: 12px 14px;
          font-size: 12px;
          font-weight: 850;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
        }

        .iga-settings-notice {
          padding: 13px 15px;
          border-radius: 10px;
          display: flex;
          align-items: flex-start;
          gap: 9px;
          font-size: 12px;
          font-weight: 800;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .iga-settings-notice.success {
          color: #166534;
          background: #DCFCE7;
          border: 1px solid #BBF7D0;
        }

        .iga-settings-notice.error {
          color: #991B1B;
          background: #FEE2E2;
          border: 1px solid #FECACA;
        }

        .iga-settings-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }

        .iga-settings-status {
          background: #F8FAFC;
          border: 1px solid #E6EAF0;
          border-radius: 11px;
          padding: 15px;
          margin-bottom: 18px;
        }

        .iga-settings-loading {
          min-height: 230px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 13px;
          color: #0B203B;
        }

        .iga-settings-spinner {
          width: 30px;
          height: 30px;
          border: 3px solid #E2E8F0;
          border-top-color: #F36A2B;
          border-radius: 50%;
          animation: iga-settings-spin .8s linear infinite;
        }

        @keyframes iga-settings-spin {
          to { transform: rotate(360deg); }
        }

        @media(max-width: 900px) {
          .iga-settings-layout {
            grid-template-columns: 1fr;
          }

          .iga-settings-nav {
            display: flex;
            overflow-x: auto;
            overflow-y: hidden;
            padding: 3px 2px 10px;
            margin-right: -4px;
            scrollbar-width: thin;
            -webkit-overflow-scrolling: touch;
          }

          .iga-settings-nav button {
            flex: 0 0 auto;
            white-space: nowrap;
            background: #F8FAFC;
            border: 1px solid #E6EAF0;
            padding: 11px 13px;
          }

          .iga-settings-nav button:hover {
            transform: none;
          }

          .iga-settings-nav button.active {
            background: #FFF0E8;
            border-color: #F9C5A9;
          }
        }

        @media(max-width: 600px) {
          .iga-settings-root {
            width: 100%;
            max-width: 100%;
          }

          .iga-settings-hero {
            padding: 18px 15px;
            border-radius: 12px;
            align-items: stretch;
          }

          .iga-settings-hero h2 {
            font-size: 20px;
          }

          .iga-settings-hero > button {
            width: 100%;
          }

          .iga-settings-layout {
            gap: 12px;
          }

          .iga-settings-card {
            padding: 15px 13px;
            border-radius: 12px;
          }

          .iga-settings-fields {
            grid-template-columns: minmax(0, 1fr);
            gap: 15px;
          }

          .iga-settings-heading {
            gap: 9px;
            margin-bottom: 17px;
          }

          .iga-settings-heading h2 {
            font-size: 17px;
          }

          .iga-settings-heading p {
            font-size: 11px;
          }

          .iga-setting-field {
            font-size: 12px;
          }

          .iga-setting-field input,
          .iga-setting-field textarea {
            font-size: 16px !important;
          }

          .iga-settings-actions {
            display: grid;
            grid-template-columns: 1fr;
          }

          .iga-settings-actions button {
            width: 100%;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .iga-settings-root *,
          .iga-settings-root *::before,
          .iga-settings-root *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <header className="iga-settings-hero">
        <div style={{ minWidth: 0, flex: 1 }}>
          <div className="iga-settings-eyebrow">
            IGASHIP AFFILIATE
          </div>

          <h2>Website Control Centre</h2>

          <p>
            Manage your website, branding, contact information
            and public content from one place.
          </p>
        </div>

        <button
          className="iga-settings-save"
          onClick={saveSettings}
          disabled={saving}
        >
          <Save size={16} />
          {saving ? 'Saving...' : 'Save all settings'}
        </button>
      </header>

      <div className="iga-settings-layout">
        <aside className="iga-settings-card">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8
          }}>
            <strong style={{ fontSize: 13 }}>
              Website settings
            </strong>

            <button
              type="button"
              className="iga-settings-secondary"
              style={{ padding: 8 }}
              onClick={() => setMobileNav(!mobileNav)}
              aria-label="Toggle settings navigation"
            >
              {mobileNav ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

          <nav className="iga-settings-nav">
            {GROUPS.map(group => {
              const Icon = group.icon

              return (
                <button
                  key={group.id}
                  type="button"
                  className={active === group.id ? 'active' : ''}
                  onClick={() => {
                    setActive(group.id)
                    setMobileNav(false)
                    setNotice('')
                  }}
                >
                  <Icon size={16} />
                  {group.title}
                </button>
              )
            })}

            <button
              type="button"
              className={active === 'our-work' ? 'active' : ''}
              onClick={() => {
                setActive('our-work')
                setMobileNav(false)
                setNotice('')
              }}
            >
              <ImageIcon size={16} />
              Our Work
            </button>

            <button
              type="button"
              className={active === 'maintenance' ? 'active' : ''}
              onClick={() => {
                setActive('maintenance')
                setMobileNav(false)
                setNotice('')
              }}
            >
              <Wrench size={16} />
              Maintenance mode
            </button>
          </nav>
        </aside>

        <main className="iga-settings-content">

          {active === 'our-work' ? (
            <AdminOurWork />

          ) : active === 'maintenance' ? (

            <section className="iga-settings-card">
              <div className="iga-settings-heading">
                <Wrench size={23} color="#F36A2B" />

                <div>
                  <h2>Maintenance Mode</h2>
                  <p>
                    Prepare your maintenance page and control
                    the maintenance setting.
                  </p>
                </div>
              </div>

              <div className="iga-settings-status">
                <strong style={{
                  color: maintenance ? '#C2410C' : '#166534'
                }}>
                  {maintenance
                    ? 'Maintenance setting: ON'
                    : 'Maintenance setting: OFF'}
                </strong>

                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginTop: 12,
                  fontSize: 13,
                  fontWeight: 800
                }}>
                  <input
                    type="checkbox"
                    checked={maintenance}
                    onChange={e => setMaintenance(e.target.checked)}
                  />
                  Enable maintenance mode
                </label>
              </div>

              <div className="iga-settings-fields">
                <Field
                  name="maintenanceTitle"
                  label="Maintenance page heading"
                  value={settings.maintenanceTitle}
                  update={update}
                />

                <Field
                  name="maintenanceMessage"
                  label="Maintenance message"
                  value={settings.maintenanceMessage}
                  update={update}
                />

                <Field
                  name="maintenanceContact"
                  label="Maintenance contact information"
                  value={settings.maintenanceContact}
                  update={update}
                />
              </div>

              <p style={{
                color: '#B45309',
                fontSize: 11,
                lineHeight: 1.7,
                marginTop: 18
              }}>
                The public website must have its maintenance
                gate connected before visitors are redirected
                to the maintenance page. Administrator access
                should remain available.
              </p>
            </section>

          ) : (

            <section className="iga-settings-card">
              <div className="iga-settings-heading">
                {ActiveIcon && (
                  <ActiveIcon
                    color="#F36A2B"
                    size={23}
                    style={{ flexShrink: 0 }}
                  />
                )}

                <div>
                  <h2>{activeGroup?.title}</h2>
                  <p>{activeGroup?.description}</p>
                </div>
              </div>

              {active === 'contact' && (
                <div style={{
                  padding: 13,
                  borderRadius: 10,
                  background: '#FFF7ED',
                  color: '#9A3412',
                  fontSize: 11,
                  lineHeight: 1.7,
                  marginBottom: 18
                }}>
                  <strong>Company contact details</strong>
                  <br />
                  Enter the official details you want visitors
                  to see on the website. Leave any optional
                  field empty if it does not apply.
                </div>
              )}

              <div className="iga-settings-fields">
                {activeGroup?.fields.map(([key, label]) => (
                  <Field
                    key={key}
                    name={key}
                    label={label}
                    value={settings[key]}
                    update={update}
                  />
                ))}
              </div>

              {active === 'contact' && (
                <div style={{
                  marginTop: 22,
                  padding: 14,
                  background: '#F8FAFC',
                  border: '1px solid #E6EAF0',
                  borderRadius: 11
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 12,
                    fontWeight: 900,
                    marginBottom: 13
                  }}>
                    <Phone size={17} color="#F36A2B" />
                    Contact information preview
                  </div>

                  {[
                    [Mail, settings.contactEmail],
                    [Phone, settings.contactPhone],
                    [MessageCircle, settings.contactWhatsApp],
                    [MapPin, settings.contactAddress],
                    [Clock, settings.contactOfficeHours]
                  ].filter(([, value]) => value).map(([Icon, value], i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        gap: 9,
                        alignItems: 'flex-start',
                        padding: '8px 0',
                        fontSize: 11,
                        overflowWrap: 'anywhere'
                      }}
                    >
                      <Icon size={15} color="#F36A2B" />
                      <span>{value}</span>
                    </div>
                  ))}

                  {!settings.contactEmail &&
                    !settings.contactPhone &&
                    !settings.contactWhatsApp &&
                    !settings.contactAddress &&
                    !settings.contactOfficeHours && (
                      <p style={{
                        color: '#64748B',
                        fontSize: 11,
                        margin: 0
                      }}>
                        Your contact details will appear here as you enter them.
                      </p>
                    )}
                </div>
              )}

              {active === 'footer' && (
                <div style={{ marginTop: 22 }}>
                  <strong style={{ fontSize: 13 }}>
                    Website section visibility
                  </strong>

                  {[
                    ['showAbout', 'Show About section'],
                    ['showServices', 'Show programme section'],
                    ['showResources', 'Show resources section'],
                    ['showContact', 'Show contact section'],
                    ['showSocials', 'Show social media links']
                  ].map(([key, label]) => (
                    <label
                      key={key}
                      style={{
                        display: 'flex',
                        gap: 10,
                        alignItems: 'center',
                        marginTop: 14,
                        fontSize: 12,
                        fontWeight: 750
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(settings[key])}
                        onChange={() => toggle(key)}
                      />
                      {label}
                    </label>
                  ))}
                </div>
              )}

              {active === 'announcement' && (
                <label style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                  marginTop: 18,
                  fontSize: 12,
                  fontWeight: 850
                }}>
                  <input
                    type="checkbox"
                    checked={Boolean(settings.announcementEnabled)}
                    onChange={() => toggle('announcementEnabled')}
                  />
                  Enable announcement banner
                </label>
              )}
            </section>
          )}

          {notice && (
            <div className={`iga-settings-notice ${error ? 'error' : 'success'}`}>
              {error
                ? <AlertCircle size={18} />
                : <CheckCircle2 size={18} />}
              <span>{notice}</span>
            </div>
          )}

          <div className="iga-settings-actions">
            <button
              type="button"
              className="iga-settings-secondary"
              onClick={restoreDefaults}
            >
              <RotateCcw size={15} />
              Restore defaults
            </button>

            <button
              type="button"
              className="iga-settings-save"
              onClick={saveSettings}
              disabled={saving}
            >
              <Save size={15} />
              {saving ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}
