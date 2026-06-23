import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Droplets, Search, Plus, LogIn, LayoutDashboard, Calendar, Info, Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const navLinks = [
  { to: '/search', label: 'Cari Stok', icon: Search },
  { to: '/add-stock', label: 'Tambah Stok', icon: Plus },
  { to: '/events', label: 'Event', icon: Calendar },
  { to: '/info', label: 'Informasi', icon: Info },
];

export default function Navigation() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 flex-shrink-0" onClick={() => setMobileOpen(false)}>
              <div className="w-9 h-9 bg-[#C0392B] rounded-xl flex items-center justify-center shadow-sm">
                <Droplets className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="font-bold text-lg text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Suroboyo Bloods
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to}>
                  <button
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                      isActive(to)
                        ? 'bg-[#FDEDEC] text-[#C0392B]'
                        : 'text-[#4A4A6A] hover:bg-[#F4F4F8] hover:text-[#C0392B]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-2">
              <Link to="/dashboard">
                <button
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-all duration-150 ${
                    isActive('/dashboard')
                      ? 'bg-[#C0392B] text-white border-[#C0392B]'
                      : 'text-[#4A4A6A] border-border hover:border-[#C0392B] hover:text-[#C0392B]'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </button>
              </Link>
              <Link to="/login">
                <button
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive('/login')
                      ? 'bg-[#922B21] text-white'
                      : 'bg-[#C0392B] text-white hover:bg-[#922B21]'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  Login
                </button>
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg text-[#4A4A6A] hover:bg-[#F4F4F8]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 md:hidden shadow-2xl transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#C0392B] rounded-xl flex items-center justify-center">
              <Droplets className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="font-bold text-base text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Suroboyo Bloods
            </span>
          </div>
          <button
            className="p-1.5 rounded-lg text-[#9B9BB5] hover:bg-[#F4F4F8]"
            onClick={() => setMobileOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} onClick={() => setMobileOpen(false)}>
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive(to)
                    ? 'bg-[#FDEDEC] text-[#C0392B]'
                    : 'text-[#4A4A6A] hover:bg-[#F4F4F8] hover:text-[#C0392B]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </div>
            </Link>
          ))}

          <div className="pt-3 border-t border-border mt-3 space-y-1">
            <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive('/dashboard')
                    ? 'bg-[#FDEDEC] text-[#C0392B]'
                    : 'text-[#4A4A6A] hover:bg-[#F4F4F8] hover:text-[#C0392B]'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </div>
            </Link>
            <Link to="/login" onClick={() => setMobileOpen(false)}>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-[#C0392B] text-white hover:bg-[#922B21] transition-all duration-150">
                <LogIn className="w-4 h-4" />
                Login
              </div>
            </Link>
          </div>
        </nav>

        <div className="absolute bottom-6 left-4 right-4">
          <div className="bg-[#FDEDEC] rounded-xl p-4 text-center">
            <p className="text-xs text-[#C0392B] font-medium">PMII × Rumah Sakit Surabaya</p>
            <p className="text-xs text-[#4A4A6A] mt-0.5">Platform donor darah Surabaya</p>
          </div>
        </div>
      </div>
    </>
  );
}
