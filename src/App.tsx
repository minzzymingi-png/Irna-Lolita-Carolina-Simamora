/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Search, 
  Upload, 
  Shield, 
  Menu, 
  X, 
  LayoutDashboard, 
  Database, 
  Users,
  ChevronRight,
  Info,
  Briefcase,
  TrendingUp,
  Award,
  FolderArchive,
  ScrollText,
  BookOpen,
  MapPin,
  Phone,
  FileSpreadsheet,
  FileCode
} from 'lucide-react';
import { PEGAWAI_DATA } from './data/pegawaiData';
import { PERATURAN_BKN_1_2025, UNDANG_UNDANG_ASN_2023 } from './data/legalContent';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSegment, setActiveSegment] = useState<'home' | 'archives' | 'data-kepegawaian' | 'data-kgb' | 'data-pangkat' | 'arsip-layanan' | 'produk-hukum' | 'caraka'>('home');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [user, setUser] = useState<{ email: string } | null>(null);

  const handleLogin = (email: string) => {
    setUser({ email });
    setIsLoginModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-bottom border-blue-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200 cursor-pointer" onClick={() => setActiveSegment('home')}>
                <Database size={24} />
              </div>
              <div className="cursor-pointer" onClick={() => setActiveSegment('home')}>
                <h1 className="font-bold text-xl tracking-tight text-blue-900 leading-none">SIMARTA</h1>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <MenuLink active={activeSegment === 'home'} onClick={() => setActiveSegment('home')}>Beranda</MenuLink>
              <MenuLink active={activeSegment === 'archives'} onClick={() => setActiveSegment('archives')}>
                <Search size={18} />
              </MenuLink>
              
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-bold text-blue-900">{user.email}</span>
                    <button onClick={handleLogout} className="text-[10px] text-red-500 uppercase font-bold hover:underline">Logout</button>
                  </div>
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm">
                    {user.email[0].toUpperCase()}
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => setIsLoginModalOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-md shadow-blue-100 active:scale-95"
                >
                  Login
                </button>
              )}
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden p-2 text-blue-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-xl font-semibold text-blue-900">
              <button onClick={() => { setActiveSegment('home'); setIsMenuOpen(false); }}>Beranda</button>
              <button onClick={() => { setActiveSegment('archives'); setIsMenuOpen(false); }} className="flex items-center gap-2">
                <Search size={24} /> Search
              </button>
              {user ? (
                <div className="pt-6 border-t border-slate-100">
                  <p className="text-sm text-slate-400 mb-2">Logged in as:</p>
                  <p className="text-lg font-bold text-blue-600 mb-4">{user.email}</p>
                  <button onClick={handleLogout} className="text-red-500 text-sm font-bold">Logout Account</button>
                </div>
              ) : (
                <button onClick={() => { setIsLoginModalOpen(true); setIsMenuOpen(false); }} className="bg-blue-600 text-white p-4 rounded-xl text-center">Login</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLogin={handleLogin} />

      <main className="pt-20">
        {activeSegment === 'home' && <HomeView onExplore={() => setActiveSegment('archives')} onServiceClick={(title) => {
          if (title === 'Data Kepegawaian') setActiveSegment('data-kepegawaian');
          if (title === 'Data Kenaikan Gaji Berkala') setActiveSegment('data-kgb');
          if (title === 'Data Kenaikan Pangkat') setActiveSegment('data-pangkat');
          if (title === 'Arsip (Dosir) Kepegawaian') setActiveSegment('archives');
          if (title === 'Arsip Layanan') setActiveSegment('arsip-layanan');
          if (title === 'Produk Hukum') setActiveSegment('produk-hukum');
          if (title === 'CARAKA') setActiveSegment('caraka');
        }} />}
        {activeSegment === 'archives' && <ArchivesView onBack={() => setActiveSegment('home')} />}
        {activeSegment === 'data-kepegawaian' && <DataKepegawaianView onBack={() => setActiveSegment('home')} />}
        {activeSegment === 'data-kgb' && <DataKGBView onBack={() => setActiveSegment('home')} />}
        {activeSegment === 'data-pangkat' && <DataPangkatView onBack={() => setActiveSegment('home')} />}
        {activeSegment === 'arsip-layanan' && <ArsipLayananView onBack={() => setActiveSegment('home')} />}
        {activeSegment === 'produk-hukum' && <ProdukHukumView onBack={() => setActiveSegment('home')} />}
        {activeSegment === 'caraka' && <CarakaView onBack={() => setActiveSegment('home')} />}
      </main>

      {/* Footer */}
      <footer className="bg-blue-950 text-white py-16 px-4 mt-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <Database size={24} />
              </div>
              <span className="font-bold text-2xl uppercase tracking-tighter">SIMARTA</span>
            </div>
            <p className="text-blue-200 leading-relaxed text-sm">
              Bagian Tata Usaha dan Umum Program Kerja Sumber Daya Manusia
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg text-blue-400 mb-2">Tautan Cepat</h3>
            <button 
              onClick={() => setActiveSegment('data-kepegawaian')} 
              className="text-left text-blue-200 hover:text-blue-400 transition-colors text-sm"
            >
              Data Kepegawaian
            </button>
            <button 
              onClick={() => setActiveSegment('data-kgb')} 
              className="text-left text-blue-200 hover:text-blue-400 transition-colors text-sm"
            >
              Data Kenaikan Gaji Berkala
            </button>
            <button 
              onClick={() => setActiveSegment('data-pangkat')} 
              className="text-left text-blue-200 hover:text-blue-400 transition-colors text-sm"
            >
              Data Kenaikan Pangkat
            </button>
            <button 
              onClick={() => setActiveSegment('archives')} 
              className="text-left text-blue-200 hover:text-blue-400 transition-colors text-sm"
            >
              Arsip (Dosir) Kepegawaian
            </button>
            <button 
              onClick={() => setActiveSegment('arsip-layanan')} 
              className="text-left text-blue-200 hover:text-blue-400 transition-colors text-sm"
            >
              Arsip Layanan
            </button>
            <button 
              onClick={() => setActiveSegment('produk-hukum')} 
              className="text-left text-blue-200 hover:text-blue-400 transition-colors text-sm"
            >
              Produk Hukum
            </button>
            <button 
              onClick={() => setActiveSegment('caraka')} 
              className="text-left text-blue-200 hover:text-blue-400 transition-colors text-sm"
            >
              CARAKA
            </button>
          </div>
          <div className="space-y-6">
            <h3 className="font-semibold text-lg text-blue-400 mb-2">Informasi Kontak</h3>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <MapPin size={18} className="text-blue-400 shrink-0 mt-1" />
                <p className="text-blue-200 text-sm leading-relaxed text-justify">
                  Jl. MT. Haryono, No.22, Kel. Karang Anyar, Kec. Sungai Kunjang, 
                  Kota Samarinda, Kalimantan Timur 75127
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-blue-900/50 text-center text-blue-300/60 text-xs">
          Program Kerja Sumber Daya Manusia - Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur
        </div>
      </footer>
    </div>
  );
}

function LoginModal({ isOpen, onClose, onLogin }: { isOpen: boolean, onClose: () => void, onLogin: (email: string) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-900/40 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden"
      >
        <div className="p-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Database size={16} />
            </div>
            <h3 className="text-xl font-bold text-blue-900 tracking-tight">Login SIMARTA</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X size={24} />
          </button>
        </div>

        <form className="p-8 pt-4 space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(email); }}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Email Kemenkumham</label>
              <input 
                type="email" 
                required
                className="w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="nama@kemenkumham.go.id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Kata Sandi</label>
              <input 
                type="password" 
                required
                className="w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-medium">
            <label className="flex items-center gap-2 text-slate-500 cursor-pointer">
              <input type="checkbox" className="rounded text-blue-600" /> Ingat saya
            </label>
            <a href="#" className="text-blue-600 hover:underline">Lupa sandi?</a>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
          >
            Masuk Sekarang
          </button>

          <p className="text-center text-xs text-slate-400">
            Pastikan akun Anda sudah terdaftar di database SDM.
          </p>
        </form>
      </motion.div>
    </div>
  );
}

function MenuLink({ children, active, onClick }: { children: ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`relative py-1 text-sm font-medium transition-colors ${active ? 'text-blue-600' : 'text-slate-500 hover:text-blue-500'}`}
    >
      {children}
      {active && (
        <motion.div 
          layoutId="activeNav"
          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
        />
      )}
    </button>
  );
}

function HomeView({ onExplore, onServiceClick }: { onExplore: () => void, onServiceClick: (title: string) => void }) {
  return (
    <div className="flex flex-col gap-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden bg-blue-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-900/90 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=2000" 
            alt="Library of files" 
            className="w-full h-full object-cover opacity-40"
            id="hero-bg-img"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 text-blue-300 text-sm font-semibold mb-4 tracking-wide">
              <span>Pusat Pengelolaan dan Akses Dokumen Kepegawaian</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-display font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-blue-200">
                Sistem Manajemen Arsip Digital
              </span>
            </h2>
            <p className="text-xl text-blue-100/80 mb-8 leading-relaxed max-w-2xl">
              Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => {
                  document.getElementById('layanan-dan-data')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl flex items-center gap-2 group active:scale-95"
              >
                Mulai Eksplorasi
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>



      {/* Service Grid Section */}
      <section id="layanan-dan-data" className="bg-blue-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">Layanan & Akses Data</h3>
            <p className="text-slate-500 max-w-2xl mx-auto">Akses cepat ke berbagai modul administrasi kepegawaian dan kearsipan digital.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceLink icon={<Users size={28} />} title="Data Kepegawaian" onClick={() => onServiceClick('Data Kepegawaian')} />
            <ServiceLink icon={<TrendingUp size={28} />} title="Data Kenaikan Gaji Berkala" onClick={() => onServiceClick('Data Kenaikan Gaji Berkala')} />
            <ServiceLink icon={<Award size={28} />} title="Data Kenaikan Pangkat" onClick={() => onServiceClick('Data Kenaikan Pangkat')} />
            <ServiceLink icon={<FolderArchive size={28} />} title="Arsip (Dosir) Kepegawaian" onClick={() => onServiceClick('Arsip (Dosir) Kepegawaian')} />
            <ServiceLink icon={<Briefcase size={28} />} title="Arsip Layanan" onClick={() => onServiceClick('Arsip Layanan')} />
            <ServiceLink icon={<ScrollText size={28} />} title="Produk Hukum" onClick={() => onServiceClick('Produk Hukum')} />
            <ServiceLink icon={<Info size={28} />} title="CARAKA" onClick={() => onServiceClick('CARAKA')} />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h3 className="text-3xl font-bold text-blue-900 mb-6">Sistem Manajemen Arsip Digital</h3>
            <p className="text-slate-600 leading-relaxed mb-6 text-justify">
              SIMARTA (Sistem Manajemen Arsip Digital) hadir sebagai portal sarana pengelolaan dan penyimpanan dokumen kepegawaian secara digital yang bertujuan untuk meningkatkan efektivitas, efisiensi, dan transparansi administrasi di lingkungan Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur. Melalui arsip digital ini seluruh data dan dokumen pegawai dapat diakses dengan mudah, cepat, dan terintegrasi sesuai kebutuhan Sumber Daya Manusia.
            </p>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -inset-4 bg-blue-100 rounded-2xl rotate-3 z-0" />
            <img 
              src="https://images.unsplash.com/photo-1544391682-445027ff7c32?auto=format&fit=crop&q=80&w=1000" 
              alt="Office work" 
              className="relative z-10 rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all"
    >
      <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <h4 className="text-xl font-bold text-blue-900 mb-3">{title}</h4>
      <p className="text-slate-500 leading-relaxed">{description}</p>
    </motion.div>
  );
}

function ServiceLink({ icon, title, onClick, isSecondary = false }: { icon: ReactNode, title: string, onClick?: () => void, isSecondary?: boolean }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`p-6 rounded-2xl flex flex-col items-center text-center gap-4 transition-all border shadow-sm h-full group ${
        isSecondary 
          ? 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200' 
          : 'bg-white border-blue-50 text-blue-900 hover:border-blue-300 hover:shadow-md'
      }`}
    >
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors ${
        isSecondary ? 'bg-slate-200 text-slate-500' : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
      }`}>
        {icon}
      </div>
      <span className="font-bold text-sm leading-tight">{title}</span>
    </motion.button>
  );
}

function DataKepegawaianView({ onBack }: { onBack: () => void }) {
  const [search, setSearch] = useState('');
  const stats = [
    { label: "Total Pegawai", value: "142", icon: <Users size={20} />, color: "bg-blue-500" },
    { label: "Pejabat Struktural", value: "12", icon: <Award size={20} />, color: "bg-amber-500" },
    { label: "Jabatan Fungsional", value: "84", icon: <Briefcase size={20} />, color: "bg-emerald-500" },
    { label: "Pelaksana", value: "46", icon: <FileText size={20} />, color: "bg-slate-500" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-blue-600 font-semibold mb-4 hover:gap-3 transition-all"
          >
            ← Kembali ke Beranda
          </button>
          <h2 className="text-4xl font-extrabold text-blue-900 tracking-tight">Data Kepegawaian</h2>
          <p className="text-slate-500 mt-2">Manajemen data dan statistik sumber daya manusia terpadu.</p>
        </div>
        
        <div className="flex gap-3 relative group">
          <div className="flex gap-2">
            <button className="bg-emerald-600 text-white px-4 py-3 rounded-xl font-bold shadow-lg shadow-emerald-100 flex items-center gap-2 hover:bg-emerald-700 active:scale-95 transition-all text-sm">
              <FileSpreadsheet size={18} /> Excel
            </button>
            <button className="bg-red-600 text-white px-4 py-3 rounded-xl font-bold shadow-lg shadow-red-100 flex items-center gap-2 hover:bg-red-700 active:scale-95 transition-all text-sm">
              <FileText size={18} /> PDF
            </button>
            <button className="bg-blue-600 text-white px-4 py-3 rounded-xl font-bold shadow-lg shadow-blue-100 flex items-center gap-2 hover:bg-blue-700 active:scale-95 transition-all text-sm">
              <FileCode size={18} /> Word
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className={`w-10 h-10 ${stat.color} text-white rounded-xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
            <h4 className="text-3xl font-bold text-blue-900 mt-1">{stat.value}</h4>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-xl shadow-blue-900/5">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="relative flex-1 w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari Pegawai (Nama/NIP)..." 
              className="w-full bg-slate-50 border border-slate-100 pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <select className="bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-slate-600">
              <option>Semua Unit Kerja</option>
              <option>Bagian Tata Usaha</option>
              <option>Sub Bagian Kepegawaian</option>
              <option>Sub Bagian Umum</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Profil Pegawai</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">NIP / Pangkat</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Jabatan</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[1, 2, 3, 4, 5].map((item) => (
                <tr key={item} className="hover:bg-blue-50/30 transition-colors cursor-pointer group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm ring-1 ring-blue-50">
                        {item === 1 ? "JS" : item === 2 ? "AR" : "P"}
                      </div>
                      <div>
                        <p className="font-bold text-blue-900 group-hover:text-blue-600 transition-colors">
                          {item === 1 ? "John Santoso, S.H." : item === 2 ? "Ahmad Ridwan, M.M." : "Pegawai Contoh"}
                        </p>
                        <p className="text-xs text-slate-400 font-medium">Laki-laki • Samarinda</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-mono font-bold text-slate-600">19850101201001100{item}</p>
                    <p className="text-xs text-blue-500 font-semibold mt-0.5">Penata Tk. I / IV-a</p>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-bold text-slate-700">Kepala Bagian Tata Usaha</p>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">Kantor Wilayah</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex justify-center">
                      <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-extrabold uppercase tracking-wider rounded-full border border-emerald-100">
                        Aktif
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-8 border-t border-slate-50 flex justify-between items-center bg-slate-50/20">
          <p className="text-sm text-slate-400 font-medium">Menampilkan 5 dari 142 pegawai</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-400 cursor-not-allowed">Sebelumnya</button>
            <button className="px-4 py-2 bg-white border border-blue-200 rounded-lg text-sm font-bold text-blue-600 hover:bg-blue-50 transition-all shadow-sm">Selanjutnya</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function DataPangkatView({ onBack }: { onBack: () => void }) {
  const [search, setSearch] = useState('');
  const stats = [
    { label: "Usulan Baru", value: "12", icon: <Upload size={20} />, color: "bg-blue-500" },
    { label: "Dalam Verifikasi", value: "32", icon: <Shield size={20} />, color: "bg-amber-500" },
    { label: "Disetujui BKN", value: "45", icon: <Award size={20} />, color: "bg-emerald-500" },
    { label: "TMT April 2026", value: "89", icon: <TrendingUp size={20} />, color: "bg-blue-900" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-blue-600 font-semibold mb-4 hover:gap-3 transition-all"
          >
            ← Kembali ke Beranda
          </button>
          <h2 className="text-4xl font-extrabold text-blue-900 tracking-tight">Data Kenaikan Pangkat</h2>
          <p className="text-slate-500 mt-2">Sistem monitoring progres usulan kenaikan pangkat secara real-time.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-100 flex items-center gap-2 active:scale-95 transition-all">
            <Upload size={18} /> Upload Usulan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className={`w-10 h-10 ${stat.color} text-white rounded-xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
            <h4 className="text-3xl font-bold text-blue-900 mt-1">{stat.value}</h4>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-xl shadow-blue-900/5">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="relative flex-1 w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari Nama / NIP..." 
              className="w-full bg-slate-50 border border-slate-100 pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <select className="bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-slate-600">
              <option>Periode April 2026</option>
              <option>Periode Oktober 2026</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Profil Pegawai</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Pangkat Lama / Baru</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Keterangan</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">Progres</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { name: "Andi Saputra, S.T.", nip: "198802142012011005", current: "III-b", next: "III-c", type: "Reguler", progress: 85 },
                { name: "Diana Putri, M.Ak.", nip: "199208052015032008", current: "III-a", next: "III-b", type: "Pilihan", progress: 45 },
                { name: "Eko Prasetyo, S.Sos.", nip: "198411302008121002", current: "III-d", next: "IV-a", type: "Reguler", progress: 100 },
              ].map((item, idx) => (
                <tr key={idx} className="hover:bg-blue-50/30 transition-colors cursor-pointer group">
                  <td className="px-8 py-5">
                    <p className="font-bold text-blue-900 group-hover:text-blue-600 transition-colors">{item.name}</p>
                    <p className="text-xs text-slate-400 font-mono font-medium">{item.nip}</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-400">{item.current}</span>
                      <ChevronRight size={14} className="text-slate-300" />
                      <span className="text-xs font-bold text-blue-600">{item.next}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter">{item.type}</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col items-center gap-2">
                       <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-blue-600 h-full transition-all duration-1000" style={{ width: `${item.progress}%` }} />
                       </div>
                       <span className="text-[10px] font-bold text-blue-600">{item.progress}% Selesai</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function DataKGBView({ onBack }: { onBack: () => void }) {
  const [search, setSearch] = useState('');
  const [selectedPegawai, setSelectedPegawai] = useState<any>(null);

  const kgbData = PEGAWAI_DATA;

  const filteredData = kgbData.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase()) || 
    item.nip.includes(search)
  );

  const stats = [
    { label: "Total Pegawai", value: kgbData.length.toString(), icon: <TrendingUp size={20} />, color: "bg-blue-500" },
    { label: "Selesai (KGB)", value: kgbData.filter(p => p.status === 'Selesai').length.toString(), icon: <Shield size={20} />, color: "bg-emerald-500" },
    { label: "Dalam Proses", value: kgbData.filter(p => p.status === 'Dalam Proses').length.toString(), icon: <Info size={20} />, color: "bg-amber-500" },
    { label: "Menunggu", value: kgbData.filter(p => p.status === 'Menunggu').length.toString(), icon: <Briefcase size={20} />, color: "bg-blue-900" },
  ];


  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Biodata Detail Modal */}
      <AnimatePresence>
        {selectedPegawai && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-blue-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-8 bg-blue-600 text-white flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold tracking-tight mb-1">{selectedPegawai.name}</h3>
                  <p className="text-blue-100 font-mono text-sm">NIP. {selectedPegawai.nip}</p>
                </div>
                <button onClick={() => setSelectedPegawai(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-8 overflow-y-auto space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Informasi Jabatan</h4>
                    <div className="space-y-2 text-sm font-medium">
                      <p className="text-slate-400">Jabatan: <span className="text-slate-900">{selectedPegawai.jabatan}</span></p>
                      <p className="text-slate-400">Eselon: <span className="text-slate-900">{selectedPegawai.eselon}</span></p>
                      <p className="text-slate-400">Golongan: <span className="text-slate-900">{selectedPegawai.gol}</span></p>
                      <p className="text-slate-400">TMT Jabatan: <span className="text-slate-900">{selectedPegawai.tmtJabatan}</span></p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Data Kenaikan Gaji</h4>
                    <div className="space-y-2 text-sm font-medium">
                      <p className="text-slate-400">Masa Kerja: <span className="text-slate-900">{selectedPegawai.masaKerja} Tahun</span></p>
                      <p className="text-slate-400">Gaji Saat Ini: <span className="text-blue-600 font-bold">Rp {selectedPegawai.salaryNow}</span></p>
                      <p className="text-slate-400">Gaji Berikutnya: <span className="text-emerald-600 font-bold">{selectedPegawai.salaryNext !== 'PENSIUN' ? `Rp ${selectedPegawai.salaryNext}` : 'PENSIUN'}</span></p>
                      <p className="text-slate-400">TMT KGB Selanjutnya: <span className="text-amber-600 font-bold">{selectedPegawai.nextKgb}</span></p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Biodata Personal</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-medium">
                    <p className="text-slate-400">Tempat, Tgl Lahir: <span className="text-slate-900">{selectedPegawai.birthPlace}, {selectedPegawai.birthDate}</span></p>
                    <p className="text-slate-400">TMT Pensiun: <span className="text-red-500">{selectedPegawai.pensiun}</span></p>
                    <p className="text-slate-400">Jenis Kelamin: <span className="text-slate-900">{selectedPegawai.gender === 'L' ? 'Laki-laki' : 'Perempuan'}</span></p>
                    <p className="text-slate-400">Agama: <span className="text-slate-900">{selectedPegawai.religion}</span></p>
                    <p className="text-slate-400">Telepon: <span className="text-slate-900">{selectedPegawai.phone}</span></p>
                    <p className="text-slate-400">Email: <span className="text-blue-600 underline">{selectedPegawai.email}</span></p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                 <button className="bg-white border border-slate-200 text-slate-600 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all">Cetak Biodata</button>
                 <button onClick={() => setSelectedPegawai(null)} className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">Tutup</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-blue-600 font-semibold mb-4 hover:gap-3 transition-all"
          >
            ← Kembali ke Beranda
          </button>
          <h2 className="text-4xl font-extrabold text-blue-900 tracking-tight">Data Kenaikan Gaji Berkala</h2>
          <p className="text-slate-500 mt-2">Monitoring dan pengelolaan berkala kenaikan gaji pegawai secara otomatis.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="flex gap-2">
            <button className="bg-emerald-600 text-white px-4 py-3 rounded-xl font-bold shadow-lg shadow-emerald-100 flex items-center gap-2 hover:bg-emerald-700 active:scale-95 transition-all text-sm">
              <FileSpreadsheet size={18} /> Excel
            </button>
            <button className="bg-red-600 text-white px-4 py-3 rounded-xl font-bold shadow-lg shadow-red-100 flex items-center gap-2 hover:bg-red-700 active:scale-95 transition-all text-sm">
              <FileText size={18} /> PDF
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className={`w-10 h-10 ${stat.color} text-white rounded-xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
            <h4 className="text-3xl font-bold text-blue-900 mt-1">{stat.value}</h4>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-xl shadow-blue-900/5">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="relative flex-1 w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari Nama / NIP..." 
              className="w-full bg-slate-50 border border-slate-100 pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <select className="bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-slate-600">
              <option>Semua Status</option>
              <option>Menunggu Proses</option>
              <option>Dalam Proses</option>
              <option>Selesai</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Nama Pegawai / NIP</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">TMT Terakhir</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">TMT KGB Berikutnya</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredData.map((item, idx) => (
                <tr key={idx} onClick={() => setSelectedPegawai(item)} className="hover:bg-blue-50/30 transition-colors cursor-pointer group">
                  <td className="px-8 py-5">
                    <p className="font-bold text-blue-900 group-hover:text-blue-600 transition-colors">{item.name}</p>
                    <p className="text-xs text-slate-400 font-mono font-medium">{item.nip}</p>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-semibold text-slate-600">{item.lastKgb}</p>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-bold text-blue-600">{item.nextKgb}</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex justify-center">
                      <span className={`px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider rounded-full border ${
                        item.status === 'Selesai' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        item.status === 'Dalam Proses' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                        'bg-amber-50 text-amber-600 border-amber-100'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-8 border-t border-slate-50 flex justify-between items-center bg-slate-50/20">
          <p className="text-sm text-slate-400 font-medium">Menampilkan {filteredData.length} dari 81 pegawai</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-400 cursor-not-allowed">Sebelumnya</button>
            <button className="px-4 py-2 bg-white border border-blue-200 rounded-lg text-sm font-bold text-blue-600 hover:bg-blue-50 transition-all shadow-sm">Selanjutnya</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}


function ArsipLayananView({ onBack }: { onBack: () => void }) {
  const [search, setSearch] = useState('');
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 py-12">
      <button onClick={onBack} className="text-blue-600 font-bold mb-4">← Kembali</button>
      <h2 className="text-3xl font-bold text-blue-900 mb-2">Arsip Layanan</h2>
      <p className="text-slate-500 mb-8">Daftar arsip digital untuk berbagai layanan administrasi kepegawaian.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {["Layanan Mutasi", "Layanan Pensiun", "Layanan Cuti", "Layanan Pendidikan", "Layanan Penghargaan", "Layanan Disiplin"].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
              <FileText size={24} />
            </div>
            <h4 className="font-bold text-blue-900 mb-1">{item}</h4>
            <p className="text-xs text-slate-400">Total: {Math.floor(Math.random() * 500)} Dokumen</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function ProdukHukumView({ onBack }: { onBack: () => void }) {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);

  const handleDownload = (title: string) => {
    // Simulate PDF generation/download
    const element = document.createElement("a");
    const content = title === "Peraturan BKN No. 1 Tahun 2025 (Organisasi & Tata Kerja BKN)" 
      ? PERATURAN_BKN_1_2025 
      : title === "Undang-Undang ASN"
      ? UNDANG_UNDANG_ASN_2023
      : `Konten untuk ${title} sedang disiapkan oleh tim hukum.`;
    
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${title.replace(/\s+/g, '_')}.pdf`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 py-12">
      <button onClick={onBack} className="text-blue-600 font-bold mb-4 flex items-center gap-2">
        <ChevronRight className="rotate-180" size={20} />
        Kembali ke Dashboard
      </button>
      
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold text-blue-900">Produk Hukum</h2>
          <p className="text-slate-500">Akses ke berbagai regulasi, surat keputusan, dan pedoman teknis kepegawaian.</p>
        </div>
      </div>
      
      <div className="grid gap-4">
        {[
          "Peraturan BKN No. 1 Tahun 2025 (Organisasi & Tata Kerja BKN)",
          "Undang-Undang ASN", 
          "PP Disiplin PNS", 
          "Peraturan Menteri Hukum & HAM", 
          "Surat Edaran Sekretaris Jenderal", 
          "Keputusan Kakanwil"
        ].map((item, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between hover:shadow-lg hover:border-blue-200 transition-all group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <ScrollText className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">{item}</h3>
                <p className="text-xs text-slate-400">PDF • 1.2 MB</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setSelectedDoc(item)}
                className="text-slate-600 font-medium text-sm bg-slate-50 px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                Pratinjau
              </button>
              <button 
                onClick={() => handleDownload(item)}
                className="text-white font-bold text-sm bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm"
              >
                <Upload size={16} className="rotate-180" />
                Unduh
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Document View Modal */}
      <AnimatePresence>
        {selectedDoc && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{selectedDoc}</h3>
                  <p className="text-sm text-slate-500">Pratinjau Dokumen Digital</p>
                </div>
                <button 
                  onClick={() => setSelectedDoc(null)}
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8 bg-slate-100">
                <div className="bg-white shadow-sm p-12 min-h-full mx-auto max-w-[800px] border border-slate-200">
                  <pre className="whitespace-pre-wrap font-sans text-slate-800 text-sm leading-relaxed">
                    {selectedDoc === "Peraturan BKN No. 1 Tahun 2025 (Organisasi & Tata Kerja BKN)" 
                      ? PERATURAN_BKN_1_2025 
                      : selectedDoc === "Undang-Undang ASN"
                      ? UNDANG_UNDANG_ASN_2023
                      : `DOKUMEN: ${selectedDoc}\n\nKonten dokumen ini sedang dalam proses digitalisasi.\nSilakan hubungi bagian hukum untuk salinan cetak.`
                    }
                  </pre>
                </div>
              </div>

              <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white">
                <button 
                  onClick={() => setSelectedDoc(null)}
                  className="px-6 py-2 rounded-xl font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Tutup
                </button>
                <button 
                  onClick={() => handleDownload(selectedDoc)}
                  className="px-6 py-2 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-200 flex items-center gap-2"
                >
                  <Upload size={18} className="rotate-180" />
                  Unduh PDF
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function CarakaView({ onBack }: { onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 py-12">
      <button onClick={onBack} className="text-blue-600 font-bold mb-4">← Kembali</button>
      <h2 className="text-3xl font-bold text-blue-900 mb-2">CARAKA</h2>
      <p className="text-slate-500 mb-8">Sistem pengantaran dan pelacakan surat dinas terintegrasi.</p>
      
      <div className="bg-white p-8 rounded-3xl border border-slate-100 text-center flex flex-col items-center">
        <div className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center mb-6 shadow-xl shadow-blue-200">
          <Database size={40} />
        </div>
        <h3 className="text-xl font-bold text-blue-900 mb-4">Akses Aplikasi CARAKA</h3>
        <p className="text-slate-500 max-w-md mb-8">Gunakan akun SSO Kemenkumham Anda untuk masuk ke sistem CARAKA dan mengelola administrasi persuratan.</p>
        <button className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold shadow-lg shadow-blue-100 active:scale-95 transition-all">
          Masuk ke Portal CARAKA
        </button>
      </div>
    </motion.div>
  );
}

function ArchivesView({ onBack }: { onBack: () => void }) {
  const [search, setSearch] = useState('');
  const categories = ["SK CPNS", "SK PNS", "Riwayat Jabatan", "Penghargaan", "Keluarga", "Sertifikat"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-blue-900 mb-4 tracking-tight">Katalog Arsip Digital</h2>
        <p className="text-slate-500">Pilih kategori atau cari dokumen pegawai dengan memasukkan NIP atau Nama.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center mb-10">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Cari berdasarkan NIP atau Nama..." 
            className="w-full bg-white border border-slate-200 pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <button className="bg-blue-600 text-white px-6 py-4 rounded-xl font-medium whitespace-nowrap shadow-lg shadow-blue-100">
            Cari Dokumen
          </button>
          <button className="bg-slate-100 text-slate-600 px-6 py-4 rounded-xl font-medium whitespace-nowrap hover:bg-slate-200 transition-colors">
            Filter Lanjutan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
        {categories.map((cat, i) => (
          <button key={i} className="p-4 bg-white border border-blue-50 rounded-2xl text-center hover:bg-blue-600 hover:text-white transition-all group shadow-sm">
            <div className="text-blue-600 group-hover:text-white mb-2 flex justify-center">
              <FileText size={24} />
            </div>
            <span className="text-sm font-semibold">{cat}</span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
        <div className="bg-blue-50 px-6 py-4 border-b border-blue-100 flex justify-between items-center">
          <span className="font-bold text-blue-900 text-sm uppercase tracking-wider">Hasil Pencarian</span>
          <span className="text-xs text-blue-600 font-medium">Menampilkan 0-0 dari 0 dokumen</span>
        </div>
        <div className="p-20 text-center flex flex-col items-center">
          <div className="w-20 h-20 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mb-4">
            <Search size={40} />
          </div>
          <p className="text-slate-400 font-medium">Belum ada data yang dicari.</p>
          <p className="text-slate-400 text-sm mt-1">Silakan masukkan NIP pada kolom pencarian di atas.</p>
        </div>
      </div>
    </div>
  );
}


