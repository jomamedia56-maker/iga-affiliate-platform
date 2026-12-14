
import { useEffect, useState } from 'react'
import { supabase } from './supabase.js'
import {
  Save, Settings, Palette, Image, Globe, Type,
  Mail, Share2, Search, Wrench, Layout,
  Building2, Megaphone, RotateCcw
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
  contactPhone: '',
  contactAddress: '',
  contactLocation: '',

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
    title: 'General website information',
    description: 'Manage the basic identity and information of the website.',
    icon: Settings,
    fields: [
      ['siteName', 'Website name'],
      ['companyName', 'Official company name'],
      ['websiteUrl', 'Website URL'],
      ['contactEmail', 'Official email address'],
      ['contactPhone', 'Official phone number']
    ]
  },
  {
    id: 'branding',
    title: 'Brand identity and appearance',
    description: 'Control the visual identity of IGASHIP AFFILIATE.',
    icon: Palette,
    fields: [
      ['logoUrl', 'Logo image URL'],
      ['faviconUrl', 'Favicon image URL'],
      ['primaryColor', 'Primary colour'],
      ['secondaryColor', 'Secondary colour'],
      ['backgroundColor', 'Website background colour'],
      ['fontFamily', 'Website font family']
    ]
  },
  {
    id: 'homepage',
    title: 'Homepage management',
    description: 'Edit the main content visitors see when they open the website.',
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
    title: 'Programme and services',
    description: 'Manage the programme introduction and service information.',
    icon: Type,
    fields: [
      ['servicesTitle', 'Programme section heading'],
      ['servicesDescription', 'Programme description']
    ]
  },
  {
    id: 'contact',
    title: 'Contact information',
    description: 'Update the contact details displayed on the website.',
    icon: Mail,
    fields: [
      ['contactEmail', 'Contact email'],
      ['contactPhone', 'Contact phone'],
      ['contactAddress', 'Contact address'],
      ['contactLocation', 'Company location']
    ]
  },
  {
    id: 'socials',
    title: 'Social media',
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
    title: 'Header, navigation and footer',
    description: 'Control visibility of selected website sections and footer text.',
    icon: Globe,
    fields: [
      ['footerDescription', 'Footer description'],
      ['footerCopyright', 'Copyright text'],
      ['footerDeveloper', 'Website developer credit']
    ]
  },
  {
    id: 'seo',
    title: 'SEO and search visibility',
    description: 'Manage the information used by search engines.',
    icon: Search,
    fields: [
      ['seoTitle', 'SEO page title'],
      ['seoDescription', 'SEO description'],
      ['seoKeywords', 'SEO keywords']
    ]
  },
  {
    id: 'announcement',
    title: 'Website announcement',
    description: 'Display a notice or announcement to website visitors.',
    icon: Megaphone,
    fields: [
      ['announcementText', 'Announcement message'],
      ['announcementLink', 'Announcement link']
    ]
  }
]

const inputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '12px 13px',
  border: '1px solid #dce3ec',
  borderRadius: 9,
  background: '#fff',
  color: '#0B203B',
  fontSize: 13,
  outlineColor: '#F36A2B'
}

function Field({ name, label, value, update }) {
  const isLong = [
    'heroDescription',
    'aboutText',
    'servicesDescription',
    'footerDescription',
    'seoDescription',
    'announcementText'
  ].includes(name)

  const isColor = name.toLowerCase().includes('color')

  return (
    <label style={{ display: 'grid', gap: 7, fontSize: 12, fontWeight: 800 }}>
      {label}

      {isLong ? (
        <textarea
          rows={4}
          style={{ ...inputStyle, resize: 'vertical' }}
          value={value || ''}
          onChange={e => update(name, e.target.value)}
        />
      ) : isColor ? (
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            type="color"
            value={/^#[0-9A-Fa-f]{6}$/.test(value || '') ? value : '#0B203B'}
            onChange={e => update(name, e.target.value)}
            style={{ width: 48, height: 43, border: 0, background: 'none' }}
          />
          <input
            style={inputStyle}
            value={value || ''}
            onChange={e => update(name, e.target.value)}
          />
        </div>
      ) : (
        <input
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

  useEffect(() => {
    let mounted = true

    async function loadSettings() {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', true)
        .maybeSingle()

      if (!mounted) return

      if (error) {
        setNotice(error.message)
        setError(true)
      } else if (data) {
        setSettings({
          ...DEFAULTS,
          ...(data.site_content || {})
        })
        setMaintenance(Boolean(data.maintenance_enabled))
      }

      setLoading(false)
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

    const { data: auth } = await supabase.auth.getUser()

    const { error: saveError } = await supabase
      .from('site_settings')
      .upsert({
        id: true,
        site_content: settings,
        maintenance_enabled: maintenance,
        maintenance_title: settings.maintenanceTitle,
        maintenance_message: settings.maintenanceMessage,
        updated_by: auth?.user?.id || null,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'id'
      })

    setSaving(false)

    if (saveError) {
      setNotice(saveError.message)
      setError(true)
    } else {
      setNotice('All website settings have been saved successfully.')
    }
  }

  if (loading) {
    return (
      <div style={{ padding: 30, color: '#64748b' }}>
        Loading website control centre...
      </div>
    )
  }

  const activeGroup = GROUPS.find(x => x.id === active)

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <style>{`
        .iga-settings-layout {
          display: grid;
          grid-template-columns: 230px minmax(0, 1fr);
          gap: 18px;
          align-items: start;
        }
        .iga-settings-nav {
          display: grid;
          gap: 5px;
          position: sticky;
          top: 15px;
        }
        .iga-settings-nav button {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 0;
          background: transparent;
          color: #526176;
          padding: 12px;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 800;
          text-align: left;
          cursor: pointer;
        }
        .iga-settings-nav button.active {
          background: #fff0e8;
          color: #e45d24;
        }
        .iga-settings-card {
          background: white;
          border: 1px solid #e6eaf0;
          border-radius: 15px;
          padding: 20px;
        }
        .iga-settings-fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }
        @media(max-width: 760px) {
          .iga-settings-layout {
            grid-template-columns: 1fr;
          }
          .iga-settings-nav {
            position: static;
            display: flex;
            overflow-x: auto;
            padding-bottom: 5px;
          }
          .iga-settings-nav button {
            white-space: nowrap;
          }
          .iga-settings-fields {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div style={{
        background: '#06152D',
        color: '#fff',
        padding: 22,
        borderRadius: 16,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 15
      }}>
        <div>
          <div style={{ color: '#F36A2B', fontSize: 10, fontWeight: 900, letterSpacing: 1 }}>
            IGASHIP AFFILIATE
          </div>
          <h2 style={{ margin: '7px 0', fontSize: 22 }}>
            Website Control Centre
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: 12, margin: 0 }}>
            Manage your website settings from one place.
          </p>
        </div>

        <button
          onClick={saveSettings}
          disabled={saving}
          style={{
            border: 0,
            background: '#F36A2B',
            color: '#fff',
            borderRadius: 9,
            padding: '13px 17px',
            fontWeight: 900,
            cursor: 'pointer'
          }}
        >
          <Save size={15} style={{ verticalAlign: 'middle', marginRight: 7 }} />
          {saving ? 'Saving...' : 'Save all settings'}
        </button>
      </div>

      <div className="iga-settings-layout">
        <aside className="iga-settings-card">
          <strong style={{ fontSize: 13 }}>Website settings</strong>

          <nav className="iga-settings-nav" style={{ marginTop: 13 }}>
            {GROUPS.map(group => {
              const Icon = group.icon

              return (
                <button
                  key={group.id}
                  className={active === group.id ? 'active' : ''}
                  onClick={() => setActive(group.id)}
                >
                  <Icon size={16} />
                  {group.title}
                </button>
              )
            })}

            <button
              className={active === 'maintenance' ? 'active' : ''}
              onClick={() => setActive('maintenance')}
            >
              <Wrench size={16} />
              Maintenance mode
            </button>
          </nav>
        </aside>

        <main style={{ display: 'grid', gap: 16, minWidth: 0 }}>
          {active === 'maintenance' ? (
            <section className="iga-settings-card">
              <h2 style={{ marginTop: 0 }}>Maintenance mode</h2>
              <p style={{ color: '#64748b', fontSize: 12, lineHeight: 1.7 }}>
                Prepare the maintenance screen and control the maintenance setting.
              </p>

              <div style={{
                padding: 16,
                borderRadius: 11,
                background: maintenance ? '#fff7ed' : '#f0fdf4',
                marginBottom: 18
              }}>
                <strong style={{ color: maintenance ? '#c2410c' : '#166534' }}>
                  {maintenance ? 'Maintenance setting: ON' : 'Maintenance setting: OFF'}
                </strong>

                <label style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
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

              <div style={{ display: 'grid', gap: 15 }}>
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

              <p style={{ color: '#b45309', fontSize: 11, lineHeight: 1.6, marginTop: 18 }}>
                Important: this saves the maintenance setting. The public website still needs its maintenance gate connected before visitors are redirected to this page. Administrator access must remain available.
              </p>
            </section>
          ) : (
            <section className="iga-settings-card">
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 20 }}>
                {activeGroup && <activeGroup.icon color="#F36A2B" size={23} />}
                <div>
                  <h2 style={{ margin: 0, fontSize: 19 }}>
                    {activeGroup?.title}
                  </h2>
                  <p style={{ color: '#64748b', fontSize: 12, margin: '5px 0 0' }}>
                    {activeGroup?.description}
                  </p>
                </div>
              </div>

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

              {active === 'footer' && (
                <div style={{ marginTop: 22 }}>
                  <strong style={{ fontSize: 13 }}>Website section visibility</strong>

                  {[
                    ['showAbout', 'Show About section'],
                    ['showServices', 'Show programme section'],
                    ['showResources', 'Show resources section'],
                    ['showContact', 'Show contact section'],
                    ['showSocials', 'Show social media links']
                  ].map(([key, label]) => (
                    <label key={key} style={{
                      display: 'flex',
                      gap: 10,
                      alignItems: 'center',
                      marginTop: 13,
                      fontSize: 12,
                      fontWeight: 700
                    }}>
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
                  fontWeight: 800
                }}>
                  <input
                    type="checkbox"
                    checked={settings.announcementEnabled}
                    onChange={() => toggle('announcementEnabled')}
                  />
                  Enable announcement banner
                </label>
              )}
            </section>
          )}

          {notice && (
            <div style={{
              padding: 13,
              borderRadius: 9,
              background: error ? '#fef2f2' : '#f0fdf4',
              color: error ? '#b91c1c' : '#166534',
              fontSize: 12,
              fontWeight: 800
            }}>
              {notice}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                setSettings(DEFAULTS)
                setNotice('Default values restored locally. Save to apply them.')
                setError(false)
              }}
              style={{
                border: '1px solid #dce3ec',
                background: '#fff',
                color: '#475569',
                borderRadius: 9,
                padding: '11px 14px',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              <RotateCcw size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Restore defaults
            </button>

            <button
              onClick={saveSettings}
              disabled={saving}
              style={{
                border: 0,
                background: '#F36A2B',
                color: '#fff',
                borderRadius: 9,
                padding: '12px 18px',
                fontWeight: 900,
                cursor: 'pointer'
              }}
            >
              <Save size={15} style={{ verticalAlign: 'middle', marginRight: 7 }} />
              {saving ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}
