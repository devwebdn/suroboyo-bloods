import { useState } from 'react';
import { Calendar, MapPin, Users, Clock, CheckCircle, Search } from 'lucide-react';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { toast } from 'sonner';

interface Event {
  id: number;
  name: string;
  organizer: string;
  date: string;
  time: string;
  location: string;
  address: string;
  capacity: number;
  registered: number;
  description: string;
  requirements: string[];
  status: 'upcoming' | 'ongoing' | 'completed';
}

const events: Event[] = [];

const statusConfig: Record<string, { label: string; bg: string; text: string }> = {
  upcoming: { label: 'Akan Datang', bg: '#EBF5FB', text: '#2980B9' },
  ongoing: { label: 'Berlangsung', bg: '#EAFAF1', text: '#1E8449' },
  completed: { label: 'Selesai', bg: '#F4F4F8', text: '#9B9BB5' },
};

export default function Events() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filtered = events.filter((e) => {
    const bySearch = searchQuery === '' || e.name.toLowerCase().includes(searchQuery.toLowerCase()) || e.location.toLowerCase().includes(searchQuery.toLowerCase()) || e.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    const byStatus = filterStatus === 'all' || e.status === filterStatus;
    return bySearch && byStatus;
  });

  const handleRegister = (eventName: string) => {
    toast.success('Pendaftaran berhasil!', { description: `Kamu terdaftar untuk "${eventName}"` });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-7">
          <p className="text-xs font-semibold text-[#C0392B] uppercase tracking-wider mb-1">Kegiatan</p>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Event Donor Darah
          </h1>
          <p className="text-[#4A4A6A] mt-1 text-sm">Ikuti event donor darah yang diadakan di Surabaya</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total Event', value: events.length, color: 'text-[#1A1A2E]' },
            { label: 'Event Aktif', value: events.filter((e) => e.status !== 'completed').length, color: 'text-[#27AE60]' },
            { label: 'Total Pendaftar', value: events.reduce((s, e) => s + e.registered, 0), color: 'text-[#2980B9]' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white rounded-2xl border border-border shadow-sm p-4 text-center">
              <p className={`text-2xl font-bold ${color}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value}</p>
              <p className="text-xs text-[#9B9BB5] mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-border shadow-sm p-5 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[#4A4A6A] uppercase tracking-wide mb-1.5 block">Cari Event</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9B9BB5]" />
                <Input
                  placeholder="Nama event atau lokasi..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-[#F4F4F8] border-transparent focus:border-[#C0392B] h-10"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#4A4A6A] uppercase tracking-wide mb-1.5 block">Status</label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="bg-[#F4F4F8] border-transparent h-10">
                  <SelectValue placeholder="Semua Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="upcoming">Akan Datang</SelectItem>
                  <SelectItem value="ongoing">Sedang Berlangsung</SelectItem>
                  <SelectItem value="completed">Selesai</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Event Cards */}
        <div className="space-y-5">
          {filtered.map((event) => {
            const s = statusConfig[event.status];
            const pct = Math.round((event.registered / event.capacity) * 100);
            const isFull = event.registered >= event.capacity;

            return (
              <div key={event.id} className={`bg-white rounded-2xl border shadow-sm overflow-hidden ${event.status === 'ongoing' ? 'border-[#27AE60]' : 'border-border'}`}>
                <div className="p-5 md:p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h2 className="font-bold text-[#1A1A2E] text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                          {event.name}
                        </h2>
                        <span
                          className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full flex-shrink-0"
                          style={{ background: s.bg, color: s.text }}
                        >
                          {s.label}
                        </span>
                      </div>
                      <p className="text-xs text-[#9B9BB5]">Diselenggarakan oleh <span className="font-semibold text-[#4A4A6A]">{event.organizer}</span></p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-[#4A4A6A] uppercase tracking-wide mb-2">Informasi Event</p>
                        <div className="space-y-2">
                          {[
                            { icon: Calendar, text: new Date(event.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) },
                            { icon: Clock, text: event.time },
                            { icon: MapPin, text: `${event.location} — ${event.address}` },
                            { icon: Users, text: `Kapasitas ${event.capacity} orang` },
                          ].map(({ icon: Icon, text }) => (
                            <div key={text} className="flex items-start gap-2 text-sm text-[#4A4A6A]">
                              <Icon className="w-3.5 h-3.5 mt-0.5 text-[#9B9BB5] flex-shrink-0" />
                              <span>{text}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-[#4A4A6A] leading-relaxed">{event.description}</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-[#4A4A6A] uppercase tracking-wide mb-2">Progress Pendaftaran</p>
                        <div className="flex items-center justify-between text-xs text-[#4A4A6A] mb-1.5">
                          <span>Terdaftar</span>
                          <span className="font-bold text-[#1A1A2E]">{event.registered}/{event.capacity} ({pct}%)</span>
                        </div>
                        <Progress value={pct} className="h-2" />
                        <p className="text-[10px] text-[#9B9BB5] mt-1">
                          {isFull ? 'Kuota penuh' : `${event.capacity - event.registered} slot tersisa`}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-[#4A4A6A] uppercase tracking-wide mb-2">Persyaratan</p>
                        <ul className="space-y-1">
                          {event.requirements.map((req) => (
                            <li key={req} className="flex items-start gap-1.5 text-xs text-[#4A4A6A]">
                              <CheckCircle className="w-3.5 h-3.5 mt-0.5 text-[#27AE60] flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex gap-2 pt-1">
                        {event.status !== 'completed' && (
                          <button
                            onClick={() => handleRegister(event.name)}
                            disabled={isFull}
                            className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-[#C0392B] text-white hover:bg-[#922B21]"
                          >
                            {isFull ? 'Kuota Penuh' : 'Daftar Sekarang'}
                          </button>
                        )}
                        <button className="flex items-center gap-1.5 border border-border px-3 py-2.5 rounded-xl text-sm text-[#4A4A6A] hover:border-[#C0392B] hover:text-[#C0392B] transition-colors">
                          <MapPin className="w-3.5 h-3.5" />
                          Lokasi
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-border p-12 text-center">
            <Calendar className="w-10 h-10 mx-auto text-[#9B9BB5] mb-3" />
            <h3 className="font-bold text-[#1A1A2E] mb-1">Tidak ada event</h3>
            <p className="text-sm text-[#4A4A6A]">Coba ubah filter atau cek kembali nanti</p>
          </div>
        )}
      </div>
    </div>
  );
}
