
import React, { useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useCustomer } from '../context/CustomerContext.jsx'
import AdminHeader from './AdminHeader.jsx'

export default function Header() {
  const navigate = useNavigate()
  const { role, customer, actions } = useCustomer()

  // If logged in as admin, redirect to /admin and let AdminHeader handle nav.
  useEffect(() => {
    if (customer && role === 'admin') {
      navigate('/admin', { replace: true })
    }
  }, [customer, role, navigate])

  const onLogout = () => {
    actions.logout()
    navigate('/login')
  }

  // React Router v6: className accepts a function with {isActive}
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded ${isActive ? 'bg-white/20' : 'hover:bg-white/10'}`

  // If admin is logged in, do not render this header (AdminHeader will be shown on /admin).
  if (customer && role === 'admin') {
    return null
  }

  return (
    <header className="bg-gradient-to-r from-brand-600 to-emerald-600 text-white sticky top-0 z-30 shadow">
      <div className="container-responsive py-3 flex items-center justify-between">
        {/* Brand + role badge (only after login) */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20">💰</div>
          <span className="text-xl font-semibold">Rewards360</span>
          {customer && (
            <span className="ml-2 text-xs px-2 py-1 rounded bg-white/20" aria-label="Role">
              {(role || 'user').toUpperCase()}
            </span>
          )}
        </div>

        {/* Navbar: BEFORE vs AFTER login */}
        <nav className="flex items-center gap-2">
          {!customer ? (
            <>
              <NavLink to="/register" className={linkClass}>Register</NavLink>
              <NavLink to="/login" className={linkClass}>Login</NavLink>
            </>
          ) : (
            <>
              {/* Profile link visible only after login */}
              <NavLink to="/profile" className={linkClass}>Profile</NavLink>

              {/* 2.2 module links + Dashboard for USER role */}
              <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
              <NavLink to="/offers" className={linkClass}>Offers</NavLink>
              <NavLink to="/redemptions" className={linkClass}>Redemptions</NavLink>
              <NavLink to="/transactions" className={linkClass}>Transactions</NavLink>

              {/* Admin link is not shown here; admins are redirected to /admin */}
              
              <button
                type="button"
                className="ml-2 px-3 py-2 rounded bg-white/20 hover:bg-white/10"
                onClick={onLogout}
                aria-label="Logout"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
