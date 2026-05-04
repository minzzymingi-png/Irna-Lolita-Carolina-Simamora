/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ReactNode, ChangeEvent, FormEvent, useEffect, useMemo } from 'react';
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
  FileCode,
  File,
  Download,
  Trash2,
  Plus,
  ExternalLink,
  Folder,
  Banknote,
  Wallet,
  Loader2
} from 'lucide-react';
import Papa from 'papaparse';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PEGAWAI_DATA, Pegawai } from './data/pegawaiData';
import { PERATURAN_BKN_1_2025, UNDANG_UNDANG_ASN_2023 } from './data/legalContent';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSegment, setActiveSegment] = useState<'home' | 'archives' | 'data-kepegawaian' | 'data-pangkat' | 'arsip-layanan' | 'data-kgb' | 'produk-hukum' | 'caraka'>('home');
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
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveSegment('home')}>
              <div className="flex flex-col">
                <h1 className="font-bold text-xl tracking-tight text-blue-900 leading-none">SIMARTA</h1>
                <span className="text-[10px] text-blue-600 font-medium">Sistem Manajemen Arsip Digital</span>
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
              <button onClick={() => { setActiveSegment('data-kgb'); setIsMenuOpen(false); }}>Data Kenaikan Gaji Berkala</button>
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
          if (title === 'Data Kenaikan Pangkat') setActiveSegment('data-pangkat');
          if (title === 'Data Kenaikan Gaji Berkala') setActiveSegment('data-kgb');
          if (title === 'Arsip (Dosir) Kepegawaian') setActiveSegment('archives');
          if (title === 'Arsip Layanan') setActiveSegment('arsip-layanan');
          if (title === 'Produk Hukum') setActiveSegment('produk-hukum');
          if (title === 'CARAKA') setActiveSegment('caraka');
        }} />}
        {activeSegment === 'archives' && <ArchivesView onBack={() => setActiveSegment('home')} isLoggedIn={!!user} />}
        {activeSegment === 'data-kepegawaian' && <DataKepegawaianView onBack={() => setActiveSegment('home')} />}
        {activeSegment === 'data-pangkat' && <DataPangkatView onBack={() => setActiveSegment('home')} />}
        {activeSegment === 'arsip-layanan' && <ArsipLayananView onBack={() => setActiveSegment('home')} isLoggedIn={!!user} />}
        {activeSegment === 'data-kgb' && <DataKGBView onBack={() => setActiveSegment('home')} isLoggedIn={!!user} />}
        {activeSegment === 'produk-hukum' && <ProdukHukumView onBack={() => setActiveSegment('home')} isLoggedIn={!!user} />}
        {activeSegment === 'caraka' && <CarakaView onBack={() => setActiveSegment('home')} />}
      </main>

      {/* Footer */}
      <footer className="bg-blue-950 text-white py-16 px-4 mt-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex flex-col mb-6">
              <span className="font-bold text-2xl uppercase tracking-tighter text-white">SIMARTA</span>
              <span className="text-xs text-blue-400 font-medium tracking-wide">Sistem Manajemen Arsip Digital</span>
            </div>
            <p className="text-blue-200 leading-relaxed text-sm">
              Bagian Tata Usaha dan Umum Tim Sumber Daya Manusia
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
          Tim Sumber Daya Manusia - Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur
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
            src="/src/assets/images/regenerated_image_1777877445998.jpg" 
            alt="Kantor Kementerian" 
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



      {/* Tautan Cepat Section */}
      <section id="layanan-dan-data" className="bg-blue-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">Tautan Cepat</h3>
            <p className="text-slate-500 max-w-2xl mx-auto">Akses langsung ke berbagai layanan dan data administrasi kepegawaian.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceLink icon={<Users size={28} />} title="Data Kepegawaian" onClick={() => onServiceClick('Data Kepegawaian')} />
            <ServiceLink icon={<TrendingUp size={28} />} title="Data Kenaikan Gaji Berkala" onClick={() => onServiceClick('Data Kenaikan Gaji Berkala')} />
            <ServiceLink icon={<Award size={28} />} title="Data Kenaikan Pangkat" onClick={() => onServiceClick('Data Kenaikan Pangkat')} />
            <ServiceLink icon={<FolderArchive size={28} />} title="Arsip (Dosir) Kepegawaian" onClick={() => onServiceClick('Arsip (Dosir) Kepegawaian')} />
            <ServiceLink icon={<Briefcase size={28} />} title="Arsip Layanan" onClick={() => onServiceClick('Arsip Layanan')} />
            <ServiceLink icon={<ScrollText size={28} />} title="Produk Hukum" onClick={() => onServiceClick('Produk Hukum')} />
            <ServiceLink icon={<Banknote size={28} />} title="CARAKA" onClick={() => onServiceClick('CARAKA')} />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-blue-900 mb-6">Sistem Manajemen Arsip Digital</h3>
          <p className="text-slate-600 leading-relaxed mb-6 text-justify">
            SIMARTA (Sistem Manajemen Arsip Digital) hadir sebagai portal sarana pengelolaan dan penyimpanan dokumen kepegawaian secara digital yang bertujuan untuk meningkatkan efektivitas, efisiensi, dan transparansi administrasi di lingkungan Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur. Melalui arsip digital ini seluruh data dan dokumen pegawai dapat diakses dengan mudah, cepat, and terintegrasi sesuai kebutuhan Sumber Daya Manusia
          </p>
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
  const stats = [
    { label: "Total Pegawai", value: "71", icon: <Users size={20} />, color: "bg-blue-500" },
    { label: "Golongan IV", value: "10", icon: <Award size={20} />, color: "bg-amber-500" },
    { label: "Golongan III", value: "32", icon: <Briefcase size={20} />, color: "bg-emerald-500" },
    { label: "Golongan II", value: "29", icon: <FileText size={20} />, color: "bg-slate-500" },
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
          <p className="text-slate-500 mt-2">Sinkronisasi langsung dari Google Spreadsheet</p>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={() => window.open('https://docs.google.com/spreadsheets/d/1aC0iRr4zhUIVMFc_F8rxzumwyLId4GyNZ1igKVLabbE/edit?usp=sharing', '_blank')}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-100 flex items-center gap-2 hover:bg-blue-700 active:scale-95 transition-all text-sm"
          >
            <ExternalLink size={18} /> Buka Spreadsheet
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
    </motion.div>
  );
}


function DataPangkatView({ onBack }: { onBack: () => void }) {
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
          <p className="text-slate-500 mt-2">Sistem monitoring progres usulan kenaikan pangkat secara real-time</p>
        </div>
      </div>

      <div className="flex justify-center mb-12">
        <div 
          onClick={() => window.open('https://drive.google.com/drive/folders/1P-QqePQrgWJDUULMDLVPBWBc0SKMLJxW?usp=sharing', '_blank')}
          className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-300 transition-all cursor-pointer group flex flex-col items-center text-center max-w-md w-full"
        >
          <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
            <Folder size={48} />
          </div>
          <h3 className="text-2xl font-bold text-blue-900 mb-2">Kenaikan Pangkat</h3>
          <p className="text-slate-500">Akses data usulan kenaikan pangkat pegawai</p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-xl shadow-blue-900/5">
        <div className="p-12 text-center bg-slate-50/20">
          <p className="text-slate-400 font-medium">Informasi detail usulan kenaikan pangkat tersedia melalui folder di atas.</p>
        </div>
      </div>
    </motion.div>
  );
}

function DataKGBView({ onBack, isLoggedIn }: { onBack: () => void, isLoggedIn: boolean }) {
  const [viewLevel, setViewLevel] = useState<string>('main');
  const [navHistory, setNavHistory] = useState<string[]>([]);
  const [viewTitles, setViewTitles] = useState<Record<string, string>>({
    'main': 'Kenaikan Gaji Berkala',
    '2026': 'Kenaikan Gaji Berkala 2026',
    'maret-2026': 'Kenaikan Gaji Berkala Maret 2026'
  });

  const [customFolders, setCustomFolders] = useState<Record<string, { title: string, link: string }[]>>(() => {
    const saved = localStorage.getItem('kgb_custom_folders_v2');
    return saved ? JSON.parse(saved) : { main: [], '2026': [], 'maret-2026': [] };
  });
  const [isAddingFolder, setIsAddingFolder] = useState(false);
  const [newFolderTitle, setNewFolderTitle] = useState('');
  const [newFolderLink, setNewFolderLink] = useState('');

  const navigateTo = (levelId: string, title: string) => {
    setNavHistory(prev => [...prev, viewLevel]);
    setViewLevel(levelId);
    setViewTitles(prev => ({ ...prev, [levelId]: title }));
  };

  const handleBack = () => {
    if (navHistory.length > 0) {
      const newHistory = [...navHistory];
      const prevLevel = newHistory.pop()!;
      setNavHistory(newHistory);
      setViewLevel(prevLevel);
    } else if (viewLevel === 'maret-2026') setViewLevel('2026');
    else if (viewLevel === '2026') setViewLevel('main');
    else onBack();
  };

  const handleAddFolder = (e: FormEvent) => {
    e.preventDefault();
    if (!newFolderTitle) return;
    
    const currentLevelFolders = customFolders[viewLevel] || [];
    const updated = {
      ...customFolders,
      [viewLevel]: [...currentLevelFolders, { title: newFolderTitle, link: newFolderLink }]
    };
    
    setCustomFolders(updated);
    localStorage.setItem('kgb_custom_folders_v2', JSON.stringify(updated));
    
    setNewFolderTitle('');
    setNewFolderLink('');
    setIsAddingFolder(false);
  };

  const handleDeleteFolder = (level: string, index: number) => {
    const updated = {
      ...customFolders,
      [level]: customFolders[level].filter((_, i) => i !== index)
    };
    setCustomFolders(updated);
    localStorage.setItem('kgb_custom_folders_v2', JSON.stringify(updated));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <button onClick={handleBack} className="flex items-center gap-2 text-blue-600 font-semibold mb-4 hover:gap-3 transition-all">← Kembali { (viewLevel !== 'main' || navHistory.length > 0) ? 'ke Folder Sebelumnya' : 'ke Beranda'}</button>
          <h2 className="text-4xl font-extrabold text-blue-900 tracking-tight">
            {viewTitles[viewLevel] || 'Folder KGB'}
          </h2>
          <p className="text-slate-500 mt-2">
            {viewLevel === 'main' && 'Akses dokumen SK Kenaikan Gaji Berkala'}
            {viewLevel === '2026' && 'Akses folder monitoring tahun 2026'}
            {viewLevel === 'maret-2026' && 'Akses data spreadsheet monitoring Maret 2026'}
            {(!['main', '2026', 'maret-2026'].includes(viewLevel)) && 'Akses folder tambahan yang dikelola pengguna'}
          </p>
        </div>
        {isLoggedIn && (
          <button 
            onClick={() => setIsAddingFolder(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200"
          >
            <Plus size={20} /> Tambah {viewLevel === 'maret-2026' ? 'File' : 'Folder'}
          </button>
        )}
      </div>

      {isAddingFolder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-blue-900">Tambah {viewLevel === 'maret-2026' ? 'File' : 'Folder'} Baru</h3>
              <button onClick={() => setIsAddingFolder(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAddFolder} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Judul</label>
                <input 
                  type="text" 
                  autoFocus
                  required
                  value={newFolderTitle}
                  onChange={(e) => setNewFolderTitle(e.target.value)}
                  placeholder={viewLevel === 'maret-2026' ? "Contoh: Spreadsheet April" : "Contoh: KGB 2027"}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Link (Opsional)</label>
                <input 
                  type="url" 
                  value={newFolderLink}
                  onChange={(e) => setNewFolderLink(e.target.value)}
                  placeholder="https://docs.google.com/..."
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all font-medium"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 transition-all"
              >
                Simpan
              </button>
            </form>
          </motion.div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
        {viewLevel === 'main' && (
          <>
            <div 
              onClick={() => setViewLevel('2026')}
              className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-300 transition-all cursor-pointer group flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Folder size={48} />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-2">Kenaikan Gaji Berkala</h3>
            </div>

            <div 
              onClick={() => window.open('https://drive.google.com/drive/folders/1vAIKySSCeaPdULdjYGwboOHYHOof6fBi?usp=sharing', '_blank')}
              className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-300 transition-all cursor-pointer group flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 bg-amber-50 text-amber-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-amber-600 group-hover:text-white transition-all">
                <FolderArchive size={48} />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-2">SK Kenaikan Gaji Berkala</h3>
            </div>
          </>
        )}

        {viewLevel === '2026' && (
          <div 
            onClick={() => setViewLevel('maret-2026')}
            className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-300 transition-all cursor-pointer group flex flex-col items-center text-center"
          >
            <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <Folder size={48} />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-2">Kenaikan Gaji Berkala 2026</h3>
          </div>
        )}

        {viewLevel === 'maret-2026' && (
          <div 
            onClick={() => window.open('https://docs.google.com/spreadsheets/d/1FO_D6-8TFErScdaiBFch-he8YuV4dvFw/edit?usp=sharing&ouid=115096369074911297242&rtpof=true&sd=true', '_blank')}
            className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-300 transition-all cursor-pointer group flex flex-col items-center text-center"
          >
            <div className="w-24 h-24 bg-green-50 text-green-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-all">
              <FileSpreadsheet size={48} />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-2">Kenaikan Gaji Berkala Maret 2026</h3>
          </div>
        )}

        {(customFolders[viewLevel] || []).map((folder, index) => (
          <div 
            key={`${viewLevel}-${index}`}
            className="relative group h-full"
          >
            <div 
              onClick={() => {
                if (folder.link) {
                  window.open(folder.link, '_blank');
                } else {
                  navigateTo(`${viewLevel}-${folder.title.toLowerCase().replace(/\s+/g, '-')}`, folder.title);
                }
              }}
              className={`bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-300 transition-all cursor-pointer flex flex-col items-center text-center h-full`}
            >
              <div className={`w-24 h-24 ${viewLevel === 'maret-2026' ? 'bg-green-50 text-green-600' : 'bg-indigo-50 text-indigo-600'} rounded-[2rem] flex items-center justify-center mb-6 group-hover:text-white transition-all ${viewLevel === 'maret-2026' ? 'group-hover:bg-green-600' : 'group-hover:bg-indigo-600'}`}>
                {folder.link ? (viewLevel === 'maret-2026' ? <FileSpreadsheet size={48} /> : <FileText size={48} />) : <Folder size={48} />}
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-2">{folder.title}</h3>
              <p className="text-slate-500">{folder.link ? 'Buka Link' : 'Buka Folder'}</p>
            </div>
            {isLoggedIn && (
              <button 
                onClick={(e) => { e.stopPropagation(); handleDeleteFolder(viewLevel, index); }}
                className="absolute top-6 right-6 p-3 bg-red-50 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                title="Hapus"
              >
                <Trash2 size={20} />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-xl shadow-blue-900/5">
        <div className="p-12 text-center bg-slate-50/20">
          <p className="text-slate-400 font-medium">Informasi detail dan unduhan file tersedia melalui folder di atas.</p>
        </div>
      </div>
    </motion.div>
  );
}

function ArsipLayananView({ onBack, isLoggedIn }: { onBack: () => void, isLoggedIn: boolean }) {
  const [customLayanan, setCustomLayanan] = useState<{ title: string, link: string }[]>(() => {
    const saved = localStorage.getItem('custom_layanan');
    return saved ? JSON.parse(saved) : [];
  });
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newLink, setNewLink] = useState('');

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    
    const updated = [...customLayanan, { title: newTitle, link: newLink }];
    setCustomLayanan(updated);
    localStorage.setItem('custom_layanan', JSON.stringify(updated));
    
    setNewTitle('');
    setNewLink('');
    setIsAdding(false);
  };

  const handleDelete = (index: number) => {
    const updated = customLayanan.filter((_, i) => i !== index);
    setCustomLayanan(updated);
    localStorage.setItem('custom_layanan', JSON.stringify(updated));
  };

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
          <h2 className="text-4xl font-extrabold text-blue-900 tracking-tight">Arsip Layanan</h2>
          <p className="text-slate-500 mt-2">Pusat penyimpanan digital untuk seluruh berkas layanan kepegawaian</p>
        </div>
        {isLoggedIn && (
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200"
          >
            <Plus size={20} /> Tambah Layanan
          </button>
        )}
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-blue-900">Tambah Layanan Baru</h3>
              <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Judul Layanan</label>
                <input 
                  type="text" 
                  autoFocus
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: Layanan Cuti"
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Link Layanan (Opsional)</label>
                <input 
                  type="url" 
                  value={newLink}
                  onChange={(e) => setNewLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all font-medium"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 transition-all"
              >
                Simpan
              </button>
            </form>
          </motion.div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        <div 
          onClick={() => window.open('https://siperian2.github.io/SiPerian/', '_blank')}
          className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-300 transition-all cursor-pointer group flex flex-col items-center text-center h-full"
        >
          <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
            <BookOpen size={48} />
          </div>
          <h3 className="text-2xl font-bold text-blue-900 mb-2">Akses Arsip Layanan</h3>
          <p className="text-slate-500 text-sm">Klik untuk membuka portal arsip layanan Sistem Permohonan Praktik Kerja dan Penelitian</p>
        </div>

        {customLayanan.map((item, index) => (
          <div 
            key={index}
            className="relative group h-full"
          >
            <div 
              onClick={() => item.link && window.open(item.link, '_blank')}
              className={`bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-300 transition-all flex flex-col items-center text-center h-full ${item.link ? 'cursor-pointer' : 'cursor-default'}`}
            >
              <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <Folder size={48} />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-2">{item.title}</h3>
              <p className="text-slate-500 text-sm">Layanan ditambahkan pengguna</p>
            </div>
            {isLoggedIn && (
              <button 
                onClick={(e) => { e.stopPropagation(); handleDelete(index); }}
                className="absolute top-6 right-6 p-3 bg-red-50 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                title="Hapus"
              >
                <Trash2 size={20} />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-xl shadow-blue-900/5">
        <div className="p-12 text-center bg-slate-50/20">
          <p className="text-slate-400 font-medium">Akses arsip digital layanan kepegawaian melalui folder di atas.</p>
        </div>
      </div>
    </motion.div>
  );
}

function ProdukHukumView({ onBack, isLoggedIn }: { onBack: () => void, isLoggedIn: boolean }) {
  const [selectedDoc, setSelectedDoc] = useState<any | null>(null);
  const [customLegal, setCustomLegal] = useState<{ 
    title: string, 
    link?: string, 
    fileData?: string, 
    fileName?: string 
  }[]>(() => {
    const saved = localStorage.getItem('custom_legal_docs_v2');
    const bknDefault = {
      title: "Peraturan BKN",
      link: "https://www.bkn.go.id/regulasi-categories/peraturan-bkn/"
    };
    const uuAsnDefault = {
      title: "Undang-Undang No. 20 Tahun 2023 tentang ASN",
      content: UNDANG_UNDANG_ASN_2023
    };
    
    if (saved) {
      const parsed = JSON.parse(saved);
      // Ensure defaults are present
      const filtered = parsed.filter((item: any) => item.title !== bknDefault.title && item.title !== uuAsnDefault.title);
      return [bknDefault, uuAsnDefault, ...filtered];
    }
    return [bknDefault, uuAsnDefault];
  });
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newLink, setNewLink] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    
    const resetForm = () => {
      setNewTitle('');
      setNewLink('');
      setSelectedFile(null);
      setIsAdding(false);
    };

    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const fileData = event.target?.result as string;
        const updated = [
          ...customLegal, 
          { 
            title: newTitle, 
            link: newLink, 
            fileData, 
            fileName: selectedFile.name 
          }
        ];
        setCustomLegal(updated);
        localStorage.setItem('custom_legal_docs_v2', JSON.stringify(updated));
        resetForm();
      };
      reader.readAsDataURL(selectedFile);
    } else {
      const updated = [...customLegal, { title: newTitle, link: newLink }];
      setCustomLegal(updated);
      localStorage.setItem('custom_legal_docs_v2', JSON.stringify(updated));
      resetForm();
    }
  };

  const handleDelete = (index: number) => {
    const updated = customLegal.filter((_, i) => i !== index);
    setCustomLegal(updated);
    localStorage.setItem('custom_legal_docs_v2', JSON.stringify(updated));
  };

  const handleDownload = (item: { title: string, link?: string, fileData?: string, fileName?: string, content?: string }) => {
    if (item.fileData) {
      const link = document.createElement("a");
      link.href = item.fileData;
      link.download = item.fileName || `${item.title.replace(/\s+/g, '_')}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    
    if (item.content) {
      const doc = new jsPDF();
      const splitContent = doc.splitTextToSize(item.content, 180);
      doc.setFontSize(12);
      
      let y = 20;
      splitContent.forEach((line: string) => {
        if (y > 280) {
          doc.addPage();
          y = 20;
        }
        doc.text(line, 15, y);
        y += 7;
      });
      
      doc.save(`${item.title.replace(/\s+/g, '_')}.pdf`);
      return;
    }
    
    if (item.link) {
      window.open(item.link, '_blank');
      return;
    }

    const element = document.createElement("a");
    const content = `Konten untuk ${item.title} sedang disiapkan.`;
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${item.title.replace(/\s+/g, '_')}.pdf`;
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
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-blue-900">Produk Hukum</h2>
          <p className="text-slate-500">Akses ke berbagai regulasi, surat keputusan, dan pedoman teknis kepegawaian</p>
        </div>
        {isLoggedIn && (
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200"
          >
            <Plus size={20} /> Tambah Dokumen
          </button>
        )}
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-blue-900">Tambah Dokumen Hukum</h3>
              <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Judul Dokumen</label>
                <input 
                  type="text" 
                  autoFocus
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: UU ASN 2023"
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Link Dokumen (Opsional)</label>
                <input 
                  type="url" 
                  value={newLink}
                  onChange={(e) => setNewLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Upload PDF (Opsional)</label>
                <input 
                  type="file" 
                  accept="application/pdf"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all font-medium text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 transition-all"
              >
                Simpan
              </button>
            </form>
          </motion.div>
        </div>
      )}
      
      <div className="grid gap-4">
        {customLegal.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
            <ScrollText className="mx-auto text-slate-300 mb-4" size={64} />
            <h3 className="text-xl font-bold text-slate-400">Belum ada dokumen hukum</h3>
            <p className="text-slate-400">Klik "Tambah Dokumen" untuk mulai mengelola produk hukum.</p>
          </div>
        ) : (
          customLegal.map((item, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between hover:shadow-lg hover:border-blue-200 transition-all group relative">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <ScrollText className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{item.title}</h3>
                  <p className="text-xs text-slate-400">
                    {item.fileData ? `PDF • ${item.fileName}` : item.link ? 'Tautan Eksternal' : 'Dokumen Digital'}
                  </p>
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
                  {item.fileData ? 'Unduh PDF' : item.link ? 'Buka Link' : 'Unduh'}
                </button>
                {isLoggedIn && (
                  <button 
                    onClick={() => handleDelete(i)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    title="Hapus"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Document View Modal */}
      <AnimatePresence>
        {selectedDoc && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2.5rem] w-full max-w-5xl h-[85vh] shadow-2xl relative flex flex-col overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                    <ScrollText className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-blue-900 truncate max-w-md">{typeof selectedDoc === 'string' ? selectedDoc : selectedDoc.title}</h3>
                    <p className="text-xs text-slate-500">Pratinjau Dokumen Digital</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedDoc(null)}
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="flex-1 bg-slate-50 relative overflow-hidden">
                {typeof selectedDoc !== 'string' && selectedDoc.link ? (
                  <div className="w-full h-full flex flex-col">
                    <div className="p-3 bg-white border-b border-slate-100 flex justify-between items-center text-[10px] sm:text-xs text-slate-500">
                      <span className="flex items-center gap-2 overflow-hidden truncate mr-4">
                         <ExternalLink size={14} /> {selectedDoc.link}
                      </span>
                      <button 
                        onClick={() => window.open(selectedDoc.link, '_blank')}
                        className="text-blue-600 font-bold hover:underline shrink-0"
                      >
                        Buka di Tab Baru
                      </button>
                    </div>
                    <iframe 
                      src={selectedDoc.link} 
                      className="flex-1 w-full border-none bg-white"
                      title="Website Preview"
                    />
                    {/* Fallback overlay for blocked iframes (e.g. X-Frame-Options) */}
                    {!selectedDoc.link.includes('google.com') && (
                      <div className="absolute inset-x-0 bottom-0 top-12 flex items-center justify-center bg-slate-50/30 p-8 text-center pointer-events-none">
                        <div className="max-w-sm pointer-events-auto bg-white/95 backdrop-blur p-6 rounded-2xl shadow-xl border border-slate-100">
                          <p className="text-slate-600 mb-4 text-sm font-medium">Beberapa situs membatasi tampilan langsung. Klik tombol di bawah jika tidak muncul.</p>
                          <button 
                            onClick={() => window.open(selectedDoc.link, '_blank')}
                            className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all"
                          >
                            <ExternalLink size={18} />
                            Buka Website Sekarang
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : typeof selectedDoc !== 'string' && selectedDoc.fileData ? (
                  <iframe 
                    src={selectedDoc.fileData} 
                    className="w-full h-full border-none bg-white"
                    title="PDF Preview"
                  />
                ) : typeof selectedDoc !== 'string' && selectedDoc.content ? (
                  <div className="w-full h-full overflow-y-auto bg-white p-12">
                    <div className="max-w-3xl mx-auto prose prose-blue prose-sm text-slate-700 whitespace-pre-wrap font-serif">
                      {selectedDoc.content}
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-12 text-center bg-slate-100">
                    <div className="max-w-md bg-white p-12 rounded-[2rem] shadow-sm border border-slate-200">
                      <div className="w-20 h-20 rounded-[1.5rem] bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-6">
                        <ScrollText size={40} />
                      </div>
                      <h4 className="text-xl font-bold text-blue-900 mb-2">Konten Sedang Menunggu</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        Arsip digital untuk <strong>{typeof selectedDoc === 'string' ? selectedDoc : selectedDoc.title}</strong> sedang dalam tahap integrasi oleh tim administrator.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white">
                <button 
                  onClick={() => setSelectedDoc(null)}
                  className="px-6 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Tutup
                </button>
                <button 
                  onClick={() => handleDownload(typeof selectedDoc === 'string' ? { title: selectedDoc } : selectedDoc)}
                  className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
                >
                  <Upload size={18} className="rotate-180" />
                  Unduh Dokumen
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
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <button onClick={onBack} className="flex items-center gap-2 text-blue-600 font-semibold mb-4 hover:gap-3 transition-all">← Kembali ke Beranda</button>
        <h2 className="text-4xl font-extrabold text-blue-900 tracking-tight">CARAKA</h2>
        <p className="text-slate-500 mt-2">Sistem Catatan Atas Laporan Harta Kekayaan Aparatur Sipil Negara (ASN)</p>
      </div>
      
      <div className="max-w-xl mx-auto mb-12">
        {/* Bagian Layanan (Kertas) */}
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-300 transition-all group">
          <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
            <FileText size={48} />
          </div>
          <h3 className="text-2xl font-bold text-blue-900 mb-2">Layanan CARAKA</h3>
          <p className="text-slate-500 mb-8">Akses portal layanan pelaporan harta kekayaan ASN melalui sistem CARAKA.</p>
          <button 
            onClick={() => window.open('https://caraka.kemenimipas.go.id/login', '_blank')}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
          >
            Masuk ke Portal Layanan
            <ExternalLink size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ArchivesView({ onBack, isLoggedIn }: { onBack: () => void, isLoggedIn: boolean }) {
  const [viewLevel, setViewLevel] = useState<string>('main');
  const [navHistory, setNavHistory] = useState<string[]>([]);
  const [viewTitles, setViewTitles] = useState<Record<string, string>>({
    'main': 'Arsip (Dosir) Kepegawaian'
  });

  const [customFolders, setCustomFolders] = useState<Record<string, { 
    title: string, 
    link?: string, 
    fileData?: string, 
    fileName?: string 
  }[]>>(() => {
    const saved = localStorage.getItem('custom_archives_v3');
    return saved ? JSON.parse(saved) : { 'main': [] };
  });
  
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newLink, setNewLink] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const navigateTo = (levelId: string, title: string) => {
    setNavHistory(prev => [...prev, viewLevel]);
    setViewLevel(levelId);
    setViewTitles(prev => ({ ...prev, [levelId]: title }));
  };

  const handleBack = () => {
    if (navHistory.length > 0) {
      const newHistory = [...navHistory];
      const prevLevel = newHistory.pop()!;
      setNavHistory(newHistory);
      setViewLevel(prevLevel);
    } else {
      onBack();
    }
  };

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    
    const resetForm = () => {
      setNewTitle('');
      setNewLink('');
      setSelectedFile(null);
      setIsAdding(false);
    };

    const addToStorage = (item: any) => {
      const updated = {
        ...customFolders,
        [viewLevel]: [...(customFolders[viewLevel] || []), item]
      };
      setCustomFolders(updated);
      localStorage.setItem('custom_archives_v3', JSON.stringify(updated));
      resetForm();
    };

    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const fileData = event.target?.result as string;
        addToStorage({ 
          title: newTitle, 
          link: newLink, 
          fileData, 
          fileName: selectedFile.name 
        });
      };
      reader.readAsDataURL(selectedFile);
    } else {
      addToStorage({ title: newTitle, link: newLink });
    }
  };

  const handleDelete = (index: number) => {
    const currentFolders = customFolders[viewLevel] || [];
    const updated = {
      ...customFolders,
      [viewLevel]: currentFolders.filter((_, i) => i !== index)
    };
    setCustomFolders(updated);
    localStorage.setItem('custom_archives_v3', JSON.stringify(updated));
  };

  const currentLevelFolders = customFolders[viewLevel] || [];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <button 
            onClick={handleBack}
            className="flex items-center gap-2 text-blue-600 font-semibold mb-4 hover:gap-3 transition-all"
          >
            ← Kembali {navHistory.length > 0 ? 'ke Folder Sebelumnya' : 'ke Beranda'}
          </button>
          <h2 className="text-4xl font-extrabold text-blue-900 tracking-tight">{viewTitles[viewLevel]}</h2>
          <p className="text-slate-500 mt-2">
            {viewLevel === 'main' ? 'Pusat penyimpanan digital untuk seluruh berkas dosir kepegawaian' : `Menjelajahi isi folder ${viewTitles[viewLevel]}`}
          </p>
        </div>
        {isLoggedIn && (
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-200"
          >
            <Plus size={20} /> Tambah Folder
          </button>
        )}
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-blue-900">Tambah Folder Baru</h3>
              <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Judul Folder</label>
                <input 
                  type="text" 
                  autoFocus
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: Ijazah & Sertifikat"
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Link (Opsional)</label>
                <input 
                  type="url" 
                  value={newLink}
                  onChange={(e) => setNewLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Upload File (Opsional)</label>
                <input 
                  type="file" 
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all font-medium text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 transition-all"
              >
                Simpan
              </button>
            </form>
          </motion.div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {/* Main Google Drive Link - Only show on main level */}
        {viewLevel === 'main' && (
          <div 
            onClick={() => window.open('https://drive.google.com/drive/folders/16R9wR96X-v2LaZzbFraWRUOLwHAq8I12?usp=sharing', '_blank')}
            className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-indigo-900/5 hover:border-indigo-300 transition-all cursor-pointer group flex flex-col items-center text-center h-full"
          >
            <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
              <FolderArchive size={48} />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-2">Akses Dosir Kepegawaian</h3>
            <p className="text-slate-500 text-sm">Klik untuk membuka folder Google Drive Dosir Kepegawaian Utama</p>
          </div>
        )}

        {/* Custom Folders */}
        {currentLevelFolders.map((folder, index) => (
          <div 
            key={`${viewLevel}-${index}`}
            className="relative group h-full"
          >
            <div 
              onClick={() => {
                if (folder.fileData) {
                  const link = document.createElement("a");
                  link.href = folder.fileData;
                  link.download = folder.fileName || `${folder.title.replace(/\s+/g, '_')}`;
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                } else if (folder.link) {
                  window.open(folder.link, '_blank');
                } else {
                  // Enter folder if no file/link
                  navigateTo(`${viewLevel}-${folder.title.toLowerCase().replace(/\s+/g, '-')}`, folder.title);
                }
              }}
              className={`bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-indigo-900/5 hover:border-indigo-300 transition-all cursor-pointer flex flex-col items-center text-center h-full`}
            >
              <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                {folder.fileData ? <FileText size={48} /> : (folder.link ? <ExternalLink size={48} /> : <Folder size={48} />)}
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-2">{folder.title}</h3>
              <p className="text-slate-500 text-sm">
                {folder.fileData ? `File: ${folder.fileName}` : folder.link ? 'Tautan Eksternal' : 'Klik untuk Buka Folder'}
              </p>
            </div>
            {isLoggedIn && (
              <button 
                onClick={(e) => { e.stopPropagation(); handleDelete(index); }}
                className="absolute top-6 right-6 p-3 bg-red-50 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                title="Hapus"
              >
                <Trash2 size={20} />
              </button>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}


