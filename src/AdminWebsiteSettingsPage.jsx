
import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { supabase } from './supabase.js'
import AdminWebsiteSettings from './AdminWebsiteSettings.jsx'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

export default function AdminWebsiteSettingsPage() {
  const [state, setState] = useState('checking')

  useEffect(() => {
    let active = true

    async function verify() {
      const { data: auth, error: authError } =
        await supabase.auth.getUser()

      if (authError || !auth?.user) {
        if (active) setState('denied')
        return
      }

      const { data: profile, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', auth.user.id)
        .maybeSingle()

      if (!active) return

      if (error) {
        setState('error')
      } else if (
        ['admin', 'super_admin'].includes(profile?.role)
      ) {
        setState('allowed')
      } else {
        setState('denied')
      }
    }

    verify()

    return () => {
      active = false
    }
  }, [])

  if (state === 'checking') {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        color: '#0B203B',
        fontFamily: 'Manrope, sans-serif'
      }}>
        Verifying administrator access...
      </div>
    )
  }

  if (state === 'denied') {
    return <Navigate to="/admin-login" replace />
  }

  if (state === 'error') {
    return (
      <div style={{
        padding: 25,
        color: '#991B1B',
        fontFamily: 'Manrope, sans-serif'
      }}>
        Unable to verify administrator permissions.
        Please sign in again.
      </div>
    )
  }

  return (
    <main className="iga-website-management-page">
      <style>{`
        .iga-website-management-page {
          min-height: 100vh;
          width: 100%;
          max-width: 100%;
          overflow-x: clip;
          background: #F3F5F9;
          padding: 24px 4%;
          font-family: Manrope, sans-serif;
        }

        .iga-management-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }

        .iga-management-back {
          text-decoration: none;
          background: #0B203B;
          color: #fff;
          padding: 12px 15px;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 850;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        @media(max-width: 600px) {
          .iga-website-management-page {
            padding: 15px 11px;
          }

          .iga-management-header {
            align-items: stretch;
            flex-direction: column;
          }

          .iga-management-header h1 {
            font-size: 21px !important;
          }

          .iga-management-back {
            width: 100%;
          }
        }
      `}</style>

      <header className="iga-management-header">
        <div>
          <div style={{
            color: '#F36A2B',
            fontWeight: 950,
            fontSize: 10,
            letterSpacing: 1.5
          }}>
            IGASHIP AFFILIATE
          </div>

          <h1 style={{
            color: '#0B203B',
            margin: '7px 0',
            fontSize: 25,
            fontWeight: 950
          }}>
            Website Management
          </h1>

          <p style={{
            color: '#64748B',
            fontSize: 12,
            margin: 0
          }}>
            Central control for your website.
          </p>
        </div>

        <Link to="/admin" className="iga-management-back">
          <ArrowLeft size={15} />
          Back to Admin Dashboard
        </Link>
      </header>

      <div style={{
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        color: '#64748B',
        fontSize: 11,
        marginBottom: 17
      }}>
        <ShieldCheck size={16} color="#15803D" />
        Administrator access verified
      </div>

      <AdminWebsiteSettings />
    </main>
  )
}
