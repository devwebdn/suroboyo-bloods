import { Link } from 'react-router';
import { Search, Plus, MapPin, Users, Heart, Calendar, TrendingUp, Shield, Droplets, ArrowRight, ChevronRight } from 'lucide-react';

const bloodTypes: Array<{ type: string; stock: number; status: string; color: string; border: string }> = [];

const statusMap: Record<string, { label: string; bg: string; text: string }> = {
  available: { label: 'Cukup', bg: '#EAFAF1', text: '#1E8449' },
  low: { label: 'Terbatas', bg: '#FEF9E7', text: '#E67E22' },
  critical: { label: 'Kritis', bg: '#FDEDEC', text: '#C0392B' },
};

const stats = [
  { label: 'Total Stok Darah', value: '0', unit: 'kantong', icon: Droplets, color: 'text-[#C0392B]', bg: 'bg-[#FDEDEC]' },
  { label: 'Rumah Sakit Mitra', value: '0', unit: 'RS', icon: Shield, color: 'text-[#2980B9]', bg: 'bg-[#D6EAF8]' },
  { label: 'Pendonor Aktif', value: '0', unit: 'orang', icon: Users, color: 'text-[#8E44AD]', bg: 'bg-[#E8DAEF]' },
  { label: 'Event Bulan Ini', value: '0', unit: 'event', icon: Calendar, color: 'text-[#27AE60]', bg: 'bg-[#D5F5E3]' },
];

const features = [
  {
    icon: MapPin,
    title: 'Pencarian Berdasarkan Lokasi',
    desc: 'Temukan stok darah terdekat dari posisi Anda dengan filter golongan darah dan kecamatan.',
    bg: 'bg-[#FDEDEC]',
    color: 'text-[#C0392B]',
    to: '/search',
  },
  {
    icon: Plus,
    title: 'Update Stok Real-time',
    desc: 'RS dan PMII dapat memperbarui stok darah secara langsung untuk transparansi penuh.',
    bg: 'bg-[#D6EAF8]',
    color: 'text-[#2980B9]',
    to: '/add-stock',
  },
  {
    icon: Calendar,
    title: 'Event Donor Darah',
    desc: 'Ikuti event donor darah yang diadakan oleh PMII dan RS di seluruh Surabaya.',
    bg: 'bg-[#D5F5E3]',
    color: 'text-[#27AE60]',
    to: '/events',
  },
  {
    icon: Shield,
    title: 'Akses Terverifikasi',
    desc: 'Sistem login khusus untuk RS dan PMII untuk menjaga keamanan dan keakuratan data.',
    bg: 'bg-[#E8DAEF]',
    color: 'text-[#8E44AD]',
    to: '/login',
  },
  {
    icon: TrendingUp,
    title: 'Dashboard Analytics',
    desc: 'Pantau statistik donor darah dan tren kebutuhan darah di Surabaya secara real-time.',
    bg: 'bg-[#FEF9E7]',
    color: 'text-[#E67E22]',
    to: '/dashboard',
  },
  {
    icon: Heart,
    title: 'Informasi Lengkap',
    desc: 'Panduan lengkap tentang donor darah — syarat, prosedur, manfaat, dan FAQ.',
    bg: 'bg-[#FDEDEC]',
    color: 'text-[#C0392B]',
    to: '/info',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section
        className="relative text-white py-20 md:py-28 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #C0392B 0%, #7B241C 100%)' }}
      >
        {/* Decorative circles */}
        <div className="absolute top-[-80px] right-[-80px] w-80 h-80 rounded-full opacity-10 bg-white" />
        <div className="absolute bottom-[-60px] left-[-60px] w-64 h-64 rounded-full opacity-10 bg-white" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              PMII × Rumah Sakit Surabaya
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 leading-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Suroboyo Bloods
            </h1>
            <p className="text-lg md:text-xl text-red-100 mb-10 leading-relaxed">
              Platform kolaborasi donor darah PMII dan Rumah Sakit di Surabaya.
              Temukan stok darah terdekat dan selamatkan nyawa bersama.
            </p>

            <div className="flex gap-3 justify-center flex-wrap">
              <Link to="/search">
                <button className="flex items-center gap-2 bg-white text-[#C0392B] px-6 py-3 rounded-xl font-semibold hover:bg-red-50 transition-all duration-200 shadow-lg shadow-black/20">
                  <Search className="w-5 h-5" />
                  Cari Stok Darah
                </button>
              </Link>
              <Link to="/add-stock">
                <button className="flex items-center gap-2 bg-white/15 border border-white/30 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/25 transition-all duration-200 backdrop-blur-sm">
                  <Plus className="w-5 h-5" />
                  Tambah Stok
                </button>
              </Link>
            </div>

            {/* Quick stats strip */}
            <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg mx-auto">
              {[
                { value: '1.200+', label: 'Pendonor' },
                { value: '24 RS', label: 'Mitra' },
                { value: 'Live', label: 'Stok 24/7' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-2xl font-bold">{s.value}</p>
                  <p className="text-sm text-red-200 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map(({ label, value, unit, icon: Icon, color, bg }) => (
              <div key={label} className="bg-[#F4F4F8] rounded-2xl p-5 flex items-center gap-4">
                <div className={`${bg} rounded-xl p-3 flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <div>
                  <p className="text-xs text-[#9B9BB5] font-medium">{label}</p>
                  <p className="text-xl font-bold text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {value} <span className="text-sm font-medium text-[#4A4A6A]">{unit}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blood Stock Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold text-[#C0392B] uppercase tracking-wider mb-1">Live Data</p>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Stok Darah Saat Ini
              </h2>
              <p className="text-[#4A4A6A] mt-1 text-sm">Data agregat dari seluruh RS mitra di Surabaya</p>
            </div>
            <Link to="/search" className="hidden sm:flex items-center gap-1 text-sm font-medium text-[#C0392B] hover:gap-2 transition-all">
              Lihat detail <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {bloodTypes.map((blood) => {
              const s = statusMap[blood.status];
              return (
                <div
                  key={blood.type}
                  className="bg-white rounded-2xl p-4 border-l-4 shadow-sm hover:shadow-md transition-shadow duration-200"
                  style={{ borderLeftColor: blood.border }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-xl font-extrabold"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: blood.border }}
                    >
                      {blood.type}
                    </span>
                    <span
                      className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
                      style={{ background: s.bg, color: s.text }}
                    >
                      {s.label}
                    </span>
                  </div>
                  <p className="text-3xl font-extrabold text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {blood.stock}
                  </p>
                  <p className="text-xs text-[#9B9BB5] mt-0.5">kantong</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link to="/search">
              <button className="flex items-center gap-2 mx-auto bg-[#C0392B] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#922B21] transition-colors">
                <MapPin className="w-4 h-4" />
                Lihat Lokasi Terdekat
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-[#C0392B] uppercase tracking-wider mb-2">Platform Lengkap</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Fitur Unggulan
            </h2>
            <p className="text-[#4A4A6A] mt-2 max-w-lg mx-auto text-sm">
              Semua yang kamu butuhkan untuk mengelola dan menemukan stok darah dengan mudah
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, desc, bg, color, to }) => (
              <Link key={title} to={to} className="group">
                <div className="bg-[#F4F4F8] rounded-2xl p-6 h-full hover:bg-white hover:shadow-md transition-all duration-200 border border-transparent hover:border-border">
                  <div className={`${bg} rounded-xl w-11 h-11 flex items-center justify-center mb-4`}>
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                  <h3 className="font-bold text-[#1A1A2E] mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {title}
                  </h3>
                  <p className="text-sm text-[#4A4A6A] leading-relaxed">{desc}</p>
                  <div className={`flex items-center gap-1 mt-4 text-xs font-semibold ${color} group-hover:gap-2 transition-all`}>
                    Selengkapnya <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #C0392B 0%, #7B241C 100%)' }}
      >
        <div className="max-w-2xl mx-auto px-4">
          <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Heart className="w-7 h-7 fill-white text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Setiap Tetes Darah Berharga
          </h2>
          <p className="text-red-100 mb-8 leading-relaxed">
            Bergabunglah dengan ribuan pendonor yang telah menyelamatkan nyawa di Surabaya
          </p>
          <Link to="/events">
            <button className="flex items-center gap-2 mx-auto bg-white text-[#C0392B] px-7 py-3 rounded-xl font-semibold hover:bg-red-50 transition-colors shadow-lg shadow-black/20">
              <Calendar className="w-5 h-5" />
              Lihat Event Donor Darah
            </button>
          </Link>
        </div>
      </section>

      {/* Footer strip */}
      <footer className="bg-[#1A1A2E] text-[#9B9BB5] py-6 text-center text-sm">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Droplets className="w-4 h-4 text-[#C0392B] fill-[#C0392B]" />
          <span className="font-semibold text-white">Suroboyo Bloods</span>
        </div>
        <p>Kolaborasi PMII × Rumah Sakit Surabaya — Platform donor darah untuk semua.</p>
      </footer>
    </div>
  );
}
