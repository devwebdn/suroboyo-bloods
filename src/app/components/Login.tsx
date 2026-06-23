import { useState } from 'react';
import { useNavigate } from 'react-router';
import { LogIn, Building2, Users, Eye, EyeOff, Droplets } from 'lucide-react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (field: string, value: string) => setFormData((p) => ({ ...p, [field]: value }));

  const handleSubmit = (e: React.FormEvent, userType: string) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error('Mohon lengkapi email dan password');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      toast.success(`Login berhasil sebagai ${userType}!`);
      setTimeout(() => navigate('/dashboard'), 800);
      setLoading(false);
    }, 1000);
  };

  const FormFields = ({ prefix, userType }: { prefix: string; userType: string }) => (
    <form onSubmit={(e) => handleSubmit(e, userType)} className="space-y-4 mt-5">
      <div>
        <Label htmlFor={`${prefix}-email`} className="text-xs font-semibold text-[#4A4A6A] uppercase tracking-wide mb-1.5 block">
          Email
        </Label>
        <Input
          id={`${prefix}-email`}
          type="email"
          placeholder={prefix === 'rs' ? 'admin@rumahsakit.com' : 'admin@pmii.or.id'}
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          className="bg-[#F4F4F8] border-transparent focus:border-[#C0392B] h-11"
          required
        />
      </div>
      <div>
        <Label htmlFor={`${prefix}-password`} className="text-xs font-semibold text-[#4A4A6A] uppercase tracking-wide mb-1.5 block">
          Password
        </Label>
        <div className="relative">
          <Input
            id={`${prefix}-password`}
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            className="bg-[#F4F4F8] border-transparent focus:border-[#C0392B] h-11 pr-10"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9B9BB5] hover:text-[#4A4A6A]"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer text-sm text-[#4A4A6A]">
          <input type="checkbox" className="rounded accent-[#C0392B]" />
          Ingat saya
        </label>
        <button type="button" className="text-sm font-medium text-[#C0392B] hover:text-[#922B21]">
          Lupa password?
        </button>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-[#C0392B] text-white py-3 rounded-xl font-semibold hover:bg-[#922B21] transition-colors disabled:opacity-60"
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          <LogIn className="w-4 h-4" />
        )}
        {loading ? 'Masuk...' : `Login sebagai ${userType}`}
      </button>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
        <p className="text-xs text-blue-700 font-semibold mb-1">Demo Login:</p>
        <p className="text-xs text-blue-600 font-mono">
          {prefix === 'rs' ? 'demo@rssoetomo.com' : 'demo@pmiisurabaya.org'}
        </p>
        <p className="text-xs text-blue-600 font-mono">Password: demo123</p>
      </div>
    </form>
  );

  return (
    <div className="min-h-screen py-12" style={{ background: 'linear-gradient(135deg, #FDEDEC 0%, #F4F4F8 60%)' }}>
      <div className="max-w-md mx-auto px-4">
        {/* Logo area */}
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-200"
            style={{ background: 'linear-gradient(135deg, #C0392B, #7B241C)' }}
          >
            <Droplets className="w-8 h-8 text-white fill-white" />
          </div>
          <h1 className="text-2xl font-bold text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Suroboyo Bloods
          </h1>
          <p className="text-sm text-[#4A4A6A] mt-1">Akses khusus Rumah Sakit & PMII</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
          <h2 className="font-bold text-[#1A1A2E] mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Masuk ke Akun
          </h2>
          <p className="text-xs text-[#9B9BB5] mb-5">Pilih tipe akun untuk melanjutkan</p>

          <Tabs defaultValue="hospital">
            <TabsList className="grid w-full grid-cols-2 bg-[#F4F4F8] rounded-xl p-1">
              <TabsTrigger
                value="hospital"
                className="flex items-center gap-1.5 rounded-lg text-sm data-[state=active]:bg-white data-[state=active]:text-[#C0392B] data-[state=active]:shadow-sm"
              >
                <Building2 className="w-3.5 h-3.5" />
                Rumah Sakit
              </TabsTrigger>
              <TabsTrigger
                value="pmii"
                className="flex items-center gap-1.5 rounded-lg text-sm data-[state=active]:bg-white data-[state=active]:text-[#C0392B] data-[state=active]:shadow-sm"
              >
                <Users className="w-3.5 h-3.5" />
                PMII
              </TabsTrigger>
            </TabsList>

            <TabsContent value="hospital">
              <FormFields prefix="rs" userType="Rumah Sakit" />
            </TabsContent>
            <TabsContent value="pmii">
              <FormFields prefix="pmii" userType="PMII" />
            </TabsContent>
          </Tabs>

          <div className="mt-5 pt-5 border-t border-border text-center">
            <p className="text-sm text-[#4A4A6A]">
              Belum punya akun?{' '}
              <button className="text-[#C0392B] font-semibold hover:text-[#922B21]">Daftar sekarang</button>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-[#9B9BB5] mt-5">
          Dengan login, kamu menyetujui{' '}
          <button className="text-[#C0392B] hover:underline">Syarat & Ketentuan</button>
          {' '}dan{' '}
          <button className="text-[#C0392B] hover:underline">Kebijakan Privasi</button>
        </p>
      </div>
    </div>
  );
}
