import { Heart, HelpCircle, AlertCircle, CheckCircle, Info, Phone, Mail, MapPin, Droplets } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Link } from 'react-router';

const faqs = [
  { q: 'Siapa saja yang boleh donor darah?', a: 'Anda boleh donor darah jika memenuhi kriteria: berusia 17-60 tahun, berat badan minimal 45 kg, dalam kondisi sehat, tidak sedang hamil/menyusui, tidak sedang mengonsumsi obat-obatan tertentu, dan minimal 3 bulan sejak donor terakhir.' },
  { q: 'Berapa lama proses donor darah?', a: 'Proses donor darah biasanya memakan waktu 30-45 menit, termasuk registrasi, pemeriksaan kesehatan, pengambilan darah (10-15 menit), dan istirahat setelah donor.' },
  { q: 'Apakah donor darah aman?', a: 'Ya, donor darah sangat aman. Jarum yang digunakan steril dan sekali pakai. Prosedur dilakukan oleh tenaga medis terlatih dengan standar kesehatan yang ketat.' },
  { q: 'Berapa banyak darah yang diambil saat donor?', a: 'Dalam sekali donor, darah yang diambil adalah 350-450 ml atau sekitar 1 kantong darah. Jumlah ini tidak berbahaya dan akan tergantikan dalam beberapa minggu.' },
  { q: 'Apa yang harus dilakukan sebelum donor darah?', a: 'Sebelum donor: istirahat cukup minimal 5 jam, makan makanan bergizi dan hindari makanan berlemak, minum air putih yang banyak (minimal 2 gelas), dan bawa KTP/identitas diri.' },
  { q: 'Apa yang harus dilakukan setelah donor darah?', a: 'Setelah donor: istirahat 10-15 menit, minum banyak air putih, hindari aktivitas berat selama 24 jam, makan makanan bergizi, dan jangan mengangkat beban berat dengan tangan yang digunakan donor.' },
  { q: 'Berapa lama jarak antar donor darah?', a: 'Untuk pria, minimal jarak antar donor adalah 3 bulan (12 minggu). Untuk wanita, minimal 4 bulan (16 minggu). Ini untuk memastikan tubuh Anda pulih sepenuhnya.' },
  { q: 'Apakah ada efek samping donor darah?', a: 'Efek samping ringan yang mungkin terjadi: pusing ringan, lemas sementara, atau memar di area suntikan. Ini normal dan akan hilang dalam beberapa jam hingga hari.' },
];

const benefits = [
  { icon: Heart, title: 'Menyehatkan Jantung', desc: 'Donor darah rutin dapat mengurangi risiko penyakit jantung dan stroke', bg: 'bg-[#FDEDEC]', color: 'text-[#C0392B]' },
  { icon: CheckCircle, title: 'Deteksi Kesehatan', desc: 'Mendapat pemeriksaan kesehatan gratis sebelum donor', bg: 'bg-[#D5F5E3]', color: 'text-[#27AE60]' },
  { icon: Droplets, title: 'Regenerasi Darah', desc: 'Merangsang produksi sel darah baru yang lebih sehat', bg: 'bg-[#D6EAF8]', color: 'text-[#2980B9]' },
  { icon: Heart, title: 'Membakar Kalori', desc: 'Membakar kalori hingga 650 kalori per sesi donor', bg: 'bg-[#E8DAEF]', color: 'text-[#8E44AD]' },
];

const requirements = [
  { text: 'Usia 17-60 tahun', ok: true },
  { text: 'Berat badan minimal 45 kg', ok: true },
  { text: 'Tekanan darah normal (100-180 / 60-100)', ok: true },
  { text: 'Kadar hemoglobin minimal 12.5 g/dL', ok: true },
  { text: 'Sehat jasmani dan rohani', ok: true },
  { text: 'Tidak sedang hamil atau menyusui', ok: false },
  { text: 'Tidak mengonsumsi alkohol 24 jam sebelum donor', ok: false },
  { text: 'Tidak memiliki penyakit menular (HIV, Hepatitis, dll)', ok: false },
];

const contacts: Array<{ name: string; phone: string; email: string; address: string }> = [];

const bloodCompat = [
  { type: 'A', donor: 'A, AB', receive: 'A, O', bg: '#FADBD8', border: '#E74C3C' },
  { type: 'B', donor: 'B, AB', receive: 'B, O', bg: '#D6EAF8', border: '#2980B9' },
  { type: 'AB', donor: 'AB', receive: 'A, B, AB, O', bg: '#E8DAEF', border: '#8E44AD' },
  { type: 'O', donor: 'A, B, AB, O', receive: 'O', bg: '#D5F5E3', border: '#27AE60' },
];

export default function Information() {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-200"
            style={{ background: 'linear-gradient(135deg, #C0392B, #7B241C)' }}
          >
            <Info className="w-7 h-7 text-white" />
          </div>
          <p className="text-xs font-semibold text-[#C0392B] uppercase tracking-wider mb-2">Panduan Lengkap</p>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Informasi Donor Darah
          </h1>
          <p className="text-[#4A4A6A] mt-2 max-w-xl mx-auto text-sm leading-relaxed">
            Panduan lengkap tentang donor darah — manfaat, syarat, dan prosedur yang perlu kamu ketahui
          </p>
        </div>

        {/* Benefits */}
        <section className="mb-12">
          <p className="text-xs font-semibold text-[#C0392B] uppercase tracking-wider mb-2 text-center">Kenapa Donor?</p>
          <h2 className="text-xl font-bold text-[#1A1A2E] mb-6 text-center" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Manfaat Donor Darah
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {benefits.map(({ icon: Icon, title, desc, bg, color }) => (
              <div key={title} className="bg-white rounded-2xl border border-border shadow-sm p-5">
                <div className={`${bg} rounded-xl w-10 h-10 flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <h3 className="font-bold text-[#1A1A2E] text-sm mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h3>
                <p className="text-xs text-[#4A4A6A] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Requirements */}
        <section className="mb-12">
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle className="w-5 h-5 text-[#27AE60]" />
              <h2 className="font-bold text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Syarat Donor Darah</h2>
            </div>
            <p className="text-xs text-[#9B9BB5] mb-5">Pastikan kamu memenuhi persyaratan berikut sebelum donor darah</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {requirements.map(({ text, ok }) => (
                <div key={text} className="flex items-center gap-2.5">
                  {ok
                    ? <CheckCircle className="w-4 h-4 text-[#27AE60] flex-shrink-0" />
                    : <AlertCircle className="w-4 h-4 text-[#E67E22] flex-shrink-0" />}
                  <span className="text-sm text-[#4A4A6A]">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Blood Compatibility */}
        <section className="mb-12">
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
            <h2 className="font-bold text-[#1A1A2E] mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Golongan Darah & Kompatibilitas
            </h2>
            <p className="text-xs text-[#9B9BB5] mb-5">Informasi donor dan penerima berdasarkan golongan darah</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {bloodCompat.map((blood) => (
                <div key={blood.type} className="rounded-xl border-l-4 p-4" style={{ background: blood.bg + '66', borderLeftColor: blood.border }}>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-3"
                    style={{ background: blood.border }}
                  >
                    {blood.type}
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="text-[10px] text-[#9B9BB5] font-semibold uppercase tracking-wide">Donor ke:</p>
                      <p className="text-xs font-bold text-[#1A1A2E]">{blood.donor}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#9B9BB5] font-semibold uppercase tracking-wide">Terima dari:</p>
                      <p className="text-xs font-bold text-[#1A1A2E]">{blood.receive}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-3">
              <p className="text-xs text-blue-700">
                <strong>Catatan:</strong> Golongan O- adalah donor universal, sedangkan AB+ adalah penerima universal.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
            <div className="flex items-center gap-2 mb-1">
              <HelpCircle className="w-5 h-5 text-[#4A4A6A]" />
              <h2 className="font-bold text-[#1A1A2E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>FAQ</h2>
            </div>
            <p className="text-xs text-[#9B9BB5] mb-5">Pertanyaan yang sering diajukan tentang donor darah</p>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left text-sm font-semibold text-[#1A1A2E] hover:text-[#C0392B] hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#4A4A6A] leading-relaxed">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Contacts */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-[#1A1A2E] mb-5 text-center" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Hubungi Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {contacts.map((c) => (
              <div key={c.name} className="bg-white rounded-2xl border border-border shadow-sm p-5">
                <h3 className="font-bold text-[#1A1A2E] text-sm mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{c.name}</h3>
                <div className="space-y-2">
                  <a href={`tel:${c.phone}`} className="flex items-start gap-2 text-xs text-[#2980B9] hover:underline">
                    <Phone className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                    {c.phone}
                  </a>
                  <a href={`mailto:${c.email}`} className="flex items-start gap-2 text-xs text-[#2980B9] hover:underline break-all">
                    <Mail className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                    {c.email}
                  </a>
                  <div className="flex items-start gap-2 text-xs text-[#4A4A6A]">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-[#9B9BB5]" />
                    {c.address}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section
          className="rounded-2xl p-8 text-white text-center"
          style={{ background: 'linear-gradient(135deg, #C0392B 0%, #7B241C 100%)' }}
        >
          <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Heart className="w-6 h-6 fill-white text-white" />
          </div>
          <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Siap Mendonor Darah?</h2>
          <p className="text-red-100 text-sm mb-6 max-w-lg mx-auto leading-relaxed">
            Setiap tetes darahmu dapat menyelamatkan nyawa. Bergabunglah dengan ribuan pendonor di Surabaya.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link to="/events">
              <button className="bg-white text-[#C0392B] px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-50 transition-colors">
                Lihat Event Donor
              </button>
            </Link>
            <Link to="/search">
              <button className="bg-white/15 border border-white/30 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/25 transition-colors">
                Cari Lokasi Donor
              </button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
