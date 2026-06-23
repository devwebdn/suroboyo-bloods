import { useState } from 'react';
import { MapPin, Filter, Navigation, Phone, Search } from 'lucide-react';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface BloodStock {
  id: number;
  hospitalName: string;
  address: string;
  district: string;
  distance: number;
  phone: string;
  bloodTypes: {
    type: string;
    stock: number;
    status: 'available' | 'low' | 'critical';
  }[];
}

const mockHospitals: BloodStock[] = [];

const statusConfig: Record<string, { label: string; bg: string; text: string; border: string }> = {
  available: { label: 'Cukup', bg: '#EAFAF1', text: '#1E8449', border: '#27AE60' },
  low: { label: 'Terbatas', bg: '#FEF9E7', text: '#E67E22', border: '#E67E22' },
  critical: { label: 'Kritis', bg: '#FDEDEC', text: '#C0392B', border: '#E74C3C' },
};

const bloodTypeColor: Record<string, string> = {
  'A+': '#E74C3C', 'A-': '#E74C3C',
  'B+': '#2980B9', 'B-': '#2980B9',
  'AB+': '#8E44AD', 'AB-': '#8E44AD',
  'O+': '#27AE60', 'O-': '#27AE60',
};

const districts = ['Gubeng', 'Sukolilo', 'Kenjeran', 'Tegalsari', 'Wonokromo', 'Rungkut'];

export default function BloodStockSearch() {
  const [selectedBloodType, setSelectedBloodType] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = mockHospitals.filter((h) => {
    const byBlood = selectedBloodType === 'all' || h.bloodTypes.some((b) => b.type === selectedBloodType);
    const byDistrict = selectedDistrict === 'all' || h.district === selectedDistrict;
    const bySearch = searchQuery === '' || h.hospitalName.toLowerCase().includes(searchQuery.toLowerCase()) || h.address.toLowerCase().includes(searchQuery.toLowerCase());
    return byBlood && byDistrict && bySearch;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-7">
          <p className="text-xs font-semibold text-[#C0392B] uppercase tracking-wider mb-1">Pencarian</p>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Cari Stok Darah
          </h1>
          <p className="text-[#4A4A6A] mt-1 text-sm">Temukan stok darah terdekat dari lokasi kamu</p>
        </div>

        {/* Filter Card */}
        <div className="bg-white rounded-2xl border border-border shadow-sm p-5 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-[#C0392B]" />
            <span className="font-semibold text-[#1A1A2E] text-sm">Filter Pencarian</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-semibold text-[#4A4A6A] mb-1.5 block uppercase tracking-wide">Nama RS</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9B9BB5]" />
                <Input
                  placeholder="Cari rumah sakit..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-[#F4F4F8] border-transparent focus:border-[#C0392B] h-10"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#4A4A6A] mb-1.5 block uppercase tracking-wide">Golongan Darah</label>
              <Select value={selectedBloodType} onValueChange={setSelectedBloodType}>
                <SelectTrigger className="bg-[#F4F4F8] border-transparent h-10">
                  <SelectValue placeholder="Semua golongan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Golongan</SelectItem>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#4A4A6A] mb-1.5 block uppercase tracking-wide">Kecamatan</label>
              <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                <SelectTrigger className="bg-[#F4F4F8] border-transparent h-10">
                  <SelectValue placeholder="Semua kecamatan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Kecamatan</SelectItem>
                  {districts.map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results header */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-[#4A4A6A]">
            Ditemukan <span className="font-bold text-[#1A1A2E]">{filtered.length}</span> rumah sakit
          </p>
          <button className="flex items-center gap-1.5 text-sm font-medium text-[#C0392B] bg-[#FDEDEC] px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors">
            <Navigation className="w-3.5 h-3.5" />
            Lokasi Saya
          </button>
        </div>

        {/* Hospital Cards */}
        <div className="space-y-4">
          {filtered.map((hospital) => (
            <div key={hospital.id} className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h2 className="font-bold text-[#1A1A2E] text-base truncate" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {hospital.hospitalName}
                    </h2>
                    <p className="flex items-start gap-1.5 text-sm text-[#4A4A6A] mt-1">
                      <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-[#9B9BB5]" />
                      {hospital.address}, {hospital.district}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-[#9B9BB5]">
                      <span className="flex items-center gap-1">
                        <Navigation className="w-3 h-3" />
                        {hospital.distance} km
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {hospital.phone}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Blood type grid */}
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs font-semibold text-[#4A4A6A] uppercase tracking-wide mb-3">Stok Tersedia</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {hospital.bloodTypes.map((blood) => {
                      const s = statusConfig[blood.status];
                      const bc = bloodTypeColor[blood.type] || '#C0392B';
                      return (
                        <div
                          key={blood.type}
                          className="rounded-xl p-3 border-l-4"
                          style={{ background: s.bg, borderLeftColor: bc }}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-sm" style={{ color: bc }}>{blood.type}</span>
                            <span
                              className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full"
                              style={{ background: 'white', color: s.text }}
                            >
                              {s.label}
                            </span>
                          </div>
                          <p className="text-xl font-extrabold text-[#1A1A2E]">{blood.stock}</p>
                          <p className="text-[10px] text-[#9B9BB5]">kantong</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 bg-[#C0392B] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#922B21] transition-colors">
                    Hubungi RS
                  </button>
                  <button className="flex items-center gap-1.5 border border-border px-4 py-2.5 rounded-xl text-sm font-medium text-[#4A4A6A] hover:border-[#C0392B] hover:text-[#C0392B] transition-colors">
                    <Navigation className="w-4 h-4" />
                    Rute
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-border p-12 text-center">
            <MapPin className="w-10 h-10 mx-auto text-[#9B9BB5] mb-3" />
            <h3 className="font-bold text-[#1A1A2E] mb-1">Tidak ada hasil</h3>
            <p className="text-sm text-[#4A4A6A]">Coba ubah filter atau gunakan kata kunci berbeda</p>
          </div>
        )}
      </div>
    </div>
  );
}
