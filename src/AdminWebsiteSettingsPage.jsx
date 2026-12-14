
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
        placeItems: 'center'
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
      <div style={{ padding: 30 }}>
        Unable to verify administrator permissions.
        Please sign in again.
      </div>
    )
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: '#f3f5f9',
      padding: '22px 4%',
      fontFamily: 'Manrope, sans-serif'
    }}>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 15,
        flexWrap: 'wrap',
        marginBottom: 22
      }}>
        <div>
          <div style={{
            color: '#F36A2B',
            fontWeight: 900,
            fontSize: 11
          }}>
            IGASHIP AFFILIATE
          </div>

          <h1 style={{
            color: '#0B203B',
            margin: '6px 0',
            fontSize: 25
          }}>
            Website Management
          </h1>

          <p style={{
            color: '#64748b',
            fontSize: 12
          }}>
            Central control for your website.
          </p>
        </div>

        <Link
          to="/admin"
          style={{
            textDecoration: 'none',
            background: '#0B203B',
            color: '#fff',
            padding: '12px 15px',
            borderRadius: 9,
            fontSize: 12,
            fontWeight: 800,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8
          }}
        >
          <ArrowLeft size={15} />
          Back to Admin Dashboard
        </Link>
      </header>

      <div style={{
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        color: '#64748b',
        fontSize: 11,
        marginBottom: 16
      }}>
        <ShieldCheck size={15} color="#15803d" />
        Administrator access verified
      </div>

      <AdminWebsiteSettings />
    </main>
  )
}
