import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Reorder } from 'motion/react';
import { 
  Play, 
  BookOpen, 
  LogOut, 
  Lock, 
  CheckCircle2, 
  ChevronRight, 
  Info,
  Atom,
  ArrowLeft,
  ArrowUp,
  RotateCcw,
  HelpCircle,
  Plus,
  Minus,
  ArrowRight,
  ArrowDown,
  Target,
  PlusCircle,
  AlertCircle,
  Hash,
  ChevronUp,
  ChevronDown,
  Rocket,
  Magnet,
  Zap,
  Users,
  User,
  GraduationCap,
  ShieldCheck,
  ClipboardList,
  Search,
  Trash2
} from 'lucide-react';
import { elements, getBohrConfig, getQuantumConfig } from './utils/chemistry';

// --- Role Based Components ---

const RoleSelection = ({ onSelect, onBack }: any) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#020617] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(30,58,138,0.2)_0%,transparent_50%)]" />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 max-w-2xl w-full rounded-[60px] p-12 text-center relative z-10 shadow-2xl"
      >
        <button onClick={onBack} className="absolute top-8 left-8 text-slate-500 hover:text-white transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-4xl font-black mb-12 text-white italic uppercase tracking-tighter">Pilih Peran Anda</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <button 
            onClick={() => onSelect('student')}
            className="group p-8 bg-white/5 rounded-[40px] border border-white/10 hover:bg-blue-600/20 hover:border-blue-500/50 transition-all text-center space-y-4"
          >
            <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">
              <GraduationCap size={40} className="text-white" />
            </div>
            <h3 className="text-xl font-black text-white uppercase italic">Siswa</h3>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Mulai Belajar & Eksplorasi</p>
            <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest mt-2 italic">Harus mengisi nama & kelas</p>
          </button>
          <button 
            onClick={() => onSelect('teacher')}
            className="group p-8 bg-white/5 rounded-[40px] border border-white/10 hover:bg-purple-600/20 hover:border-purple-500/50 transition-all text-center space-y-4"
          >
            <div className="w-20 h-20 bg-purple-600 rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-purple-600/20 group-hover:scale-110 transition-transform">
              <ShieldCheck size={40} className="text-white" />
            </div>
            <h3 className="text-xl font-black text-white uppercase italic">Guru</h3>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Pantau Progres Siswa</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const StudentForm = ({ onSubmit }: any) => {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#020617] relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 max-w-md w-full rounded-[60px] p-12 relative z-10 shadow-2xl"
      >
        <h2 className="text-3xl font-black mb-8 text-white italic uppercase tracking-tighter text-center">Data Diri Siswa</h2>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Nama Lengkap</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masukkan nama anda..."
              className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Kelas</label>
            <input 
              type="text" 
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="Contoh: X MIPA 1"
              className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-all"
            />
          </div>
          <button 
            disabled={!name || !className}
            onClick={() => onSubmit({ name, class: className })}
            className="w-full py-5 bg-blue-600 text-white rounded-[32px] font-black uppercase tracking-widest italic shadow-xl shadow-blue-600/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-20 disabled:scale-100"
          >
            Masuk ke Misi
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const TeacherLogin = ({ onLogin, onBack }: any) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = () => {
    if (password === '162003') {
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#020617] relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 max-w-md w-full rounded-[60px] p-12 relative z-10 shadow-2xl"
      >
        <button onClick={onBack} className="absolute top-8 left-8 text-slate-500 hover:text-white transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-3xl font-black mb-8 text-white italic uppercase tracking-tighter text-center">Akses Guru</h2>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Kata Sandi</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              className={`w-full px-6 py-4 bg-white/5 border rounded-2xl text-white placeholder:text-slate-600 focus:outline-none transition-all text-center text-2xl tracking-widest ${error ? 'border-red-500 animate-shake' : 'border-white/10 focus:border-purple-500/50'}`}
            />
          </div>
          <button 
            onClick={handleSubmit}
            className="w-full py-5 bg-purple-600 text-white rounded-[32px] font-black uppercase tracking-widest italic shadow-xl shadow-purple-600/30 hover:scale-[1.02] active:scale-95 transition-all"
          >
            Masuk Dashboard
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const TeacherDashboard = ({ onBack }: any) => {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [resetStatus, setResetStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleReset = async () => {
    setIsResetting(true);
    setResetStatus('idle');
    try {
      const res = await fetch('/api/results?password=162003', { method: 'DELETE' });
      if (res.ok) {
        setResults([]);
        setResetStatus('success');
        setTimeout(() => {
          setShowConfirmReset(false);
          setResetStatus('idle');
        }, 2000);
      } else {
        setResetStatus('error');
      }
    } catch (err) {
      console.error(err);
      setResetStatus('error');
    } finally {
      setIsResetting(false);
    }
  };

  const handleDeleteRow = async (id: number) => {
    try {
      const res = await fetch(`/api/results/${id}?password=162003`, { method: 'DELETE' });
      if (res.ok) {
        setResults(prev => prev.filter(r => r.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetch('/api/results?password=162003')
      .then(res => res.json())
      .then(data => {
        setResults(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] p-8 md:p-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.1)_0%,transparent_70%)]" />
      
      <div className="max-w-6xl mx-auto relative z-10 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <button onClick={onBack} className="p-4 bg-white/5 rounded-2xl border border-white/10 text-white hover:bg-white/10 transition-all">
              <ArrowLeft size={24} />
            </button>
            <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter">Dashboard Guru</h2>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowConfirmReset(true)} 
              className="flex items-center gap-2 px-6 py-3 bg-red-600/10 text-red-400 rounded-2xl border border-red-500/20 hover:bg-red-600/20 transition-all font-black uppercase tracking-widest text-[10px]"
            >
              <Trash2 size={16} /> Reset Data
            </button>
            <div className="flex items-center gap-4 bg-white/5 px-6 py-3 rounded-2xl border border-white/10">
              <Users className="text-purple-400" size={20} />
              <span className="text-white font-black uppercase tracking-widest text-xs">{results.length} Siswa Terdata</span>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl rounded-[40px] border border-white/10 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Nama Siswa</th>
                  <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Kelas</th>
                  <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Level</th>
                  <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Skor</th>
                  <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Refleksi</th>
                  <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Waktu</th>
                  <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="px-8 py-20 text-center">
                      <div className="flex flex-col items-center gap-4">
                        <RotateCcw className="text-purple-500 animate-spin" size={32} />
                        <p className="text-slate-500 font-black uppercase tracking-widest text-xs">Memuat Data...</p>
                      </div>
                    </td>
                  </tr>
                ) : results.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-8 py-20 text-center">
                      <p className="text-slate-500 font-black uppercase tracking-widest text-xs italic">Belum ada data pengerjaan siswa.</p>
                    </td>
                  </tr>
                ) : (
                  results.map((res) => (
                    <tr key={res.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-8 py-6">
                        <p className="text-white font-black uppercase italic tracking-tight">{res.name}</p>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-slate-400 font-bold text-xs uppercase">{res.class}</p>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-[10px] font-black uppercase">Level {res.level}</span>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <p className="text-white font-black text-lg">{res.score}</p>
                      </td>
                      <td className="px-8 py-6 max-w-xs">
                        <p className="text-slate-400 text-xs italic line-clamp-2">{res.reflection || '-'}</p>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-slate-500 text-[10px] font-medium">{new Date(res.timestamp).toLocaleString('id-ID')}</p>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <button 
                          onClick={() => handleDeleteRow(res.id)}
                          className="p-2 bg-red-500/10 text-red-500 rounded-lg border border-red-500/20 hover:bg-red-500 hover:text-white transition-all"
                          title="Hapus Data"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Custom Confirmation Modal */}
        <AnimatePresence>
          {showConfirmReset && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                onClick={() => !isResetting && setShowConfirmReset(false)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
              />
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-md bg-slate-900 border border-white/10 rounded-[40px] p-10 shadow-2xl space-y-8"
              >
                <div className="w-20 h-20 bg-red-500/20 rounded-3xl flex items-center justify-center mx-auto">
                  <Trash2 className="text-red-500" size={40} />
                </div>
                
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">Konfirmasi Reset</h3>
                  <p className="text-slate-400 font-medium">
                    Apakah Anda yakin ingin menghapus semua data pengerjaan siswa? Tindakan ini tidak dapat dibatalkan.
                  </p>
                </div>

                {resetStatus === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-green-500/10 border border-green-500/50 rounded-2xl text-green-400 text-center font-bold uppercase tracking-widest text-xs"
                  >
                    Data Berhasil Dihapus!
                  </motion.div>
                ) : resetStatus === 'error' ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-500/10 border border-red-500/50 rounded-2xl text-red-400 text-center font-bold uppercase tracking-widest text-xs"
                  >
                    Gagal Menghapus Data.
                  </motion.div>
                ) : null}

                <div className="flex gap-4">
                  <button 
                    disabled={isResetting}
                    onClick={() => setShowConfirmReset(false)}
                    className="flex-1 py-4 bg-white/5 text-slate-400 rounded-2xl font-black uppercase tracking-widest text-xs border border-white/10 hover:bg-white/10 transition-all disabled:opacity-50"
                  >
                    Batal
                  </button>
                  <button 
                    disabled={isResetting}
                    onClick={handleReset}
                    className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-red-600/20 hover:bg-red-500 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isResetting ? <RotateCcw className="animate-spin" size={16} /> : null}
                    {isResetting ? 'Memproses...' : 'Ya, Hapus'}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const ReflectionModal = ({ level, onComplete, key }: { level: number, onComplete: (reflection: string) => void, key?: string }) => {
  const [reflection, setReflection] = useState('');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl">
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-[#020617] border border-white/10 max-w-xl w-full rounded-[60px] p-12 relative shadow-2xl text-center space-y-8">
        <div className="w-20 h-20 bg-orange-600 rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-orange-600/20">
          <ClipboardList size={40} className="text-white" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">Refleksi Misi {level}</h2>
          <p className="text-slate-400 font-medium uppercase tracking-widest text-[10px]">Apa yang kamu pelajari dari misi ini?</p>
        </div>
        <textarea 
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="Tuliskan pemahamanmu di sini..."
          className="w-full h-40 px-6 py-4 bg-white/5 border border-white/10 rounded-3xl text-white placeholder:text-slate-600 focus:outline-none focus:border-orange-500/50 transition-all resize-none italic"
        />
        <button 
          disabled={!reflection}
          onClick={() => onComplete(reflection)}
          className="w-full py-5 bg-orange-600 text-white rounded-[32px] font-black uppercase tracking-widest italic shadow-xl shadow-orange-600/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-20"
        >
          Simpan & Lanjutkan
        </button>
      </motion.div>
    </motion.div>
  );
};

// --- Helpers ---

const recordResult = async (data: { name: string, class: string, level: number, score: number, reflection: string }) => {
  try {
    await fetch('/api/results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  } catch (err) {
    console.error('Failed to record result:', err);
  }
};

// --- Main Components ---

const LandingPage = ({ onStart, onShowInstructions }: any) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#020617] relative overflow-hidden">
      {/* Cosmic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(30,58,138,0.2)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30" />
        
        {/* Animated Grid */}
        <div 
          className="absolute inset-0 opacity-10" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} 
        />

        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-2xl"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 2 === 0 ? 'rgba(59,130,246,0.1)' : 'rgba(168,85,247,0.1)',
            }}
            animate={{
              y: [0, Math.random() * 200 - 100],
              x: [0, Math.random() * 200 - 100],
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="fixed top-8 right-8 z-50">
        <button 
          onClick={onShowInstructions} 
          className="p-4 bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl text-white hover:bg-white/10 transition-all group flex items-center justify-center font-black uppercase tracking-widest text-xs italic"
        >
          <BookOpen size={20} className="text-blue-400" />
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 max-w-4xl w-full rounded-[60px] p-16 text-center relative z-10 shadow-2xl"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="inline-block mb-8 relative"
        >
          <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
          <Atom size={100} className="text-blue-400 relative z-10" />
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight uppercase italic tracking-tighter">
          Eksplorasi Sistem Periodik Unsur
        </h1>
        <p className="text-xl text-slate-400 mb-12 font-bold uppercase tracking-[0.3em] italic">
          Dari Struktur Atom ke Sifat Keperiodikan
        </p>

        <div className="flex justify-center">
          <button onClick={onStart} className="px-12 py-6 bg-blue-600 text-white rounded-[32px] font-black text-xl flex items-center gap-4 shadow-xl shadow-blue-600/40 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest italic">
            <Play fill="currentColor" size={28} /> Mulai Petualangan
          </button>
        </div>
      </motion.div>

      <div className="mt-12 max-w-6xl w-full grid grid-cols-1 md:grid-cols-5 gap-4">
        {[
          { 
            name: "Dalton", 
            desc: "Bola Pejal", 
            color: "bg-slate-500",
            animation: (
              <motion.div 
                animate={{ scale: [1, 1.1, 1], x: [0, 2, -2, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-12 h-12 bg-slate-500 rounded-full mx-auto mb-2 shadow-inner" 
              />
            )
          },
          { 
            name: "Thomson", 
            desc: "Roti Kismis", 
            color: "bg-yellow-400",
            animation: (
              <div className="w-12 h-12 bg-yellow-400 rounded-full mx-auto mb-2 relative overflow-hidden shadow-inner">
                {[...Array(6)].map((_, i) => (
                  <motion.div 
                    key={i} 
                    animate={{ x: [0, Math.random()*4-2, 0], y: [0, Math.random()*4-2, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                    className="absolute w-2 h-2 bg-slate-800 rounded-full" 
                    style={{ top: `${20+Math.random()*60}%`, left: `${20+Math.random()*60}%` }} 
                  />
                ))}
              </div>
            )
          },
          { 
            name: "Rutherford", 
            desc: "Inti Atom", 
            color: "bg-orange-400",
            animation: (
              <div className="w-12 h-12 mx-auto mb-2 relative flex items-center justify-center">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-3 h-3 bg-red-600 rounded-full z-10" 
                />
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute w-10 h-4 border border-slate-400 rounded-full" 
                />
                <motion.div 
                  animate={{ rotate: -360 }} 
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                  className="absolute w-4 h-10 border border-slate-400 rounded-full" 
                />
              </div>
            )
          },
          { 
            name: "Bohr", 
            desc: "Lintasan Orbit", 
            color: "bg-blue-400",
            animation: (
              <div className="w-12 h-12 mx-auto mb-2 relative flex items-center justify-center">
                <div className="w-2 h-2 bg-red-500 rounded-full" />
                <div className="absolute w-6 h-6 border border-blue-300 rounded-full" />
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute w-10 h-10 border border-blue-300 rounded-full"
                >
                  <div className="absolute top-0 left-1/2 -ml-1 w-2 h-2 bg-blue-500 rounded-full" />
                </motion.div>
              </div>
            )
          },
          { 
            name: "Mek. Kuantum", 
            desc: "Awan Elektron", 
            color: "bg-purple-400",
            animation: (
              <div className="w-12 h-12 mx-auto mb-2 relative flex items-center justify-center">
                <div className="w-2 h-2 bg-red-500 rounded-full z-10" />
                <motion.div 
                  animate={{ 
                    scale: [1, 1.4, 1.2, 1.5, 1],
                    opacity: [0.2, 0.5, 0.3, 0.6, 0.2],
                    rotate: [0, 90, 180, 270, 360]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute w-12 h-12 bg-purple-400/40 blur-lg rounded-full"
                />
                <motion.div 
                  animate={{ 
                    scale: [1.2, 1, 1.3, 1.1, 1.2],
                    opacity: [0.1, 0.4, 0.2, 0.5, 0.1],
                    rotate: [360, 270, 180, 90, 0]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute w-10 h-10 bg-blue-400/30 blur-md rounded-full"
                />
              </div>
            )
          },
        ].map((model, i) => (
          <motion.div
            key={model.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-4 rounded-2xl text-center"
          >
            {model.animation}
            <h3 className="font-bold text-sm">{model.name}</h3>
            <p className="text-xs text-slate-500">{model.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const LevelMenu = ({ unlockedLevels, onSelectLevel, onBack }: any) => {
  const levels = [
    { 
      id: 1, 
      title: "Identitas Unsur", 
      color: "from-blue-500 to-blue-600", 
      desc: "Konfigurasi & Posisi",
      visual: (
        <div className="relative w-20 h-20 flex items-center justify-center">
          <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_15px_white]" />
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute w-14 h-14 border border-white/30 rounded-full"
          >
            <div className="absolute top-0 left-1/2 -ml-1.5 w-3 h-3 bg-blue-200 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
          </motion.div>
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute w-20 h-20 border border-white/10 rounded-full"
          >
            <div className="absolute bottom-0 left-1/2 -ml-1 w-2 h-2 bg-white rounded-full" />
          </motion.div>
        </div>
      )
    },
    { 
      id: 2, 
      title: "Ukuran Atom", 
      color: "from-green-500 to-emerald-600", 
      desc: "Tren Jari-jari Atom",
      visual: (
        <div className="relative w-20 h-20 flex items-center justify-center gap-2">
          <motion.div 
            animate={{ scale: [0.7, 1.1, 0.7], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-8 h-8 bg-white/20 rounded-full border-2 border-white/40"
          />
          <motion.div 
            animate={{ scale: [1.1, 0.7, 1.1], opacity: [0.8, 0.4, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-12 h-12 bg-white/30 rounded-full border-2 border-white/60"
          />
        </div>
      )
    },
    { 
      id: 3, 
      title: "Energi Ionisasi", 
      color: "from-yellow-500 to-orange-600", 
      desc: "Tren Pelepasan Elektron",
      visual: (
        <div className="relative w-20 h-20 flex items-center justify-center">
          <div className="w-5 h-5 bg-white rounded-full shadow-[0_0_20px_white]" />
          <motion.div 
            animate={{ 
              x: [0, 60], 
              y: [0, -60], 
              opacity: [1, 1, 0],
              scale: [1, 1, 0.5]
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeIn" }}
            className="absolute w-3 h-3 bg-yellow-200 rounded-full shadow-[0_0_10px_white]"
          />
          <div className="absolute w-12 h-12 border border-white/20 rounded-full border-dashed" />
        </div>
      )
    },
    { 
      id: 4, 
      title: "Afinitas Elektron", 
      color: "from-orange-500 to-red-600", 
      desc: "Tren Penerimaan Elektron",
      visual: (
        <div className="relative w-20 h-20 flex items-center justify-center">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], backgroundColor: ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)'] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-10 h-10 border-2 border-white/40 rounded-full flex items-center justify-center"
          >
             <div className="w-4 h-4 bg-white/60 rounded-full" />
          </motion.div>
          <motion.div 
            animate={{ 
              x: [-60, 0], 
              y: [-60, 0], 
              opacity: [0, 1, 1],
              scale: [0.5, 1, 1]
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
            className="absolute w-3 h-3 bg-white rounded-full shadow-[0_0_15px_white]"
          />
        </div>
      )
    },
    { 
      id: 5, 
      title: "Keelektronegatifan", 
      color: "from-red-500 to-rose-700", 
      desc: "Tren Tarikan Elektron",
      visual: (
        <div className="relative w-20 h-20 flex items-center justify-center">
          <div className="absolute left-0 w-6 h-6 bg-white/20 rounded-full border border-white/30" />
          <motion.div 
            animate={{ x: [-20, 20, -20] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-3 h-3 bg-white rounded-full z-10 shadow-[0_0_10px_white]"
          />
          <div className="absolute right-0 w-10 h-10 bg-white/40 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.5)] border-2 border-white" />
        </div>
      )
    },
  ];

  return (
    <div className="min-h-screen p-8 bg-[#020617] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(30,58,138,0.2)_0%,transparent_70%)]" />
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '100px 100px'
          }} 
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <button onClick={onBack} className="mb-12 flex items-center gap-3 text-slate-400 hover:text-white font-black transition-all group uppercase tracking-widest text-xs italic">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 shadow-sm group-hover:bg-white/10 transition-all">
            <ArrowLeft size={18} /> 
          </div>
          Kembali ke Beranda
        </button>

        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter italic uppercase">Pilih Level Pembelajaran</h2>
          <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">Selesaikan setiap misi untuk membuka tantangan berikutnya</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {levels.map((level) => {
            const isLocked = !unlockedLevels.includes(level.id);
            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: level.id * 0.1 }}
                whileHover={!isLocked ? { scale: 1.05, y: -10 } : {}}
                className={`relative overflow-hidden rounded-[40px] p-8 h-[420px] flex flex-col items-center text-center transition-all cursor-pointer shadow-xl ${isLocked ? 'bg-slate-200 grayscale' : `bg-gradient-to-br ${level.color} text-white`}`}
                onClick={() => !isLocked && onSelectLevel(level.id)}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-32 h-32 bg-black/10 rounded-full blur-2xl" />

                <div className="flex justify-between items-center w-full mb-8">
                  <span className="text-6xl font-black opacity-20 italic">{level.id}</span>
                  <div className={`p-3 rounded-2xl ${isLocked ? 'bg-slate-300' : 'bg-white/20 backdrop-blur-md'}`}>
                    {isLocked ? <Lock size={24} className="text-slate-500" /> : <CheckCircle2 size={24} />}
                  </div>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center space-y-8">
                  <div className={`p-6 rounded-full ${isLocked ? 'bg-slate-300' : 'bg-white/10 backdrop-blur-sm border border-white/20'}`}>
                    {level.visual}
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black uppercase tracking-tighter italic">{level.title}</h3>
                    <p className={`text-sm font-medium ${isLocked ? 'text-slate-500' : 'text-white/80'}`}>{level.desc}</p>
                  </div>
                </div>

                {!isLocked && (
                  <motion.div 
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="mt-8 flex items-center gap-2 text-xs font-black uppercase tracking-widest bg-white/20 backdrop-blur-md px-6 py-3 rounded-full border border-white/30"
                  >
                    Mulai Misi <ChevronRight size={14} />
                  </motion.div>
                )}
                
                {isLocked && (
                  <div className="mt-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                    Terkunci
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const PeriodicTable = ({ onSelect, key }: { onSelect: (num: number) => void, key?: string }) => {
  const categories: Record<string, { label: string, color: string, border: string, text: string }> = {
    "nonmetal": { label: "Non-Logam", color: "bg-green-500/20", border: "border-green-500/30", text: "text-green-400" },
    "noble-gas": { label: "Gas Mulia", color: "bg-purple-500/20", border: "border-purple-500/30", text: "text-purple-400" },
    "alkali-metal": { label: "Logam Alkali", color: "bg-red-500/20", border: "border-red-500/30", text: "text-red-400" },
    "alkaline-earth": { label: "Alkali Tanah", color: "bg-orange-500/20", border: "border-orange-500/30", text: "text-orange-400" },
    "metalloid": { label: "Metaloid", color: "bg-yellow-500/20", border: "border-yellow-500/30", text: "text-yellow-400" },
    "halogen": { label: "Halogen", color: "bg-blue-500/20", border: "border-blue-500/30", text: "text-blue-400" },
    "post-transition-metal": { label: "Logam Pasca-Transisi", color: "bg-teal-500/20", border: "border-teal-500/30", text: "text-teal-400" },
    "transition-metal": { label: "Logam Transisi", color: "bg-pink-500/20", border: "border-pink-500/30", text: "text-pink-400" },
    "lanthanide": { label: "Lantanida", color: "bg-indigo-500/20", border: "border-indigo-500/30", text: "text-indigo-400" },
    "actinide": { label: "Aktinida", color: "bg-rose-500/20", border: "border-rose-500/30", text: "text-rose-400" },
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3 justify-center mb-4">
        {Object.entries(categories).map(([key, val]) => (
          <div key={key} className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
            <div className={`w-2 h-2 rounded-full ${val.color.replace('/20', '')} shadow-[0_0_8px_currentColor] ${val.text}`} />
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{val.label}</span>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto p-8 bg-black/40 backdrop-blur-xl rounded-[40px] border border-white/10 shadow-2xl">
        <div className="grid grid-cols-18 gap-1.5 min-w-[1000px]">
          {elements.map((el) => (
            <motion.div
              key={el.number}
              whileHover={{ scale: 1.2, zIndex: 50, boxShadow: "0 0 20px rgba(255,255,255,0.1)" }}
              onClick={() => onSelect(el.number)}
              className={`cursor-pointer p-1.5 text-center rounded-lg border flex flex-col justify-between h-14 transition-all ${categories[el.category]?.color || 'bg-white/5'} ${categories[el.category]?.border || 'border-white/10'}`}
              style={{ gridColumn: el.xpos, gridRow: el.ypos }}
            >
              <span className={`text-[8px] font-black leading-none ${categories[el.category]?.text || 'text-slate-500'}`}>{el.number}</span>
              <span className="text-sm font-black leading-none text-white tracking-tighter">{el.symbol}</span>
              <span className="text-[6px] truncate leading-none text-slate-400 font-bold uppercase">{el.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const OrbitalBoxes = ({ name, electrons, interactive = false, onToggle }: { name: string, electrons: number | {up: boolean, down: boolean}[], interactive?: boolean, onToggle?: (boxIdx: number) => void, key?: string }) => {
  const type = name.slice(-1);
  const boxCount = type === 's' ? 1 : type === 'p' ? 3 : type === 'd' ? 5 : 7;
  
  const boxes = Array(boxCount).fill(null).map((_, i) => {
    if (typeof electrons === 'number') {
      return {
        up: electrons > i,
        down: electrons > boxCount + i
      };
    }
    return electrons[i] || { up: false, down: false };
  });

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex gap-1.5">
        {boxes.map((box, i) => (
          <div 
            key={i} 
            onClick={() => interactive && onToggle && onToggle(i)}
            className={`w-10 h-10 border-2 rounded-xl flex items-center justify-center relative transition-all shadow-inner ${interactive ? 'border-blue-500/50 bg-blue-500/10 cursor-pointer hover:bg-blue-500/20' : 'border-white/10 bg-black/20'}`}
          >
            {box.up && (
              <div className="absolute left-1.5">
                <ArrowUp className="text-blue-400 drop-shadow-[0_0_5px_rgba(59,130,246,0.5)]" size={18} />
              </div>
            )}
            {box.down && (
              <div className="absolute right-1.5">
                <ArrowDown className="text-red-400 drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]" size={18} />
              </div>
            )}
            {interactive && !box.up && !box.down && (
              <div className="absolute inset-0 opacity-0 hover:opacity-100 flex items-center justify-center">
                <Plus size={14} className="text-blue-400/50" />
              </div>
            )}
          </div>
        ))}
      </div>
      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
        {name}<sup className="text-white ml-0.5">{typeof electrons === 'number' ? electrons : boxes.reduce((acc, b) => acc + (b.up ? 1 : 0) + (b.down ? 1 : 0), 0)}</sup>
      </span>
    </div>
  );
};

const Level1Content = ({ onComplete, user }: { onComplete: () => void, user: any }) => {
  const [stage, setStage] = useState<'material' | 'simulation' | 'game'>('material');
  const [atomicNumber, setAtomicNumber] = useState<number>(11);
  const [showReflection, setShowReflection] = useState(false);
  
  // Game States
  const [gameSubStage, setGameSubStage] = useState<'intro' | 'playing' | 'reflection'>('intro');
  const [gameLevel, setGameLevel] = useState(1); // 1-5 Bohr, 6-10 Quantum, 11 Reflection
  const [gameBohrShells, setGameBohrShells] = useState<number[]>([2, 8, 1]); 
  const [gameQuantumState, setGameQuantumState] = useState<{name: string, boxes: {up: boolean, down: boolean}[]}[]>([]);
  
  const bohrChallenges = [
    { z: 6, charge: 0, name: "Karbon (C)", target: [2, 4], initial: [4, 2] },
    { z: 8, charge: -2, name: "Oksigen (O²⁻)", target: [2, 8], initial: [2, 6] },
    { z: 11, charge: 1, name: "Natrium (Na⁺)", target: [2, 8], initial: [2, 8, 1] },
    { z: 15, charge: 0, name: "Fosfor (P)", target: [2, 8, 5], initial: [2, 10, 3] },
    { z: 20, charge: 2, name: "Kalsium (Ca²⁺)", target: [2, 8, 8], initial: [2, 8, 8, 2] },
  ];

  const quantumChallenges = [
    { 
      z: 7, charge: 0, name: "Nitrogen (N)", 
      target: [{n: "1s", e: 2}, {n: "2s", e: 2}, {n: "2p", e: 3}],
      initial: [
        { name: "1s", boxes: [{up: true, down: false}] },
        { name: "2s", boxes: [{up: true, down: true}] },
        { name: "2p", boxes: [{up: true, down: false}, {up: true, down: false}, {up: false, down: false}] }
      ]
    },
    { 
      z: 9, charge: -1, name: "Fluorin (F⁻)", 
      target: [{n: "1s", e: 2}, {n: "2s", e: 2}, {n: "2p", e: 6}],
      initial: [
        { name: "1s", boxes: [{up: true, down: true}] },
        { name: "2s", boxes: [{up: true, down: true}] },
        { name: "2p", boxes: [{up: true, down: true}, {up: true, down: true}, {up: true, down: false}] }
      ]
    },
    { 
      z: 13, charge: 3, name: "Aluminium (Al³⁺)", 
      target: [{n: "1s", e: 2}, {n: "2s", e: 2}, {n: "2p", e: 6}],
      initial: [
        { name: "1s", boxes: [{up: true, down: true}] },
        { name: "2s", boxes: [{up: true, down: true}] },
        { name: "2p", boxes: [{up: true, down: true}, {up: true, down: true}, {up: true, down: false}] }
      ]
    },
    { 
      z: 16, charge: 0, name: "Belerang (S)", 
      target: [{n: "1s", e: 2}, {n: "2s", e: 2}, {n: "2p", e: 6}, {n: "3s", e: 2}, {n: "3p", e: 4}],
      initial: [
        { name: "1s", boxes: [{up: true, down: true}] },
        { name: "2s", boxes: [{up: true, down: true}] },
        { name: "2p", boxes: [{up: true, down: true}, {up: true, down: true}, {up: true, down: true}] },
        { name: "3s", boxes: [{up: true, down: true}] },
        { name: "3p", boxes: [{up: true, down: true}, {up: true, down: true}, {up: false, down: false}] }
      ]
    },
    { 
      z: 24, charge: 0, name: "Kromium (Cr)", 
      target: [{n: "1s", e: 2}, {n: "2s", e: 2}, {n: "2p", e: 6}, {n: "3s", e: 2}, {n: "3p", e: 6}, {n: "4s", e: 1}, {n: "3d", e: 5}],
      initial: [
        { name: "1s", boxes: [{up: true, down: true}] },
        { name: "2s", boxes: [{up: true, down: true}] },
        { name: "2p", boxes: [{up: true, down: true}, {up: true, down: true}, {up: true, down: true}] },
        { name: "3s", boxes: [{up: true, down: true}] },
        { name: "3p", boxes: [{up: true, down: true}, {up: true, down: true}, {up: true, down: true}] },
        { name: "4s", boxes: [{up: true, down: true}] },
        { name: "3d", boxes: [{up: true, down: false}, {up: true, down: false}, {up: true, down: false}, {up: true, down: false}, {up: false, down: false}] }
      ]
    },
  ];

  useEffect(() => {
    if (gameLevel <= 5) {
      setGameBohrShells(bohrChallenges[gameLevel - 1].initial);
    } else if (gameLevel >= 6 && gameLevel <= 10) {
      const challenge = quantumChallenges[gameLevel - 6];
      const initialOrbitals = challenge.initial.map(orb => ({
        name: orb.name,
        boxes: orb.boxes.map(b => ({ ...b }))
      }));
      setGameQuantumState(initialOrbitals);
    } else if (gameLevel > 10) {
      setGameSubStage('reflection');
    }
  }, [gameLevel]);

  const [gameFeedback, setGameFeedback] = useState<{msg: string, type: 'success' | 'error'} | null>(null);
  const [reflection, setReflection] = useState("");
  const [showGuide, setShowGuide] = useState(false);
  const [showObjectives, setShowObjectives] = useState(false);

  const config = getBohrConfig(atomicNumber);
  const quantum = getQuantumConfig(atomicNumber);
  const element = elements.find(e => e.number === atomicNumber);

  const handleAtomicNumberChange = (val: number) => {
    const num = Math.max(1, Math.min(118, val));
    setAtomicNumber(num);
  };

  // Game Logic Bohr
  const addShell = () => {
    if (gameBohrShells.length < 7) setGameBohrShells([...gameBohrShells, 0]);
  };
  const removeElectron = (shellIdx: number) => {
    const next = [...gameBohrShells];
    if (next[shellIdx] > 0) next[shellIdx]--;
    setGameBohrShells(next);
  };
  const addElectron = (shellIdx: number) => {
    const next = [...gameBohrShells];
    next[shellIdx]++;
    setGameBohrShells(next);
  };

  const checkBohrLevel = () => {
    const challenge = bohrChallenges[gameLevel - 1];
    // Remove trailing zeros for comparison
    const currentConfig = [...gameBohrShells];
    while (currentConfig.length > 1 && currentConfig[currentConfig.length - 1] === 0) {
      currentConfig.pop();
    }
    
    const isCorrect = JSON.stringify(currentConfig) === JSON.stringify(challenge.target);
    if (isCorrect) {
      setGameFeedback({ msg: `Benar! ${challenge.name} stabil.`, type: 'success' });
    } else {
      setGameFeedback({ msg: `Belum tepat. ${challenge.name} harus memiliki total ${challenge.z - challenge.charge} elektron.`, type: 'error' });
    }
  };

  // Game Logic Quantum
  const toggleQuantumBox = (orbIdx: number, boxIdx: number) => {
    const next = [...gameQuantumState];
    const box = next[orbIdx].boxes[boxIdx];
    
    // Cycle: Empty -> Up -> Down -> Up+Down -> Empty
    if (!box.up && !box.down) {
      box.up = true;
    } else if (box.up && !box.down) {
      box.up = false;
      box.down = true;
    } else if (!box.up && box.down) {
      box.up = true;
      box.down = true;
    } else {
      box.up = false;
      box.down = false;
    }
    
    setGameQuantumState(next);
  };

  const checkQuantumLevel = () => {
    const challenge = quantumChallenges[gameLevel - 6];
    let isCorrect = true;
    
    gameQuantumState.forEach((orb) => {
      const targetOrb = challenge.target.find(t => t.n === orb.name);
      const targetE = targetOrb ? targetOrb.e : 0;
      const currentE = orb.boxes.reduce((acc, b) => acc + (b.up ? 1 : 0) + (b.down ? 1 : 0), 0);
      
      if (currentE !== targetE) isCorrect = false;
      
      // Basic Hund check: if p3 or d5, all should be up
      if (orb.name.includes('p') && targetE === 3) {
        if (!orb.boxes.every(b => b.up && !b.down)) isCorrect = false;
      }
      if (orb.name.includes('d') && targetE === 5) {
        if (!orb.boxes.every(b => b.up && !b.down)) isCorrect = false;
      }
    });

    // Also check if all target orbitals are present in state (they should be, but good to be safe)
    challenge.target.forEach(t => {
      const stateOrb = gameQuantumState.find(s => s.name === t.n);
      if (!stateOrb) isCorrect = false;
    });

    if (isCorrect) {
      setGameFeedback({ msg: `Luar biasa! Konfigurasi ${challenge.name} sempurna.`, type: 'success' });
    } else {
      setGameFeedback({ msg: "Masih ada kesalahan. Perhatikan jumlah elektron, aturan Hund, dan larangan Pauli.", type: 'error' });
    }
  };

  const handleReflectionComplete = async (reflection: string) => {
    if (user) {
      await recordResult({
        name: user.name,
        class: user.class,
        level: 1,
        score: 100,
        reflection
      });
    }
    onComplete();
  };

  return (
    <div className="min-h-screen bg-[#020617] p-8 relative overflow-hidden">
      {showReflection && <ReflectionModal level={1} onComplete={handleReflectionComplete} />}
      {/* Cosmic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(30,58,138,0.1)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="space-y-2">
            <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter">Level 1: Identitas Unsur</h2>
            <div className="h-1 w-20 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
          </div>
          <div className="flex p-1.5 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
            <button onClick={() => setStage('material')} className={`px-6 py-2.5 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${stage === 'material' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:text-white'}`}>Materi</button>
            <button onClick={() => setStage('simulation')} className={`px-6 py-2.5 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${stage === 'simulation' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:text-white'}`}>Simulasi</button>
            <button onClick={() => setStage('game')} className={`px-6 py-2.5 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${stage === 'game' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:text-white'}`}>Game</button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {stage === 'material' && (
            <motion.div key="material" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  {/* Bohr Model Card */}
                  <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[40px] border border-white/10 shadow-2xl">
                    <h3 className="text-2xl font-black mb-8 flex items-center gap-4 text-blue-400 italic uppercase tracking-tighter">
                      <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20">
                        <Atom size={24} />
                      </div>
                      Model Atom Bohr
                    </h3>
                    <div className="space-y-6 text-slate-300 leading-relaxed">
                      <p className="text-lg">Elektron beredar mengelilingi inti pada lintasan tertentu yang disebut <strong className="text-white">Kulit Atom</strong>.</p>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { label: 'K', n: 1, max: 2, color: 'blue' },
                          { label: 'L', n: 2, max: 8, color: 'purple' },
                          { label: 'M', n: 3, max: 18, color: 'indigo' },
                          { label: 'N', n: 4, max: 32, color: 'pink' }
                        ].map((shell) => (
                          <div key={shell.label} className="bg-white/5 p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                            <div className={`w-10 h-10 bg-${shell.color}-500/20 text-${shell.color}-400 rounded-xl flex items-center justify-center font-black shadow-inner`}>
                              {shell.label}
                            </div>
                            <div>
                              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">n={shell.n}</p>
                              <p className="text-sm font-bold text-white">Max {shell.max} e⁻</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="bg-blue-600/10 p-4 rounded-2xl border border-blue-500/20 text-center">
                        <p className="text-xs italic text-blue-300">Rumus jumlah elektron maksimal: <strong className="text-white text-sm">2n²</strong></p>
                      </div>
                    </div>
                  </div>

                  {/* Position Determination Card */}
                  <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[40px] border border-white/10 shadow-2xl">
                    <h3 className="text-2xl font-black mb-8 flex items-center gap-4 text-green-400 italic uppercase tracking-tighter">
                      <div className="p-3 bg-green-600 rounded-2xl shadow-lg shadow-green-600/20">
                        <Info size={24} />
                      </div>
                      Posisi Atom
                    </h3>
                    <div className="space-y-6 text-slate-300">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Periode</p>
                          <p className="text-sm leading-relaxed">Ditentukan oleh <strong className="text-white">jumlah kulit atom</strong> yang terisi elektron.</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Golongan</p>
                          <p className="text-sm leading-relaxed">Ditentukan oleh <strong className="text-white">elektron valensi</strong> (kulit terluar).</p>
                        </div>
                      </div>
                      
                      <div className="p-6 bg-white/5 rounded-3xl border border-green-500/20 space-y-4">
                        <div className="flex items-center justify-between">
                          <p className="font-black text-green-400 italic uppercase tracking-tighter">Contoh: Natrium (₁₁Na)</p>
                          <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-[10px] font-black uppercase">IA / P3</div>
                        </div>
                        <p className="text-sm font-mono text-slate-400">Konfigurasi: 2, 8, 1</p>
                        <div className="flex gap-4">
                          <div className="flex-1 p-3 bg-black/20 rounded-xl border border-white/5 text-center">
                            <p className="text-[10px] text-slate-500 uppercase font-black mb-1">Kulit</p>
                            <p className="text-lg font-black text-white">3</p>
                          </div>
                          <div className="flex-1 p-3 bg-black/20 rounded-xl border border-white/5 text-center">
                            <p className="text-[10px] text-slate-500 uppercase font-black mb-1">Valensi</p>
                            <p className="text-lg font-black text-white">1</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Quantum Mechanics Card */}
                  <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[40px] border border-white/10 shadow-2xl">
                    <h3 className="text-2xl font-black mb-8 flex items-center gap-4 text-purple-400 italic uppercase tracking-tighter">
                      <div className="p-3 bg-purple-600 rounded-2xl shadow-lg shadow-purple-600/20">
                        <Rocket size={24} />
                      </div>
                      Mekanika Kuantum
                    </h3>
                    <div className="space-y-6 text-slate-300">
                      <div className="grid grid-cols-1 gap-4">
                        {[
                          { title: 'Aufbau', desc: 'Isi dari tingkat energi terendah.' },
                          { title: 'Pauli', desc: 'Maks 2 e⁻ per orbital, spin berlawanan.' },
                          { title: 'Hund', desc: 'Isi orbital satu per satu sebelum berpasangan.' }
                        ].map((rule) => (
                          <div key={rule.title} className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
                            <div>
                              <p className="text-sm font-black text-white uppercase tracking-widest mb-1">{rule.title}</p>
                              <p className="text-xs text-slate-400">{rule.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Aufbau Sequence */}
                      <div className="p-6 bg-white/5 rounded-3xl border border-purple-500/20 space-y-4">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Urutan Tingkat Energi (Aufbau)</p>
                        <div className="flex flex-wrap gap-2 text-[10px] font-mono">
                          {['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'].map((sub, i) => (
                            <div key={sub} className="flex items-center gap-1">
                              <span className="text-purple-400 font-bold">{sub}</span>
                              {i < 18 && <ChevronRight size={10} className="text-slate-600" />}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Orbital Boxes Visualization */}
                      <div className="p-6 bg-white/5 rounded-3xl border border-purple-500/20 space-y-6">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Kapasitas Subkulit & Orbital</p>
                        <div className="grid grid-cols-1 gap-6">
                          {[
                            { name: 's', boxes: 1, max: 2, color: 'blue' },
                            { name: 'p', boxes: 3, max: 6, color: 'purple' },
                            { name: 'd', boxes: 5, max: 10, color: 'indigo' },
                            { name: 'f', boxes: 7, max: 14, color: 'pink' }
                          ].map((sub) => (
                            <div key={sub.name} className="flex items-center justify-between gap-4">
                              <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center font-black text-purple-400 border border-white/10 uppercase">{sub.name}</div>
                              <OrbitalBoxes name={sub.name} electrons={sub.max} />
                              <div className="text-right">
                                <p className="text-[10px] font-black text-white uppercase tracking-tighter">Max {sub.max} e⁻</p>
                                <p className="text-[8px] text-slate-500 uppercase">{sub.boxes} Orbital</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-6 bg-white/5 rounded-3xl border border-purple-500/20 space-y-4">
                        <div className="flex items-center justify-between">
                          <p className="font-black text-purple-400 italic uppercase tracking-tighter">Contoh: Skandium (₂₁Sc)</p>
                          <div className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-[10px] font-black uppercase">IIIB / P4</div>
                        </div>
                        <p className="text-xs font-mono text-blue-400 bg-black/40 p-3 rounded-xl border border-white/5">1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹</p>
                        <div className="grid grid-cols-2 gap-4 text-xs">
                          <div className="p-3 bg-black/20 rounded-xl border border-white/5">
                            <p className="text-slate-500 mb-1 uppercase font-black tracking-widest">n Terbesar</p>
                            <p className="text-white font-bold">4 (Periode 4)</p>
                          </div>
                          <div className="p-3 bg-black/20 rounded-xl border border-white/5">
                            <p className="text-slate-500 mb-1 uppercase font-black tracking-widest">Valensi</p>
                            <p className="text-white font-bold">1 + 2 = 3 (IIIB)</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Ion Card */}
                  <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[40px] border border-white/10 shadow-2xl">
                    <h3 className="text-2xl font-black mb-8 flex items-center gap-4 text-red-400 italic uppercase tracking-tighter">
                      <div className="p-3 bg-red-600 rounded-2xl shadow-lg shadow-red-600/20">
                        <PlusCircle size={24} />
                      </div>
                      Ion: Kation & Anion
                    </h3>
                    <div className="space-y-6 text-slate-300">
                      <p className="text-sm leading-relaxed">Atom membentuk ion untuk mencapai kestabilan konfigurasi <strong className="text-white">Gas Mulia</strong>.</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-5 bg-white/5 rounded-3xl border border-red-500/20 space-y-4">
                          <p className="font-black text-red-400 mb-1 uppercase text-[10px] tracking-[0.2em]">Kation (+)</p>
                          <p className="text-xs">Atom <strong className="text-white">melepas</strong> elektron.</p>
                          <div className="p-3 bg-black/40 rounded-xl space-y-2">
                            <div className="flex justify-between items-center text-[10px] font-mono">
                              <span className="text-slate-400">₁₁Na (2, 8, 1)</span>
                              <ArrowRight size={10} className="text-red-400" />
                              <span className="text-white">Na⁺ (2, 8)</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-mono">
                              <span className="text-slate-400">₁₂Mg (2, 8, 2)</span>
                              <ArrowRight size={10} className="text-red-400" />
                              <span className="text-white">Mg²⁺ (2, 8)</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-mono">
                              <span className="text-slate-400">₁₃Al (2, 8, 3)</span>
                              <ArrowRight size={10} className="text-red-400" />
                              <span className="text-white">Al³⁺ (2, 8)</span>
                            </div>
                          </div>
                        </div>
                        <div className="p-5 bg-white/5 rounded-3xl border border-blue-500/20 space-y-4">
                          <p className="font-black text-blue-400 mb-1 uppercase text-[10px] tracking-[0.2em]">Anion (-)</p>
                          <p className="text-xs">Atom <strong className="text-white">menarik</strong> elektron.</p>
                          <div className="p-3 bg-black/40 rounded-xl space-y-2">
                            <div className="flex justify-between items-center text-[10px] font-mono">
                              <span className="text-slate-400">₉F (2, 7)</span>
                              <ArrowRight size={10} className="text-blue-400" />
                              <span className="text-white">F⁻ (2, 8)</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-mono">
                              <span className="text-slate-400">₈O (2, 6)</span>
                              <ArrowRight size={10} className="text-blue-400" />
                              <span className="text-white">O²⁻ (2, 8)</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-mono">
                              <span className="text-slate-400">₇N (2, 5)</span>
                              <ArrowRight size={10} className="text-blue-400" />
                              <span className="text-white">N³⁻ (2, 8)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visualizer Sticky */}
              <div className="flex flex-col items-center justify-center p-12 bg-black/40 rounded-[60px] border border-white/10 shadow-2xl max-w-2xl mx-auto">
                <div className="relative w-64 h-64 flex items-center justify-center">
                  <div className="w-10 h-10 bg-red-600 rounded-full z-10 shadow-[0_0_20px_rgba(220,38,38,0.5)]" />
                  {[1, 2, 3].map((shell) => (
                    <motion.div key={shell} className="absolute border border-white/10 rounded-full" style={{ width: shell * 70, height: shell * 70 }} animate={{ rotate: 360 }} transition={{ duration: 10 + shell * 5, repeat: Infinity, ease: "linear" }}>
                      {[...Array(shell * 2)].map((_, e) => (
                        <div key={e} className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]" style={{ top: '50%', left: '50%', transform: `rotate(${(360 / (shell * 2)) * e}deg) translate(${shell * 35}px) rotate(-${(360 / (shell * 2)) * e}deg)` }} />
                      ))}
                    </motion.div>
                  ))}
                </div>
                <p className="mt-8 text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] italic">Visualisasi Model Bohr</p>
              </div>

              <div className="flex justify-center mt-12">
                <button 
                  onClick={() => setStage('simulation')}
                  className="px-12 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest italic shadow-xl shadow-blue-600/30 hover:scale-105 transition-all flex items-center gap-3"
                >
                  Lanjut ke Simulasi <ArrowRight size={20} />
                </button>
              </div>
            </motion.div>
          )}

          {stage === 'simulation' && (
            <motion.div key="simulation" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
              <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[40px] border border-white/10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-white/5 p-8 rounded-3xl border border-white/10 shadow-2xl">
                  <div className="flex items-center gap-6">
                    <div className="p-4 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-600/20">
                      <Hash size={28} />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Nomor Atom</h4>
                      <div className="flex items-center gap-3">
                        <input 
                          type="number" 
                          value={atomicNumber} 
                          onChange={(e) => handleAtomicNumberChange(parseInt(e.target.value))}
                          className="text-4xl font-black text-white bg-transparent w-24 outline-none focus:text-blue-400 transition-colors"
                        />
                        <div className="flex flex-col gap-1">
                          <button onClick={() => handleAtomicNumberChange(atomicNumber + 1)} className="text-slate-500 hover:text-blue-400 transition-colors"><ChevronUp size={20}/></button>
                          <button onClick={() => handleAtomicNumberChange(atomicNumber - 1)} className="text-slate-500 hover:text-blue-400 transition-colors"><ChevronDown size={20}/></button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="h-16 w-px bg-white/10 hidden md:block" />
                  <div className="text-center md:text-right">
                    <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Unsur Terpilih</p>
                    <p className="text-3xl font-black text-blue-400 italic uppercase tracking-tighter">{element?.name} <span className="text-white/40 not-italic">({element?.symbol})</span></p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                  <div className="space-y-8">
                    <div className="bg-white/5 p-8 rounded-[40px] border border-white/10">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="p-5 bg-white/5 rounded-3xl border border-white/5"><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Unsur</p><p className="text-xl font-black text-white">{element?.name}</p></div>
                        <div className="p-5 bg-white/5 rounded-3xl border border-white/5"><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Bohr</p><p className="text-xl font-black text-blue-400">{config.join(", ")}</p></div>
                        <div className="p-5 bg-white/5 rounded-3xl border border-white/5"><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Golongan</p><p className="text-xl font-black text-green-400">{element?.group}</p></div>
                        <div className="p-5 bg-white/5 rounded-3xl border border-white/5"><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Periode</p><p className="text-xl font-black text-orange-400">{element?.period}</p></div>
                        <div className="p-6 bg-white/5 rounded-[32px] border border-white/5 col-span-2">
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Mekanika Kuantum & Diagram Orbital</p>
                          <div className="flex flex-wrap gap-6 items-end justify-center">
                            {(() => {
                              const orbitals = [
                                { name: "1s", cap: 2 }, { name: "2s", cap: 2 }, { name: "2p", cap: 6 },
                                { name: "3s", cap: 2 }, { name: "3p", cap: 6 }, { name: "4s", cap: 2 },
                                { name: "3d", cap: 10 }, { name: "4p", cap: 6 }
                              ];
                              let rem = atomicNumber;
                              return orbitals.map(orb => {
                                if (rem <= 0) return null;
                                const fill = Math.min(rem, orb.cap);
                                rem -= fill;
                                return <OrbitalBoxes key={orb.name} name={orb.name} electrons={fill} />;
                              });
                            })()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center p-12 bg-black/40 rounded-[60px] border border-white/5 shadow-2xl">
                    <div className="relative w-72 h-72 flex items-center justify-center">
                      <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-black z-10 shadow-[0_0_20px_rgba(220,38,38,0.5)]">{atomicNumber}</div>
                      {config.map((electrons, shellIdx) => (
                        <motion.div key={shellIdx} className={`absolute border rounded-full ${shellIdx === config.length - 1 ? 'border-blue-400 border-2 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'border-white/10'}`} style={{ width: (shellIdx + 1) * 60 + 40, height: (shellIdx + 1) * 60 + 40 }} animate={{ rotate: 360 }} transition={{ duration: 15 + shellIdx * 5, repeat: Infinity, ease: "linear" }}>
                          {[...Array(electrons)].map((_, eIdx) => (
                            <div key={eIdx} className={`absolute w-3.5 h-3.5 rounded-full ${shellIdx === config.length - 1 ? 'bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.8)]' : 'bg-white/20'}`} style={{ top: '50%', left: '50%', transform: `rotate(${(360 / electrons) * eIdx}deg) translate(${(shellIdx + 1) * 30 + 20}px) rotate(-${(360 / electrons) * eIdx}deg)` }} />
                          ))}
                        </motion.div>
                      ))}
                    </div>
                    <p className="mt-8 text-slate-500 text-xs font-black uppercase tracking-[0.3em] italic">Model Atom Bohr Dinamis</p>
                  </div>
                </div>

                <div className="mt-16 pt-12 border-t border-white/10">
                   <h3 className="text-2xl font-black mb-8 text-center text-white italic uppercase tracking-tighter">Tabel Periodik Unsur</h3>
                   <div className="bg-black/20 p-6 rounded-[40px] border border-white/5 shadow-inner">
                    <PeriodicTable onSelect={(num) => setAtomicNumber(num)} />
                   </div>
                   <p className="text-center text-xs text-slate-500 font-bold uppercase tracking-widest mt-6 italic">Klik pada unsur untuk menganalisis strukturnya</p>
                </div>

                <div className="flex justify-center mt-12">
                  <button 
                    onClick={() => setStage('game')}
                    className="px-12 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest italic shadow-xl shadow-blue-600/30 hover:scale-105 transition-all flex items-center gap-3"
                  >
                    Lanjut ke Game Arena <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {stage === 'game' && (
            <motion.div key="game" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="bg-slate-900 p-8 rounded-[40px] border-4 border-blue-500/30 shadow-2xl relative overflow-hidden">
                {/* Background Glows */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-600/10 blur-[100px] rounded-full" />

                {gameSubStage === 'intro' && (
                  <div className="relative z-10 text-center py-12 space-y-8">
                    <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="inline-block p-4 bg-blue-500/20 rounded-3xl mb-4">
                      <Atom size={64} className="text-blue-400 animate-pulse" />
                    </motion.div>
                    <h3 className="text-4xl font-black text-white">Misi Penyelamatan Struktur Atom</h3>
                    <p className="text-slate-400 max-w-lg mx-auto">Sistem atom di galaksi Kimia sedang mengalami ketidakstabilan. Gunakan pengetahuanmu untuk memperbaiki struktur mereka!</p>
                    
                    <div className="flex flex-wrap justify-center gap-4 pt-8">
                      <button onClick={() => setGameSubStage('playing')} className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20">
                        <Play size={20} /> Mulai Misi
                      </button>
                      <button onClick={() => setShowGuide(true)} className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold flex items-center gap-2 transition-all">
                        <HelpCircle size={20} /> Petunjuk
                      </button>
                      <button onClick={() => setShowObjectives(true)} className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold flex items-center gap-2 transition-all">
                        <Target size={20} /> Tujuan
                      </button>
                    </div>
                  </div>
                )}

                {gameSubStage === 'playing' && (
                  <div className="relative z-10 space-y-8">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                          {gameLevel > 10 ? 10 : gameLevel}
                        </div>
                        <div>
                          <h4 className="text-white font-bold">Misi {gameLevel > 10 ? 10 : gameLevel}</h4>
                          <p className="text-slate-400 text-xs uppercase tracking-widest">
                            {gameLevel <= 5 ? "Bohr Ion Challenge" : "Quantum Ion Challenge"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-32 bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-blue-500" 
                            animate={{ width: `${(Math.min(gameLevel, 10) / 10) * 100}%` }} 
                          />
                        </div>
                        <span className="text-xs text-slate-500 font-bold">{Math.round((Math.min(gameLevel, 10)/10)*100)}%</span>
                      </div>
                    </div>

                    {gameLevel <= 5 && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                          <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                            <h5 className="text-blue-400 font-bold mb-2">Target Ion:</h5>
                            <p className="text-white text-2xl font-black">{bohrChallenges[gameLevel-1].name} (Z={bohrChallenges[gameLevel-1].z})</p>
                            <p className="text-slate-300 text-sm italic mt-2">"Konfigurasikan elektron pada kulit atom agar ion ini menjadi stabil!"</p>
                          </div>
                          
                          <div className="flex flex-wrap gap-4">
                            <button onClick={addShell} className="flex-1 p-4 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-2xl border border-blue-500/30 flex items-center justify-center gap-2 font-bold transition-all">
                              <PlusCircle size={20} /> Tambah Kulit
                            </button>
                            <button onClick={checkBohrLevel} className="flex-1 p-4 bg-green-600 text-white rounded-2xl font-bold shadow-lg shadow-green-600/20 transition-all hover:scale-105">
                              Periksa Kestabilan
                            </button>
                          </div>

                          <div className="space-y-4">
                            {gameBohrShells.map((eCount, idx) => (
                              <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                                <span className="text-white font-bold">Kulit {String.fromCharCode(75 + idx)}</span>
                                <div className="flex items-center gap-4">
                                  <button onClick={() => removeElectron(idx)} className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30"><Minus size={16}/></button>
                                  <span className="text-2xl font-black text-white w-8 text-center">{eCount}</span>
                                  <button onClick={() => addElectron(idx)} className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30"><Plus size={16}/></button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col items-center justify-center p-12 bg-black/40 rounded-[60px] border border-white/5 relative">
                          <div className={`relative w-64 h-64 flex items-center justify-center transition-all duration-1000 ${gameFeedback?.type === 'success' ? 'scale-110' : ''}`}>
                            <motion.div 
                              animate={gameFeedback?.type === 'success' ? { 
                                boxShadow: ["0 0 20px #3b82f6", "0 0 60px #3b82f6", "0 0 20px #3b82f6"],
                                scale: [1, 1.05, 1]
                              } : {}}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white font-bold z-20 shadow-lg"
                            >{bohrChallenges[gameLevel-1].z}</motion.div>
                            {gameBohrShells.map((electrons, sIdx) => (
                              <div key={sIdx} className="absolute border border-white/10 rounded-full" style={{ width: (sIdx+1)*60+40, height: (sIdx+1)*60+40 }}>
                                {[...Array(electrons)].map((_, eIdx) => (
                                  <motion.div 
                                    key={eIdx} 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 10 + sIdx*5, repeat: Infinity, ease: "linear" }}
                                    className="absolute w-full h-full"
                                  >
                                    <div className="absolute top-0 left-1/2 -ml-1.5 w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                                  </motion.div>
                                ))}
                              </div>
                            ))}
                          </div>
                          {gameFeedback && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`mt-8 p-4 rounded-2xl text-sm font-medium flex items-center gap-3 ${gameFeedback.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                              {gameFeedback.type === 'success' ? <CheckCircle2 size={20}/> : <AlertCircle size={20}/>}
                              <span className="flex-1">{gameFeedback.msg}</span>
                              {gameFeedback.type === 'success' && (
                                <button 
                                  onClick={() => {
                                    setGameLevel(prev => prev + 1);
                                    setGameFeedback(null);
                                    if (gameLevel < 5) setGameBohrShells([0]); 
                                  }}
                                  className="px-4 py-2 bg-green-600 text-white rounded-xl font-bold text-xs hover:bg-green-500 transition-all flex items-center gap-2"
                                >
                                  Lanjut <ArrowRight size={14} />
                                </button>
                              )}
                            </motion.div>
                          )}
                        </div>
                      </div>
                    )}

                    {gameLevel >= 6 && gameLevel <= 10 && (
                      <div className="space-y-12">
                        <div className="text-center max-w-2xl mx-auto space-y-4">
                          <h5 className="text-2xl font-bold text-white">Target Ion: {quantumChallenges[gameLevel-6].name} (Z={quantumChallenges[gameLevel-6].z})</h5>
                          <p className="text-slate-400">Klik pada kotak orbital untuk menambah/menghapus elektron (↑ atau ↓). Pastikan mengikuti aturan Aufbau, Hund, dan Pauli!</p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-8">
                          {gameQuantumState.map((orb, i) => (
                            <OrbitalBoxes 
                              key={orb.name} 
                              name={orb.name} 
                              electrons={orb.boxes} 
                              interactive 
                              onToggle={(boxIdx) => toggleQuantumBox(i, boxIdx)} 
                            />
                          ))}
                        </div>

                        <div className="flex flex-col items-center gap-6">
                          <button onClick={checkQuantumLevel} className="px-12 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-600/20 hover:scale-105 transition-all">
                            Verifikasi Konfigurasi Kuantum
                          </button>
                        </div>
                        {gameFeedback && (
                          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className={`p-6 rounded-3xl text-center max-w-lg mx-auto flex flex-col items-center gap-4 ${gameFeedback.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                            <p className="font-bold">{gameFeedback.msg}</p>
                            {gameFeedback.type === 'success' && (
                              <button 
                                onClick={() => {
                                  setGameLevel(prev => prev + 1);
                                  setGameFeedback(null);
                                }}
                                className="px-8 py-3 bg-green-600 text-white rounded-xl font-bold text-sm hover:bg-green-500 transition-all flex items-center gap-2"
                              >
                                Misi Berikutnya <ArrowRight size={16} />
                              </button>
                            )}
                          </motion.div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {gameSubStage === 'reflection' && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative z-10 text-center py-12 space-y-8 max-w-2xl mx-auto">
                    <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto shadow-2xl shadow-green-500/20">
                      <CheckCircle2 size={48} />
                    </div>
                    <h3 className="text-4xl font-black text-white">Misi Berhasil!</h3>
                    <p className="text-slate-400">Kamu telah menstabilkan seluruh sistem atom. Pengetahuanmu tentang Bohr dan Mekanika Kuantum sangat luar biasa.</p>
                    
                    <div className="bg-white/5 p-8 rounded-[40px] border border-white/10 text-left space-y-4">
                      <h4 className="text-white font-bold">Refleksi Akhir:</h4>
                      <p className="text-slate-300 text-sm">Apa kesalahan utama yang paling sering kamu temukan pada atom-atom yang rusak tadi?</p>
                      <textarea 
                        value={reflection} 
                        onChange={(e) => setReflection(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white text-sm outline-none focus:border-blue-500 h-32"
                        placeholder="Tuliskan refleksi belajarmu..."
                      />
                    </div>

                    <button 
                      onClick={() => setShowReflection(true)}
                      className="px-12 py-4 bg-green-600 text-white rounded-2xl font-bold shadow-xl shadow-green-600/20 hover:scale-105 transition-all"
                    >
                      Selesaikan Level 1 & Klaim Lencana
                    </button>
                  </motion.div>
                )}

                {/* Modals for Guide and Objectives */}
                <AnimatePresence>
                  {showGuide && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-slate-900 border border-white/10 p-8 rounded-[40px] max-w-md w-full space-y-6">
                        <h4 className="text-2xl font-bold text-white flex items-center gap-2"><HelpCircle className="text-blue-400"/> Petunjuk Misi</h4>
                        <div className="space-y-4 text-slate-400 text-sm">
                          <p>1. <strong>Identifikasi:</strong> Perhatikan pesan peringatan untuk mengetahui jenis kerusakan atom.</p>
                          <p>2. <strong>Interaksi:</strong> Gunakan tombol tambah/kurang untuk mengatur jumlah elektron.</p>
                          <p>3. <strong>Stabilitas:</strong> Klik tombol periksa untuk memverifikasi apakah atom sudah stabil sesuai aturan kimia.</p>
                        </div>
                        <button onClick={() => setShowGuide(false)} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold">Dimengerti</button>
                      </motion.div>
                    </motion.div>
                  )}
                  {showObjectives && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-slate-900 border border-white/10 p-8 rounded-[40px] max-w-md w-full space-y-6">
                        <h4 className="text-2xl font-bold text-white flex items-center gap-2"><Target className="text-purple-400"/> Tujuan Pembelajaran</h4>
                        <div className="space-y-4 text-slate-400 text-sm">
                          <ul className="list-disc list-inside space-y-2">
                            <li>Memahami konfigurasi elektron model Bohr.</li>
                            <li>Menerapkan aturan Aufbau, Pauli, dan Hund pada mekanika kuantum.</li>
                            <li>Menganalisis perbedaan mendasar antara model atom klasik dan modern.</li>
                          </ul>
                        </div>
                        <button onClick={() => setShowObjectives(false)} className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold">Siap Melaksanakan</button>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};


const Level2Content = ({ onComplete, user }: { onComplete: () => void, user: any }) => {
  const [scene, setScene] = useState(1);
  const [factor, setFactor] = useState<'shells' | 'charge'>('shells');
  const [showReflection, setShowReflection] = useState(false);

  const handleReflectionComplete = async (reflection: string) => {
    if (user) {
      await recordResult({
        name: user.name,
        class: user.class,
        level: 2,
        score: 100,
        reflection
      });
    }
    onComplete();
  };
  
  // Quiz State (Scene 7)
  const [quizState, setQuizState] = useState<'question' | 'feedback'>('question');
  const [quizScore, setQuizScore] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState<{ isCorrect: boolean; msg: string } | null>(null);
  const [quizPair, setQuizPair] = useState<{ a: any; b: any; correct: 'a' | 'b'; reason: string } | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<'a' | 'b' | null>(null);
  const [selectedReason, setSelectedReason] = useState<string | null>(null);

  const quizPairs = [
    { 
      a: { name: 'Li', z: 3, shells: 2, r: 152, period: 2, group: 1 }, 
      b: { name: 'K', z: 19, shells: 4, r: 227, period: 4, group: 1 }, 
      correct: 'b', 
      reason: 'Jumlah kulit lebih banyak' 
    },
    { 
      a: { name: 'Na', z: 11, shells: 3, r: 186, period: 3, group: 1 }, 
      b: { name: 'Mg', z: 12, shells: 3, r: 160, period: 3, group: 2 }, 
      correct: 'a', 
      reason: 'Muatan inti lebih kecil (gaya tarik lemah)' 
    },
    { 
      a: { name: 'F', z: 9, shells: 2, r: 71, period: 2, group: 17 }, 
      b: { name: 'Cl', z: 17, shells: 3, r: 99, period: 3, group: 17 }, 
      correct: 'b', 
      reason: 'Jumlah kulit lebih banyak' 
    },
  ];

  // Game State (Scene 8)
  const [gameStage, setGameStage] = useState<1 | 2 | 3>(1);
  const [gameElements, setGameElements] = useState([
    { id: 'Y', name: 'Unsur Y', period: 3, group: 2, r: 160, shells: 3, z: 12 },
    { id: 'Z', name: 'Unsur Z', period: 4, group: 17, r: 114, shells: 4, z: 35 },
    { id: 'X', name: 'Unsur X', period: 4, group: 2, r: 197, shells: 4, z: 20 },
  ]);
  const [predictions, setPredictions] = useState<{ x_vs_y: boolean | null, x_vs_z: boolean | null }>({ x_vs_y: null, x_vs_z: null });
  const [typedReason, setTypedReason] = useState("");
  const [gameValidation, setGameValidation] = useState<{ isCorrect: boolean; msg: string } | null>(null);

  const AtomIllustration = ({ shells, name, r, scale = 1, hideSize = false }: { shells: number, name: string, r: number, scale?: number, hideSize?: boolean }) => {
    // Normalize radius for visualization
    const visualSize = hideSize ? 150 * scale : (r / 250) * 220 * scale;
    
    return (
      <div className="relative flex items-center justify-center" style={{ width: visualSize, height: visualSize }}>
        <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full z-10 shadow-[0_0_15px_rgba(234,179,8,0.6)] flex items-center justify-center shrink-0">
          <span className="text-[8px] font-black text-orange-900">{name}</span>
        </div>
        {[...Array(shells)].map((_, i) => {
          const orbitSize = (visualSize / shells) * (i + 1);
          return (
            <div 
              key={i} 
              className="absolute border border-white/10 rounded-full" 
              style={{ width: orbitSize, height: orbitSize }} 
            />
          );
        })}
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          className="absolute"
          style={{ width: visualSize, height: visualSize }}
        >
          <div className="absolute top-0 left-1/2 -ml-1.5 w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
        </motion.div>
      </div>
    );
  };

  useEffect(() => {
    if (scene === 7 && !quizPair) {
      setQuizPair(quizPairs[0]);
    }
  }, [scene]);

  const nextQuiz = () => {
    const nextIndex = quizScore;
    if (nextIndex < quizPairs.length) {
      setQuizPair(quizPairs[nextIndex]);
      setQuizState('question');
      setQuizFeedback(null);
      setSelectedChoice(null);
      setSelectedReason(null);
    }
  };

  const checkQuizAnswer = () => {
    if (!quizPair || !selectedChoice || !selectedReason) return;
    const isCorrect = selectedChoice === quizPair.correct && selectedReason === quizPair.reason;
    
    if (isCorrect) {
      setQuizScore(s => s + 1);
      const atomA = quizPair.a;
      const atomB = quizPair.b;
      let contextMsg = "";
      
      if (atomA.period === atomB.period) {
        contextMsg = ` (Keduanya berada di Periode ${atomA.period}, namun Golongan ${atomA.group} vs ${atomB.group})`;
      } else if (atomA.group === atomB.group) {
        contextMsg = ` (Keduanya berada di Golongan ${atomA.group}, namun Periode ${atomA.period} vs ${atomB.period})`;
      }

      setQuizFeedback({
        isCorrect: true,
        msg: `Tepat sekali! ${quizPair.reason}${contextMsg}. Navigasimu di galaksi ini sangat akurat. Poin misi bertambah!`
      });
    } else {
      setQuizScore(0); // Reset score on mistake
      setQuizFeedback({
        isCorrect: false,
        msg: "Navigasi Error! Jawabanmu kurang tepat. Pelajari kembali tren jari-jari atom di sektor sebelumnya dan coba lagi. Kamu harus mengulang misi dari awal!"
      });
    }
    setQuizState('feedback');
  };

  const handleCheckGameStage2 = () => {
    // Stage 2 Check: Predictions and Sorting
    // X vs Y: X (P4) > Y (P3) -> true
    // X vs Z: X (G2) > Z (G17) -> true
    const isPredictionsCorrect = predictions.x_vs_y === true && predictions.x_vs_z === true;
    
    // Correct order (Small to Large): Z (114) < Y (160) < X (197)
    const isOrderCorrect = gameElements[0].id === 'Z' && gameElements[1].id === 'Y' && gameElements[2].id === 'X';

    if (isPredictionsCorrect && isOrderCorrect) {
      setGameValidation({ 
        isCorrect: true, 
        msg: "Prediksi ukuran akurat! X (P4, G2) lebih besar dari Y (P3, G2) karena jumlah kulit (periode) lebih banyak, dan X (P4, G2) lebih besar dari Z (P4, G17) karena muatan inti (golongan) lebih kecil. Lanjutkan ke tahap analisis ilmiah." 
      });
    } else {
      let errorMsg = "Navigasi Error! ";
      if (!isPredictionsCorrect) errorMsg += "Prediksi perbandinganmu masih belum tepat. ";
      if (!isOrderCorrect) errorMsg += "Urutan atommu masih belum stabil. Perhatikan kembali tren periode dan golongan.";
      setGameValidation({ isCorrect: false, msg: errorMsg });
    }
  };

  const resetGame = () => {
    setGameStage(1);
    setPredictions({ x_vs_y: null, x_vs_z: null });
    setTypedReason("");
    setGameValidation(null);
    setGameElements([
      { id: 'Y', name: 'Unsur Y', period: 3, group: 2, r: 160, shells: 3, z: 12 },
      { id: 'Z', name: 'Unsur Z', period: 4, group: 17, r: 114, shells: 4, z: 35 },
      { id: 'X', name: 'Unsur X', period: 4, group: 2, r: 197, shells: 4, z: 20 },
    ]);
  };

  return (
    <div className="min-h-screen bg-[#020617] p-4 md:p-8 relative overflow-hidden">
      {showReflection && <ReflectionModal level={2} onComplete={handleReflectionComplete} />}
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-orange-600/20">2</div>
            <h2 className="text-3xl font-black text-white tracking-tight">Ukuran Atom <span className="text-blue-400 text-lg font-medium ml-2">Misi Galaksi</span></h2>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
              <div key={s} className={`h-2 w-8 rounded-full transition-all ${scene >= s ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-xl rounded-[40px] shadow-2xl border border-white/10 overflow-hidden min-h-[600px] flex flex-col">
          <div className="flex-1 p-8 md:p-12 flex flex-col items-center justify-center relative">
            <AnimatePresence mode="wait">
              {scene === 1 && (
                <motion.div key="scene1" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }} className="text-center space-y-12">
                  <div className="flex items-end justify-center gap-24">
                    <div className="flex flex-col items-center gap-6">
                      <div className="relative w-24 h-24 flex items-center justify-center">
                        <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full z-10 shadow-[0_0_20px_rgba(234,179,8,0.6)]" />
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute border border-white/20 rounded-full w-24 h-24">
                          <div className="absolute top-0 left-1/2 -ml-2 w-4 h-4 bg-blue-400 rounded-full shadow-[0_0_10px_rgba(96,165,250,0.8)]" />
                        </motion.div>
                      </div>
                      <span className="font-bold text-blue-300">Hidrogen (H)</span>
                    </div>
                    <div className="flex flex-col items-center gap-6">
                      <div className="relative w-64 h-64 flex items-center justify-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full z-10 shadow-[0_0_30px_rgba(234,179,8,0.6)]" />
                        {[80, 140, 200, 260].map((r, i) => (
                          <motion.div key={i} animate={{ rotate: 360 }} transition={{ duration: 6 + i * 3, repeat: Infinity, ease: "linear" }} className="absolute border border-white/10 rounded-full" style={{ width: r, height: r }}>
                            <div className="absolute top-0 left-1/2 -ml-2 w-4 h-4 bg-blue-400 rounded-full shadow-[0_0_10px_rgba(96,165,250,0.8)]" />
                          </motion.div>
                        ))}
                      </div>
                      <span className="font-bold text-blue-300">Kalium (K)</span>
                    </div>
                  </div>
                  <div className="max-w-xl mx-auto space-y-4">
                    <h3 className="text-4xl font-black text-white">Sistem Tata Surya Mikro</h3>
                    <p className="text-lg text-slate-300 leading-relaxed">Semua atom terlihat kecil, tetapi tahukah kamu? Ukuran atom ternyata berbeda-beda, seperti sistem tata surya yang beragam ukurannya.</p>
                  </div>
                </motion.div>
              )}

              {scene === 2 && (
                <motion.div key="scene2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center space-y-12">
                  <div className="relative w-80 h-80 flex items-center justify-center mx-auto">
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full z-10 shadow-[0_0_40px_rgba(234,179,8,0.7)]" />
                    {[100, 200, 300].map((r, i) => (
                      <motion.div key={i} animate={{ rotate: 360 }} transition={{ duration: 10 + i * 5, repeat: Infinity, ease: "linear" }} className="absolute border border-white/10 rounded-full" style={{ width: r, height: r }}>
                        <div className="absolute top-0 left-1/2 -ml-2.5 w-5 h-5 bg-blue-400 rounded-full shadow-[0_0_15px_rgba(96,165,250,0.8)]" />
                      </motion.div>
                    ))}
                    {/* Radius Line */}
                    <motion.div initial={{ width: 0 }} animate={{ width: 150 }} transition={{ delay: 0.5, duration: 1 }} className="absolute h-1 bg-green-400 left-1/2 top-1/2 origin-left z-20 flex items-center justify-end">
                      <div className="absolute -right-2 w-4 h-4 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                      <div className="absolute -top-10 right-0 whitespace-nowrap bg-green-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg">Jari-jari atom</div>
                    </motion.div>
                  </div>
                  <div className="max-w-xl mx-auto space-y-4">
                    <h3 className="text-4xl font-black text-white">Jarak Antar Bintang</h3>
                    <p className="text-lg text-slate-300 leading-relaxed">Jari-jari atom adalah jarak dari <span className="text-yellow-400 font-bold">inti atom (Matahari)</span> ke <span className="text-blue-400 font-bold">kulit elektron terluar (Orbit Planet Terjauh)</span>.</p>
                  </div>
                </motion.div>
              )}

              {scene === 3 && (
                <motion.div key="scene3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className={`p-10 rounded-[40px] transition-all cursor-pointer border-2 ${factor === 'shells' ? 'bg-blue-900/40 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.2)]' : 'bg-white/5 border-white/10'}`} onClick={() => setFactor('shells')}>
                    <div className="h-64 flex items-center justify-center relative">
                      <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full z-10 shadow-[0_0_20px_rgba(234,179,8,0.5)]" />
                      <AnimatePresence>
                        {factor === 'shells' ? (
                          [80, 160, 240].map((r, i) => (
                            <motion.div key={i} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.3 }} className="absolute border border-blue-400/30 rounded-full" style={{ width: r, height: r }} />
                          ))
                        ) : (
                          <div className="absolute border border-white/10 rounded-full w-[80px] h-[80px]" />
                        )}
                      </AnimatePresence>
                    </div>
                    <h4 className="text-2xl font-bold text-blue-300 mb-3">1. Jumlah Orbit (Kulit)</h4>
                    <p className="text-slate-400">Semakin banyak orbit planet, semakin luas wilayah sistem tata surya (atom) tersebut.</p>
                  </div>

                  <div className={`p-10 rounded-[40px] transition-all cursor-pointer border-2 ${factor === 'charge' ? 'bg-orange-900/40 border-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.2)]' : 'bg-white/5 border-white/10'}`} onClick={() => setFactor('charge')}>
                    <div className="h-64 flex items-center justify-center relative">
                      <motion.div animate={factor === 'charge' ? { scale: [1, 1.4, 1], boxShadow: ['0 0 20px rgba(234,179,8,0.5)', '0 0 50px rgba(234,179,8,0.9)', '0 0 20px rgba(234,179,8,0.5)'] } : {}} transition={{ repeat: Infinity, duration: 1.5 }} className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full z-10" />
                      <motion.div animate={factor === 'charge' ? { scale: 0.65 } : { scale: 1 }} className="absolute border border-orange-400/30 rounded-full w-[240px] h-[240px]" />
                      <motion.div animate={factor === 'charge' ? { scale: 0.65 } : { scale: 1 }} className="absolute border border-orange-300/20 rounded-full w-[160px] h-[160px]" />
                    </div>
                    <h4 className="text-2xl font-bold text-orange-300 mb-3">2. Gravitasi Matahari (Inti)</h4>
                    <p className="text-slate-400">Semakin kuat gravitasi Matahari, planet ditarik lebih dekat sehingga orbit mengecil.</p>
                  </div>
                </motion.div>
              )}

              {scene === 4 && (
                <motion.div key="scene4" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="w-full max-w-2xl flex flex-col items-center gap-10">
                  <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 w-full flex flex-col items-center gap-6 relative">
                    {[
                      { name: 'Li', r: 50 },
                      { name: 'Na', r: 80 },
                      { name: 'K', r: 110 },
                      { name: 'Rb', r: 140 }
                    ].map((atom, i) => (
                      <motion.div key={atom.name} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.2 }} className="flex items-center gap-12 w-full justify-center">
                        <div className="w-12 font-black text-blue-400 text-xl">{atom.name}</div>
                        <div className="bg-gradient-to-br from-green-400 to-emerald-600 rounded-full shadow-[0_0_20px_rgba(52,211,153,0.3)]" style={{ width: atom.r, height: atom.r }} />
                      </motion.div>
                    ))}
                    <motion.div initial={{ height: 0 }} animate={{ height: '80%' }} className="absolute right-12 top-10 w-1.5 bg-gradient-to-b from-blue-500 to-green-500 rounded-full flex flex-col items-center justify-end">
                      <ArrowDown className="text-green-400 -mb-2" />
                      <div className="absolute -right-36 top-1/2 -translate-y-1/2 rotate-90 whitespace-nowrap text-green-400 font-black text-sm uppercase tracking-widest">Ekspansi Galaksi</div>
                    </motion.div>
                  </div>
                  <div className="text-center space-y-4">
                    <h3 className="text-3xl font-black text-white">Perjalanan ke Luar Galaksi</h3>
                    <p className="text-slate-400">Dalam satu golongan (atas ke bawah), jari-jari atom membesar karena jumlah orbit planet bertambah.</p>
                  </div>
                </motion.div>
              )}

              {scene === 5 && (
                <motion.div key="scene5" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} className="w-full max-w-4xl flex flex-col items-center gap-12">
                  <div className="bg-white/5 p-16 rounded-[40px] border border-white/10 w-full flex items-center justify-center gap-16 relative">
                    {[
                      { name: 'Li', r: 120, z: 3 },
                      { name: 'Be', r: 100, z: 4 },
                      { name: 'B', r: 85, z: 5 },
                      { name: 'C', r: 70, z: 6 },
                      { name: 'N', r: 55, z: 7 }
                    ].map((atom, i) => (
                      <motion.div key={atom.name} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.2 }} className="flex flex-col items-center gap-6">
                        <div className="relative flex items-center justify-center" style={{ width: atom.r, height: atom.r }}>
                          <motion.div animate={{ scale: [1, 1.3, 1], boxShadow: ['0 0 10px rgba(234,179,8,0.4)', '0 0 25px rgba(234,179,8,0.8)', '0 0 10px rgba(234,179,8,0.4)'] }} transition={{ repeat: Infinity, duration: 2 - (i * 0.2) }} className="w-5 h-5 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full z-10" />
                          <div className="absolute inset-0 border border-white/10 rounded-full" />
                        </div>
                        <div className="font-black text-blue-400">{atom.name}</div>
                      </motion.div>
                    ))}
                    <motion.div initial={{ width: 0 }} animate={{ width: '80%' }} className="absolute bottom-6 left-1/2 -translate-x-1/2 h-1.5 bg-gradient-to-r from-blue-500 to-red-500 rounded-full flex items-center justify-end">
                      <ArrowRight className="text-red-400 -mr-2" />
                      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-red-400 font-black text-sm uppercase tracking-widest">Kompresi Gravitasi</div>
                    </motion.div>
                  </div>
                  <div className="text-center space-y-4">
                    <h3 className="text-3xl font-black text-white">Penyusutan Ruang Angkasa</h3>
                    <p className="text-slate-400">Dalam satu periode (kiri ke kanan), jari-jari atom mengecil karena gravitasi Matahari (inti) makin kuat menarik planet (elektron).</p>
                  </div>
                </motion.div>
              )}

              {scene === 6 && (
                <motion.div key="scene6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full max-w-6xl space-y-8">
                  <div className="text-center space-y-3">
                    <h3 className="text-4xl font-black text-white uppercase tracking-tighter">Peta Navigasi Galaksi (Tabel Periodik)</h3>
                    <p className="text-slate-400">Perhatikan tren ukuran atom di seluruh galaksi. Semakin ke bawah dan ke kiri, ukuran atom semakin besar.</p>
                  </div>

                  <div className="overflow-x-auto pb-8">
                    <div className="grid grid-cols-18 gap-1 min-w-[1000px] relative">
                      {/* Trend Arrows */}
                      <div className="absolute -left-12 top-0 bottom-0 w-8 flex flex-col items-center justify-center gap-4">
                        <div className="h-full w-1 bg-gradient-to-b from-blue-500/20 to-blue-500 rounded-full relative">
                          <ArrowDown className="absolute -bottom-2 -left-1.5 text-blue-500" size={16} />
                        </div>
                        <span className="[writing-mode:vertical-lr] rotate-180 text-[10px] font-black text-blue-400 uppercase tracking-widest">Membesar</span>
                      </div>
                      <div className="absolute left-0 right-0 -bottom-10 h-8 flex items-center justify-center gap-4">
                        <div className="w-full h-1 bg-gradient-to-r from-blue-500 to-blue-500/20 rounded-full relative">
                          <ArrowLeft className="absolute -left-2 -top-1.5 text-blue-500" size={16} />
                        </div>
                        <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Membesar</span>
                      </div>

                      {elements.map((el) => {
                        // Approximate size for trend visualization
                        // Increases down (period), increases left (18-group)
                        const size = (el.period * 4) + (18 - el.group) * 1.5 + 8;
                        
                        return (
                          <div 
                            key={el.number} 
                            style={{ gridColumn: el.xpos, gridRow: el.ypos }}
                            className={`aspect-square border border-white/5 rounded-lg flex flex-col items-center justify-center p-1 relative group hover:bg-white/10 transition-all ${
                              el.category === 'lanthanide' || el.category === 'actinide' ? 'bg-purple-500/5' : 'bg-white/5'
                            }`}
                          >
                            <div 
                              className="rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.3)] mb-1"
                              style={{ width: size, height: size }}
                            />
                            <span className="text-[8px] font-black text-white leading-none">{el.symbol}</span>
                            <span className="text-[6px] text-slate-500 font-bold leading-none">{el.number}</span>
                            
                            {/* Tooltip */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-50 bg-slate-800 border border-white/10 p-2 rounded shadow-2xl whitespace-nowrap pointer-events-none">
                              <div className="text-[10px] font-black text-white">{el.name}</div>
                              <div className="text-[8px] text-slate-400">P{el.period} G{el.group}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {scene === 7 && quizPair && (
                <motion.div key="scene7" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-4xl space-y-12">
                  <div className="text-center space-y-3">
                    <h3 className="text-4xl font-black text-white">Uji Navigasi Galaksi!</h3>
                    <p className="text-slate-400">Pilih sistem (atom) yang memiliki wilayah (ukuran) lebih luas dan jelaskan alasannya.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-10">
                      <div className="flex justify-center gap-16 items-center h-72">
                        {['a', 'b'].map(key => (
                          <div key={key} className="flex flex-col items-center gap-4">
                            <div className={`p-6 rounded-[40px] bg-white/5 border-2 transition-all flex items-center justify-center ${selectedChoice === key ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_30px_rgba(59,130,246,0.2)]' : 'border-white/10'}`} style={{ width: 220, height: 220 }}>
                              <AtomIllustration shells={quizPair[key].shells} name={quizPair[key].name} r={quizPair[key].r} scale={1} />
                            </div>
                            <span className="text-sm font-black text-slate-500 tracking-widest uppercase">Sistem {key.toUpperCase()}</span>
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <button 
                          disabled={quizState === 'feedback'} 
                          onClick={() => setSelectedChoice('a')} 
                          className={`p-8 rounded-[32px] font-black text-white border-2 transition-all ${quizState === 'feedback' ? 'opacity-30' : selectedChoice === 'a' ? 'border-blue-500 bg-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'hover:border-blue-500/50 border-white/10 bg-white/5'}`}
                        >
                          Sistem A
                        </button>
                        <button 
                          disabled={quizState === 'feedback'} 
                          onClick={() => setSelectedChoice('b')} 
                          className={`p-8 rounded-[32px] font-black text-white border-2 transition-all ${quizState === 'feedback' ? 'opacity-30' : selectedChoice === 'b' ? 'border-blue-500 bg-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'hover:border-blue-500/50 border-white/10 bg-white/5'}`}
                        >
                          Sistem B
                        </button>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <h4 className="font-black text-slate-300 uppercase tracking-widest text-sm">Analisis Navigasi:</h4>
                      <div className="space-y-4">
                        {[
                          "Jumlah kulit lebih banyak",
                          "Muatan inti lebih kecil (gaya tarik lemah)",
                          "Muatan inti lebih besar (gaya tarik kuat)",
                          "Jumlah kulit lebih sedikit",
                          "Elektron valensi lebih banyak",
                          "Gaya tarik inti sangat kuat"
                        ].sort(() => Math.random() - 0.5).slice(0, 4).map(r => {
                          const options = [
                            "Jumlah kulit lebih banyak",
                            "Muatan inti lebih kecil (gaya tarik lemah)",
                            "Muatan inti lebih besar (gaya tarik kuat)",
                            "Jumlah kulit lebih sedikit",
                            "Elektron valensi lebih banyak",
                            "Gaya tarik inti sangat kuat"
                          ].filter(opt => opt !== quizPair.reason).sort(() => Math.random() - 0.5).slice(0, 3);
                          options.push(quizPair.reason);
                          return options.sort();
                        })[0].map(r => (
                          <button 
                            key={r} 
                            disabled={quizState === 'feedback'} 
                            onClick={() => setSelectedReason(r)} 
                            className={`w-full p-5 text-left rounded-2xl border-2 transition-all text-sm font-bold text-white ${quizState === 'feedback' ? 'opacity-30' : selectedReason === r ? 'border-blue-500 bg-blue-500/20' : 'hover:border-blue-500/50 border-white/10 bg-white/5'}`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>

                      {selectedChoice && selectedReason && quizState === 'question' && (
                        <motion.button
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          onClick={checkQuizAnswer}
                          className="w-full p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-[32px] font-black shadow-xl shadow-blue-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all uppercase tracking-widest"
                        >
                          Periksa Navigasi
                        </motion.button>
                      )}
                    </div>
                  </div>

                  {quizFeedback && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`p-8 rounded-[40px] flex items-center gap-6 border-2 ${quizFeedback.isCorrect ? 'bg-green-500/10 border-green-500 text-green-400' : 'bg-red-500/10 border-red-500 text-red-400'}`}>
                      {quizFeedback.isCorrect ? <CheckCircle2 className="text-green-500" size={32} /> : <AlertCircle className="text-red-500" size={32} />}
                      <div className="flex-1">
                        <p className="font-black text-xl">{quizFeedback.isCorrect ? "NAVIGASI BERHASIL!" : "NAVIGASI ERROR!"}</p>
                        <p className="text-sm font-medium opacity-90">{quizFeedback.msg}</p>
                      </div>
                      <button onClick={nextQuiz} className="px-8 py-3 bg-white text-slate-900 rounded-2xl font-black shadow-lg hover:scale-105 transition-all">
                        {quizFeedback.isCorrect ? "Misi Berikutnya" : "Ulangi Misi"}
                      </button>
                    </motion.div>
                  )}

                  <div className="flex justify-between items-center pt-10 border-t border-white/10">
                    <div className="flex items-center gap-6">
                      <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-sm font-black text-blue-400 tracking-widest uppercase">Misi: {quizScore} / 3</div>
                      <div className="text-xs text-slate-500 font-bold uppercase tracking-widest">Selesaikan 3 tantangan untuk lanjut ke Prediksi Galaksi!</div>
                    </div>
                    {quizScore >= 3 && (
                      <button onClick={() => setScene(8)} className="px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-black shadow-xl shadow-blue-600/20 hover:scale-105 transition-all uppercase tracking-widest">Mulai Prediksi</button>
                    )}
                  </div>
                </motion.div>
              )}

              {scene === 8 && (
                <motion.div key="scene8" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-4xl space-y-8">
                  <div className="text-center space-y-3">
                    <h3 className="text-4xl font-black text-white">Misi Akhir: Prediksi Galaksi</h3>
                    <p className="text-slate-400">Gunakan pengetahuanmu untuk memprediksi ukuran unsur fiktif yang baru ditemukan.</p>
                  </div>

                  {gameStage === 1 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/5 p-10 rounded-[40px] border border-white/10 flex flex-col items-center gap-8">
                      <div className="flex items-center gap-12">
                        <AtomIllustration shells={4} name="X" r={197} scale={1} hideSize={true} />
                        <div className="space-y-4">
                          <div className="px-6 py-3 bg-blue-500/20 border border-blue-500/50 rounded-2xl">
                            <span className="text-blue-300 font-bold">Unsur Fiktif:</span>
                            <span className="text-white font-black text-2xl ml-4 tracking-widest">X</span>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                              <div className="text-xs text-slate-500 uppercase font-bold">Periode</div>
                              <div className="text-2xl font-black text-white">4</div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                              <div className="text-xs text-slate-500 uppercase font-bold">Golongan</div>
                              <div className="text-2xl font-black text-white">2</div>
                            </div>
                          </div>
                          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
                            <div className="text-xs text-slate-500 uppercase font-bold">Nomor Atom</div>
                            <div className="text-2xl font-black text-white">20</div>
                          </div>
                        </div>
                      </div>
                      <button onClick={() => setGameStage(2)} className="px-12 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-600/20 hover:scale-105 transition-all uppercase tracking-widest">Mulai Prediksi</button>
                    </motion.div>
                  )}

                  {gameStage === 2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 space-y-6">
                          <h4 className="text-xl font-bold text-blue-300">Prediksi Ukuran:</h4>
                          <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                              <span className="text-slate-300 font-medium">Apakah X {'>'} Y (P3, G2)?</span>
                              <div className="flex gap-2">
                                <button onClick={() => setPredictions(p => ({ ...p, x_vs_y: true }))} className={`px-4 py-2 rounded-xl font-bold transition-all ${predictions.x_vs_y === true ? 'bg-green-500 text-white' : 'bg-white/5 text-slate-400'}`}>Ya</button>
                                <button onClick={() => setPredictions(p => ({ ...p, x_vs_y: false }))} className={`px-4 py-2 rounded-xl font-bold transition-all ${predictions.x_vs_y === false ? 'bg-red-500 text-white' : 'bg-white/5 text-slate-400'}`}>Tidak</button>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                              <span className="text-slate-300 font-medium">Apakah X {'>'} Z (P4, G17)?</span>
                              <div className="flex gap-2">
                                <button onClick={() => setPredictions(p => ({ ...p, x_vs_z: true }))} className={`px-4 py-2 rounded-xl font-bold transition-all ${predictions.x_vs_z === true ? 'bg-green-500 text-white' : 'bg-white/5 text-slate-400'}`}>Ya</button>
                                <button onClick={() => setPredictions(p => ({ ...p, x_vs_z: false }))} className={`px-4 py-2 rounded-xl font-bold transition-all ${predictions.x_vs_z === false ? 'bg-red-500 text-white' : 'bg-white/5 text-slate-400'}`}>Tidak</button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 space-y-6">
                          <h4 className="text-xl font-bold text-purple-300">Urutkan (Kecil ke Besar):</h4>
                          <p className="text-xs text-slate-500 italic">💡 Petunjuk: Tekan dan geser elemen untuk mengurutkan.</p>
                          <Reorder.Group axis="y" values={gameElements} onReorder={setGameElements} className="space-y-3">
                            {gameElements.map((item) => (
                              <Reorder.Item key={item.id} value={item} className="p-4 bg-white/10 rounded-2xl border border-white/10 cursor-grab active:cursor-grabbing flex items-center justify-between">
                                <span className="font-black text-white">{item.name}</span>
                                <div className="text-[10px] text-slate-500 uppercase font-bold">P{item.period} G{item.group}</div>
                              </Reorder.Item>
                            ))}
                          </Reorder.Group>
                        </div>
                      </div>

                      {gameValidation && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`p-6 rounded-3xl border-2 flex items-center gap-4 ${gameValidation.isCorrect ? 'bg-green-500/10 border-green-500/50 text-green-400' : 'bg-red-500/10 border-red-500/50 text-red-400'}`}>
                          {gameValidation.isCorrect ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                          <p className="text-sm font-bold">{gameValidation.msg}</p>
                        </motion.div>
                      )}

                      <div className="flex justify-center gap-6">
                        {!gameValidation?.isCorrect ? (
                          <button onClick={handleCheckGameStage2} className="px-12 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-600/20 hover:scale-105 transition-all uppercase tracking-widest">Periksa Prediksi</button>
                        ) : (
                          <button onClick={() => setGameStage(3)} className="px-12 py-4 bg-purple-600 text-white rounded-2xl font-black shadow-xl shadow-purple-600/20 hover:scale-105 transition-all uppercase tracking-widest">Lanjut ke Analisis Ilmiah</button>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {gameStage === 3 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
                      <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 space-y-8">
                        <div className="text-center">
                          <h4 className="text-2xl font-black text-white mb-2">Analisis Ilmiah</h4>
                          <p className="text-slate-400">Ketikkan alasan ilmiah mengapa Unsur X lebih besar dari Y dan Z.</p>
                        </div>
                        <textarea 
                          value={typedReason}
                          onChange={(e) => setTypedReason(e.target.value)}
                          placeholder="Tuliskan alasanmu di sini (misal: jumlah kulit, muatan inti...)"
                          className="w-full h-40 bg-white/5 border border-white/10 rounded-3xl p-6 text-white placeholder:text-slate-600 focus:border-blue-500 outline-none transition-all resize-none font-medium"
                        />
                      </div>

                      <div className="flex justify-center">
                        <button disabled={typedReason.length < 10} onClick={() => setShowReflection(true)} className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-black shadow-xl shadow-blue-600/20 hover:scale-105 transition-all uppercase tracking-widest disabled:opacity-30">Selesaikan Level 2</button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="p-10 bg-black/40 border-t border-white/10 flex justify-between items-center">
            {scene !== 7 ? (
              <button disabled={scene === 1} onClick={() => setScene(s => s - 1)} className="px-8 py-4 bg-white/5 text-slate-300 rounded-2xl font-black border border-white/10 disabled:opacity-20 hover:bg-white/10 transition-all uppercase tracking-widest text-xs">Kembali</button>
            ) : (
              <div className="w-[120px]" />
            )}
            <div className="text-slate-500 font-black text-xs uppercase tracking-[0.3em]">Sektor {scene} / 8</div>
            {scene < 8 ? (
              scene !== 7 ? (
                <button onClick={() => setScene(s => s + 1)} className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-600/20 flex items-center gap-3 hover:bg-blue-500 transition-all uppercase tracking-widest text-xs">Lanjut <ArrowRight size={18}/></button>
              ) : (
                <div className="w-[120px]" />
              )
            ) : (
              <div className="w-[120px]" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


const Level3Content = ({ onComplete, user, key }: { onComplete: () => void, user: any, key?: string }) => {
  const [scene, setScene] = useState(1);
  const [energy, setEnergy] = useState(20);
  const [isLaunched, setIsLaunched] = useState(false);
  const [success, setSuccess] = useState<boolean | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [showReflection, setShowReflection] = useState(false);

  const handleReflectionComplete = async (reflection: string) => {
    if (user) {
      await recordResult({
        name: user.name,
        class: user.class,
        level: 3,
        score: 100,
        reflection
      });
    }
    onComplete();
  };
  
  // Game State
  const [gameLevel, setGameLevel] = useState(1);
  const [missionStatus, setMissionStatus] = useState<'playing' | 'failed' | 'success'>('playing');
  const [selectedAtomId, setSelectedAtomId] = useState<number | null>(null);
  const [selectedFactor, setSelectedFactor] = useState<string | null>(null);
  const [electronCount, setElectronCount] = useState(0);
  const [jumpPredicted, setJumpPredicted] = useState<number | null>(null);

  const gameAtoms = [
    { id: 1, name: 'Li', ie: 520, r: 152, z: 3, p: 2, g: 1, color: 'from-blue-400 to-blue-600' },
    { id: 2, name: 'K', ie: 419, r: 227, z: 19, p: 4, g: 1, color: 'from-emerald-400 to-emerald-600' },
    { id: 3, name: 'F', ie: 1681, r: 71, z: 9, p: 2, g: 17, color: 'from-red-400 to-red-600' },
    { id: 4, name: 'Cl', ie: 1251, r: 99, z: 17, p: 3, g: 17, color: 'from-orange-400 to-orange-600' },
    { id: 5, name: 'Na', ie: 496, r: 186, z: 11, p: 3, g: 1, color: 'from-yellow-400 to-yellow-600' },
  ];

  const handleLaunch = (threshold: number, atomName?: string) => {
    setIsLaunched(true);
    setTimeout(() => {
      const isSuccess = energy >= (threshold / 10); // Scale threshold to 0-100 for slider
      setSuccess(isSuccess);
      
      if (isSuccess) {
        setFeedbackMsg(`Energi ${energy * 10} kJ/mol cukup untuk mengatasi gaya tarik inti ${atomName || 'atom ini'}. Inilah yang disebut Energi Ionisasi!`);
      } else {
        setFeedbackMsg(`Energi ${energy * 10} kJ/mol belum cukup. Gaya tarik inti masih lebih kuat dari dorongan roket. Butuh lebih banyak energi!`);
      }
    }, 1000);
  };

  const resetLaunch = () => {
    setIsLaunched(false);
    setSuccess(null);
  };

  const resetMission = () => {
    setMissionStatus('playing');
    setIsLaunched(false);
    setSuccess(null);
    setEnergy(20);
    setSelectedAtomId(null);
    setSelectedFactor(null);
    setElectronCount(0);
    setJumpPredicted(null);
  };

  const handleLevel2 = () => {
    if (selectedAtomId === null || selectedFactor === null) return;
    setIsLaunched(true);
    
    setTimeout(() => {
      const isAtomCorrect = selectedAtomId === 2; // K is easier than Li
      const isFactorCorrect = selectedFactor === 'Jari-jari atom';

      if (isAtomCorrect && isFactorCorrect) {
        setSuccess(true);
        setMissionStatus('success');
        setFeedbackMsg("Luar biasa! Analisis faktor jari-jari benar. Atom K lebih besar sehingga elektron lebih mudah lepas.");
      } else {
        setSuccess(false);
        setMissionStatus('failed');
        setFeedbackMsg("Mission Failed! Analisis faktor salah. Ingat: atom lebih besar lebih mudah melepas elektron.");
      }
    }, 1000);
  };

  const handleLevel3 = () => {
    if (selectedAtomId === null) return;
    setIsLaunched(true);
    
    // Li (P2G1) vs Cl (P3G17)
    // Li IE: 520, Cl IE: 1251
    // Li is easier
    
    setTimeout(() => {
      const isAtomCorrect = selectedAtomId === 1;

      if (isAtomCorrect) {
        setSuccess(true);
        setMissionStatus('success');
        setFeedbackMsg("Misi Berhasil! Kamu berhasil mengatasi konflik faktor antara ukuran dan muatan inti.");
      } else {
        setSuccess(false);
        setMissionStatus('failed');
        setFeedbackMsg("Mission Failed! Analisis konflik faktor salah. Meskipun Cl lebih besar, muatan intinya jauh lebih kuat.");
      }
    }, 1000);
  };

  const handleLevel4 = () => {
    if (jumpPredicted === null) return;
    setIsLaunched(true);
    
    // Na (Z=11): 1s2 2s2 2p6 3s1
    // 1st IE: 496 (Valence)
    // 2nd IE: 4562 (Core - HUGE JUMP)
    
    setTimeout(() => {
      if (jumpPredicted === 2) {
        setSuccess(true);
        setMissionStatus('success');
        setFeedbackMsg("Sempurna! Kamu memprediksi lonjakan energi pada elektron ke-2 (elektron inti) dengan tepat.");
      } else {
        setSuccess(false);
        setMissionStatus('failed');
        setFeedbackMsg("Mission Failed! Lonjakan energi terjadi saat kita mulai mengambil elektron dari kulit bagian dalam.");
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#020617] p-6 md:p-10 relative overflow-hidden">
      {showReflection && <ReflectionModal level={3} onComplete={handleReflectionComplete} />}
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-white/10 pb-10">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-4xl font-black tracking-tighter uppercase italic flex items-center gap-3">
              <Target className="text-blue-500" size={40} />
              Misi: Energi Ionisasi
            </h2>
            <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">Sektor {scene} / 8 — Operasi Pelepasan Elektron</p>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
              <div key={s} className={`h-2 w-6 rounded-full transition-all ${scene >= s ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* Scene 1: Hook */}
          {scene === 1 && (
            <motion.div key="scene1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center justify-center space-y-12 py-20">
              <div className="relative w-64 h-64 flex items-center justify-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full shadow-[0_0_30px_rgba(59,130,246,0.5)] z-10" />
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute w-full h-full border border-white/10 rounded-full">
                  <motion.div 
                    animate={{ y: [0, -400], opacity: [1, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeIn" }}
                    className="absolute top-0 left-1/2 -ml-4 flex flex-col items-center"
                  >
                    <Rocket className="text-red-500 mb-2" size={32} />
                    <div className="w-4 h-4 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
                  </motion.div>
                </motion.div>
              </div>
              <div className="text-center space-y-6 max-w-2xl">
                <h3 className="text-3xl font-black leading-tight italic">“Mengapa ada elektron yang mudah dilepaskan, tetapi ada yang sangat sulit dilepaskan?”</h3>
                <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-3xl space-y-3">
                  <p className="text-slate-300 font-medium">
                    <span className="text-blue-400 font-bold italic">Roket</span> dalam simulasi ini melambangkan <span className="text-white font-bold">Energi Luar</span> yang mencoba menarik elektron keluar dari pengaruh gaya tarik inti atom.
                  </p>
                  <p className="text-xs text-slate-500 uppercase font-black tracking-widest">Misi: Temukan energi yang tepat untuk membebaskan elektron!</p>
                </div>
                <button onClick={() => setScene(2)} className="px-12 py-5 bg-blue-600 text-white rounded-[32px] font-black shadow-xl shadow-blue-600/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest">Mulai Eksplorasi</button>
              </div>
            </motion.div>
          )}

          {/* Scene 2: Pengertian */}
          {scene === 2 && (
            <motion.div key="scene2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-10">
              <div className="space-y-8">
                <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 space-y-6">
                  <h3 className="text-2xl font-black text-blue-400 uppercase italic">Apa itu Energi Ionisasi?</h3>
                  <p className="text-slate-300 leading-relaxed text-lg">
                    <span className="text-white font-bold">Energi Ionisasi</span> adalah energi minimum yang diperlukan untuk melepaskan satu elektron dari atom dalam fase gas.
                  </p>
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-500">
                      <span>Energi Diberikan</span>
                      <span>{energy} kJ/mol</span>
                    </div>
                    <input type="range" min="0" max="100" value={energy} onChange={(e) => { setEnergy(parseInt(e.target.value)); resetLaunch(); }} className="w-full accent-blue-500" />
                    <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${energy}%` }} className="h-full bg-gradient-to-r from-blue-600 to-purple-600" />
                    </div>
                  </div>
                  <button onClick={() => handleLaunch(520, 'Litium')} disabled={isLaunched} className="w-full py-5 bg-white text-black rounded-3xl font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all disabled:opacity-50">Tembakkan Roket!</button>
                </div>
                {success && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-6 bg-blue-500/10 border border-blue-500/30 rounded-3xl space-y-3">
                    <div className="flex items-center gap-2 text-blue-400 font-black uppercase text-xs">
                      <Info size={16} />
                      <span>Analisis Energi</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed italic">
                      "Setiap atom memiliki ambang batas energi tertentu. Untuk Litium, dibutuhkan minimal 520 kJ/mol agar elektron bisa lepas dari pengaruh inti."
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="bg-slate-900/50 rounded-[40px] border border-white/5 flex flex-col items-center justify-center p-10 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)]" />
                <div className="relative w-64 h-64 flex items-center justify-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-full z-10 shadow-[0_0_40px_rgba(59,130,246,0.3)] flex items-center justify-center">
                    <span className="text-xs font-black text-white">Li</span>
                  </div>
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="absolute w-full h-full border border-white/10 rounded-full">
                    <motion.div 
                      animate={isLaunched ? (success ? { y: -400, opacity: 0 } : { y: -20, transition: { repeat: 1, repeatType: 'reverse', duration: 0.5 } }) : {}}
                      className="absolute top-0 left-1/2 -ml-2 w-4 h-4 bg-yellow-400 rounded-full"
                    >
                      {isLaunched && (
                        <motion.div 
                          initial={{ y: 100, opacity: 0 }} 
                          animate={{ y: -10, opacity: 1 }} 
                          className="absolute -top-10 left-1/2 -translate-x-1/2"
                        >
                          <Rocket className="text-red-500" size={32} />
                        </motion.div>
                      )}
                    </motion.div>
                  </motion.div>
                </div>
                <div className="mt-4 px-4 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-[10px] font-black text-blue-400 uppercase tracking-widest">Atom Litium (Li)</div>
                {success !== null && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`mt-10 p-6 rounded-3xl font-bold text-center border-2 ${success ? 'bg-green-500/10 border-green-500 text-green-400' : 'bg-red-500/10 border-red-500 text-red-400'}`}>
                    <p className="uppercase tracking-widest text-sm mb-2">{success ? "Berhasil! Elektron Terlepas" : "Gagal! Energi Kurang"}</p>
                    <p className="text-xs opacity-80 font-medium">{feedbackMsg}</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* Scene 3: Faktor */}
          {scene === 3 && (
            <motion.div key="scene3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-12 py-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Faktor 1: Jari-jari */}
                <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 space-y-8 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity">
                    <div className="w-24 h-24 border-2 border-dashed border-blue-500/30 rounded-full animate-spin-slow" />
                  </div>
                  
                  <h4 className="text-2xl font-black text-blue-400 uppercase italic tracking-tighter flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                      <div className="w-6 h-6 border-2 border-white rounded-full" />
                    </div>
                    Faktor 1: Jari-Jari Atom
                  </h4>

                  <div className="flex justify-around items-center h-64 bg-black/20 rounded-[32px] border border-white/5 p-8">
                    {/* Small Atom */}
                    <div className="flex flex-col items-center gap-6">
                      <div className="w-24 h-24 rounded-full border-2 border-white/10 flex items-center justify-center relative bg-blue-500/5">
                        <div className="w-6 h-6 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10" />
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="absolute w-full h-full"
                        >
                          <div className="absolute top-0 left-1/2 -ml-1.5 w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_8px_rgba(250,204,21,1)]" />
                        </motion.div>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] font-black uppercase text-blue-400 tracking-widest">Jari-jari Kecil</p>
                        <p className="text-[8px] font-bold text-slate-500 uppercase">Tarikan Kuat</p>
                      </div>
                    </div>

                    <div className="h-12 w-px bg-white/10" />

                    {/* Large Atom - Escaping Electron */}
                    <div className="flex flex-col items-center gap-6">
                      <div className="w-40 h-40 rounded-full border-2 border-white/10 flex items-center justify-center relative bg-blue-500/5">
                        <div className="w-6 h-6 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.3)] z-10" />
                        {/* Escaping Animation */}
                        <motion.div 
                          animate={{ 
                            rotate: [0, 360, 720, 1080],
                            x: [0, 0, 0, 250],
                            y: [0, 0, 0, -250],
                            scale: [1, 1, 1, 0.5],
                            opacity: [1, 1, 1, 0]
                          }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute w-full h-full"
                        >
                          <div className="absolute top-0 left-1/2 -ml-2 w-4 h-4 bg-yellow-400 rounded-full shadow-[0_0_15px_rgba(250,204,21,1)]" />
                          <Rocket className="absolute -top-10 left-1/2 -translate-x-1/2 text-red-500 opacity-0 animate-pulse" size={24} />
                        </motion.div>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] font-black uppercase text-orange-400 tracking-widest">Jari-jari Besar</p>
                        <p className="text-[8px] font-bold text-slate-500 uppercase">Tarikan Lemah</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-500/10 p-6 rounded-3xl border border-blue-500/20">
                    <p className="text-slate-300 text-sm leading-relaxed">
                      “Semakin <span className="text-white font-bold">jauh</span> elektron dari inti, gaya tarik inti semakin <span className="text-red-400 font-bold">lemah</span>. Akibatnya, elektron lebih mudah <span className="text-blue-400 font-black italic uppercase tracking-tighter">kabur</span> dari orbitnya!”
                    </p>
                  </div>
                </div>

                {/* Faktor 2: Muatan Inti */}
                <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 space-y-8 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity">
                    <Plus className="text-purple-500 animate-pulse" size={48} />
                  </div>

                  <h4 className="text-2xl font-black text-purple-400 uppercase italic tracking-tighter flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                      <Plus className="text-white" size={24} />
                    </div>
                    Faktor 2: Muatan Inti
                  </h4>

                  <div className="flex justify-around items-center h-64 bg-black/20 rounded-[32px] border border-white/5 p-8">
                    {/* Weak Charge - Escaping Electron */}
                    <div className="flex flex-col items-center gap-6">
                      <div className="w-24 h-24 rounded-full border-2 border-white/10 flex items-center justify-center relative bg-purple-500/5">
                        <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center border border-purple-500/30 z-10">
                          <Plus className="text-purple-500" size={12} />
                        </div>
                        <motion.div 
                          animate={{ 
                            rotate: [0, 180, 360],
                            x: [0, 50, 200],
                            y: [0, -50, -200],
                            opacity: [1, 1, 0]
                          }}
                          transition={{ duration: 3, repeat: Infinity, ease: "easeIn" }}
                          className="absolute w-full h-full"
                        >
                          <div className="absolute top-0 left-1/2 -ml-1.5 w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
                        </motion.div>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] font-black uppercase text-purple-400 tracking-widest">Muatan Lemah</p>
                        <p className="text-[8px] font-bold text-slate-500 uppercase">Gaya Tarik Rendah</p>
                      </div>
                    </div>

                    <div className="h-12 w-px bg-white/10" />

                    {/* Strong Charge */}
                    <div className="flex flex-col items-center gap-6">
                      <div className="w-24 h-24 rounded-full border-2 border-white/10 flex items-center justify-center relative bg-purple-500/5">
                        <motion.div 
                          animate={{ scale: [1, 1.2, 1], boxShadow: ['0 0 10px rgba(168,85,247,0.3)', '0 0 30px rgba(168,85,247,0.6)', '0 0 10px rgba(168,85,247,0.3)'] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center z-10"
                        >
                          <Plus className="text-white" size={24} />
                        </motion.div>
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          className="absolute w-full h-full"
                        >
                          <div className="absolute top-0 left-1/2 -ml-1.5 w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_12px_rgba(250,204,21,1)]" />
                        </motion.div>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] font-black uppercase text-white tracking-widest">Muatan Kuat</p>
                        <p className="text-[8px] font-bold text-slate-500 uppercase">Gaya Tarik Tinggi</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-500/10 p-6 rounded-3xl border border-purple-500/20">
                    <p className="text-slate-300 text-sm leading-relaxed">
                      “Semakin <span className="text-white font-bold">besar</span> muatan inti (jumlah proton), gaya tarik terhadap elektron semakin <span className="text-purple-400 font-bold">kuat</span>. Elektron pun menjadi sangat <span className="text-white font-black italic uppercase tracking-tighter">sulit kabur</span>!”
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center pt-8">
                <button onClick={() => setScene(4)} className="px-12 py-5 bg-blue-600 text-white rounded-[32px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20 flex items-center gap-3 group">
                  Lanjut ke Analisis Tren <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </button>
              </div>
            </motion.div>
          )}

          {/* Scene 4: Tren Golongan */}
          {scene === 4 && (
            <motion.div key="scene4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-10">
              <div className="flex flex-col items-center justify-center space-y-8">
                <div className="bg-white/5 p-6 rounded-3xl border border-white/10 w-48 space-y-4">
                  {[1, 2, 3, 4].map(i => (
                    <motion.div 
                      key={i} 
                      initial={{ scale: 0.8 }} 
                      animate={{ scale: 1 + (i * 0.1) }} 
                      className="h-16 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-2xl border border-white/10 flex items-center justify-center relative overflow-hidden"
                    >
                      <div className="w-4 h-4 bg-blue-500 rounded-full" />
                      <motion.div 
                        animate={{ x: [0, 100], opacity: [1, 0] }} 
                        transition={{ duration: 3 - (i * 0.5), repeat: Infinity, ease: "easeIn" }} 
                        className="absolute flex items-center"
                      >
                        <div className="w-2 h-2 bg-yellow-400 rounded-full mr-1" />
                        <Rocket className="text-red-500 rotate-90" size={12} />
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <ArrowDown className="text-blue-500" size={32} />
                  <span className="text-xs font-black uppercase tracking-widest text-blue-400">Energi Ionisasi Menurun</span>
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-8">
                <h3 className="text-3xl font-black text-blue-400 uppercase italic">Tren dalam Golongan</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Dari <span className="text-white font-bold">atas ke bawah</span> dalam satu golongan:
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-blue-500"/></div>
                    <p className="text-slate-400">Jumlah kulit atom bertambah (jari-jari membesar).</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-blue-500"/></div>
                    <p className="text-slate-400">Gaya tarik inti terhadap elektron terluar melemah.</p>
                  </li>
                  <li className="flex items-start gap-4 border-t border-white/10 pt-4">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-1"><CheckCircle2 size={12} className="text-green-500"/></div>
                    <p className="text-white font-bold italic">Kesimpulan: Elektron semakin mudah dilepaskan.</p>
                  </li>
                </ul>
              </div>
            </motion.div>
          )}

          {/* Scene 5: Tren Periode */}
          {scene === 5 && (
            <motion.div key="scene5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-10">
              <div className="flex flex-col justify-center space-y-8 order-2 lg:order-1">
                <h3 className="text-3xl font-black text-purple-400 uppercase italic">Tren dalam Periode</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Dari <span className="text-white font-bold">kiri ke kanan</span> dalam satu periode:
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-purple-500"/></div>
                    <p className="text-slate-400">Muatan inti efektif bertambah (inti semakin positif).</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-purple-500"/></div>
                    <p className="text-slate-400">Jari-jari atom mengecil, tarikan inti semakin kuat.</p>
                  </li>
                  <li className="flex items-start gap-4 border-t border-white/10 pt-4">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-1"><CheckCircle2 size={12} className="text-green-500"/></div>
                    <p className="text-white font-bold italic">Kesimpulan: Elektron semakin sulit dilepaskan.</p>
                  </li>
                </ul>
                <button onClick={() => setScene(6)} className="mt-8 py-5 bg-blue-600 text-white rounded-[32px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl flex items-center justify-center gap-3">
                  ▶ Mulai Misi Game <ArrowRight size={20} />
                </button>
              </div>
              <div className="flex flex-col items-center justify-center space-y-8 order-1 lg:order-2">
                <div className="bg-white/5 p-6 rounded-3xl border border-white/10 flex gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <motion.div 
                      key={i} 
                      initial={{ scale: 1.2 }} 
                      animate={{ scale: 1.2 - (i * 0.1) }} 
                      className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-2xl border border-white/10 flex items-center justify-center relative overflow-hidden"
                    >
                      <div className="w-4 h-4 bg-purple-500 rounded-full" />
                      <motion.div 
                        animate={{ x: [0, 100], opacity: [1, 0] }} 
                        transition={{ duration: 1 + (i * 0.5), repeat: Infinity, ease: "easeIn" }} 
                        className="absolute flex items-center"
                      >
                        <div className="w-2 h-2 bg-yellow-400 rounded-full mr-1" />
                        <Rocket className="text-red-500 rotate-90" size={12} />
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <ArrowRight className="text-purple-500" size={32} />
                  <span className="text-xs font-black uppercase tracking-widest text-purple-400">Energi Ionisasi Meningkat</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Scene 6: Game Level 1 - Perbandingan Dua Unsur */}
          {scene === 6 && (
            <motion.div key="scene6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-10 py-10">
              <div className="text-center space-y-3">
                <h3 className="text-4xl font-black text-white uppercase italic">Level 1: Perbandingan Dua Unsur</h3>
                <p className="text-slate-400">Tentukan atom mana yang lebih mudah melepas elektron berdasarkan faktor periodik.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="grid grid-cols-2 gap-4">
                  {[gameAtoms[0], gameAtoms[1]].map(atom => (
                    <button 
                      key={atom.id}
                      onClick={() => { setSelectedAtomId(atom.id); setIsLaunched(false); setSuccess(null); }}
                      className={`p-6 rounded-[32px] border-2 transition-all flex flex-col items-center gap-4 ${selectedAtomId === atom.id ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 bg-white/5 hover:border-white/20'}`}
                    >
                      <div className={`w-16 h-16 bg-gradient-to-br ${atom.color} rounded-full flex items-center justify-center shadow-lg`}>
                        <span className="text-xl font-black text-white">{atom.name}</span>
                      </div>
                      <div className="text-center space-y-1">
                        <div className="text-[10px] font-black text-slate-500 uppercase">P{atom.p} G{atom.g}</div>
                        <div className="text-xs font-bold text-slate-300">Radius: {atom.r} pm</div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="space-y-6">
                  <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 space-y-6">
                    <h4 className="text-sm font-black text-slate-500 uppercase tracking-widest">Pilih Faktor Dominan:</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {['Jari-jari atom', 'Muatan inti', 'Posisi periode', 'Posisi golongan'].map(f => (
                        <button 
                          key={f}
                          onClick={() => setSelectedFactor(f)}
                          className={`p-4 text-xs font-bold rounded-xl border-2 transition-all ${selectedFactor === f ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-white/10 bg-white/5 text-slate-400'}`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                    <button 
                      onClick={handleLevel2}
                      disabled={!selectedAtomId || !selectedFactor || isLaunched || missionStatus !== 'playing'}
                      className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black uppercase tracking-widest hover:bg-blue-500 transition-all disabled:opacity-50"
                    >
                      Eksekusi Misi
                    </button>
                  </div>

                  {missionStatus !== 'playing' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`p-8 rounded-[32px] border-2 space-y-4 ${missionStatus === 'success' ? 'bg-green-500/10 border-green-500/50' : 'bg-red-500/10 border-red-500/50'}`}>
                      <div className="flex items-center gap-3">
                        {missionStatus === 'success' ? <CheckCircle2 className="text-green-500" size={24} /> : <AlertCircle className="text-red-500" size={24} />}
                        <h4 className="text-xl font-black uppercase italic">{missionStatus === 'success' ? "Berhasil!" : "Mission Failed!"}</h4>
                      </div>
                      <p className="text-slate-300 font-medium">{feedbackMsg}</p>
                      {missionStatus === 'success' ? (
                        <button onClick={() => { setScene(7); resetMission(); }} className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest hover:bg-green-500 hover:text-white transition-all">Lanjut ke Level 2</button>
                      ) : (
                        <button onClick={resetMission} className="w-full py-4 bg-red-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-red-500 transition-all flex items-center justify-center gap-2">
                          <RotateCcw size={18} /> Ulangi Level
                        </button>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Scene 7: Game Level 2 - Konflik Faktor */}
          {scene === 7 && (
            <motion.div key="scene7" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-10 py-10">
              <div className="text-center space-y-3">
                <h3 className="text-4xl font-black text-white uppercase italic">Level 2: Konflik Faktor</h3>
                <p className="text-slate-400">Analisis konflik antara ukuran vs muatan inti. Pilih atom dengan IE lebih rendah.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="grid grid-cols-2 gap-4">
                  {[gameAtoms[0], gameAtoms[3]].map(atom => (
                    <button 
                      key={atom.id}
                      onClick={() => { setSelectedAtomId(atom.id); setIsLaunched(false); setSuccess(null); }}
                      className={`p-8 rounded-[40px] border-2 transition-all flex flex-col items-center gap-6 ${selectedAtomId === atom.id ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 bg-white/5 hover:border-white/20'}`}
                    >
                      <div className={`w-20 h-20 bg-gradient-to-br ${atom.color} rounded-full flex items-center justify-center shadow-xl relative`}>
                        <span className="text-2xl font-black text-white">{atom.name}</span>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                          <Plus size={12} className="text-white" />
                        </div>
                      </div>
                      <div className="text-center space-y-2">
                        <div className="px-4 py-1 bg-white/5 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest">P{atom.p} G{atom.g}</div>
                        <div className="text-sm font-bold text-slate-400">Muatan Inti: +{atom.z}</div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="space-y-8">
                  <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 space-y-8">
                    <button 
                      onClick={handleLevel3}
                      disabled={!selectedAtomId || isLaunched || missionStatus !== 'playing'}
                      className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black uppercase tracking-widest hover:bg-blue-500 transition-all disabled:opacity-50"
                    >
                      Luncurkan Misi
                    </button>
                  </div>

                  {missionStatus !== 'playing' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`p-8 rounded-[32px] border-2 space-y-4 ${missionStatus === 'success' ? 'bg-green-500/10 border-green-500/50' : 'bg-red-500/10 border-red-500/50'}`}>
                      <div className="flex items-center gap-3">
                        {missionStatus === 'success' ? <CheckCircle2 className="text-green-500" size={24} /> : <AlertCircle className="text-red-500" size={24} />}
                        <h4 className="text-xl font-black uppercase italic">{missionStatus === 'success' ? "Berhasil!" : "Mission Failed!"}</h4>
                      </div>
                      <p className="text-slate-300 font-medium">{feedbackMsg}</p>
                      {missionStatus === 'success' ? (
                        <button onClick={() => { setScene(8); resetMission(); }} className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest hover:bg-green-500 hover:text-white transition-all">Lanjut ke Level Terakhir</button>
                      ) : (
                        <button onClick={resetMission} className="w-full py-4 bg-red-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-red-500 transition-all flex items-center justify-center gap-2">
                          <RotateCcw size={18} /> Ulangi Level
                        </button>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Scene 8: Game Level 3 - Lonjakan Energi Ionisasi */}
          {scene === 8 && (
            <motion.div key="scene8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-10 py-10">
              <div className="text-center space-y-3">
                <h3 className="text-4xl font-black text-white uppercase italic">Level 3: Lonjakan Energi</h3>
                <p className="text-slate-400">Prediksi kapan lonjakan energi ionisasi drastis akan terjadi pada atom Natrium (Na).</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="bg-slate-900/50 rounded-[40px] border border-white/5 p-10 flex flex-col items-center justify-center space-y-8">
                  <div className="relative w-48 h-48 flex items-center justify-center">
                    <div className="w-16 h-16 bg-yellow-500 rounded-full z-10 shadow-xl flex items-center justify-center">
                      <span className="text-xl font-black text-white">Na</span>
                    </div>
                    {/* Shells */}
                    <div className="absolute w-32 h-32 border border-white/10 rounded-full" />
                    <div className="absolute w-48 h-48 border border-white/10 rounded-full" />
                    
                    {/* Electrons */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div 
                        key={i}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3 + i, repeat: Infinity, ease: "linear" }}
                        className="absolute w-full h-full"
                        style={{ width: i === 0 ? '192px' : '128px', height: i === 0 ? '192px' : '128px' }}
                      >
                        <div className={`w-3 h-3 bg-blue-400 rounded-full absolute top-0 left-1/2 -ml-1.5 ${electronCount > i ? 'opacity-0' : 'opacity-100'}`} />
                      </motion.div>
                    ))}
                  </div>
                  <div className="text-center space-y-2">
                    <div className="text-xs font-black text-slate-500 uppercase tracking-widest">Konfigurasi Na (Z=11)</div>
                    <div className="text-lg font-bold text-blue-400 italic">2, 8, 1</div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 space-y-6">
                    <h4 className="text-sm font-black text-slate-500 uppercase tracking-widest">Prediksi Lonjakan Energi:</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {[
                        { id: 1, label: "Elektron ke-1 (Valensi)" },
                        { id: 2, label: "Elektron ke-2 (Kulit Dalam)" },
                        { id: 3, label: "Elektron ke-3 (Kulit Dalam)" }
                      ].map(opt => (
                        <button 
                          key={opt.id}
                          onClick={() => setJumpPredicted(opt.id)}
                          className={`p-5 text-left font-bold rounded-2xl border-2 transition-all ${jumpPredicted === opt.id ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-white/10 bg-white/5 text-slate-400'}`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <button 
                      onClick={handleLevel4}
                      disabled={jumpPredicted === null || isLaunched || missionStatus !== 'playing'}
                      className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black uppercase tracking-widest hover:bg-blue-500 transition-all disabled:opacity-50"
                    >
                      Uji Prediksi
                    </button>
                  </div>

                  {missionStatus !== 'playing' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`p-8 rounded-[32px] border-2 space-y-4 ${missionStatus === 'success' ? 'bg-green-500/10 border-green-500/50' : 'bg-red-500/10 border-red-500/50'}`}>
                      <div className="flex items-center gap-3">
                        {missionStatus === 'success' ? <CheckCircle2 className="text-green-500" size={24} /> : <AlertCircle className="text-red-500" size={24} />}
                        <h4 className="text-xl font-black uppercase italic">{missionStatus === 'success' ? "Misi Berhasil!" : "Mission Failed!"}</h4>
                      </div>
                      <p className="text-slate-300 font-medium">{feedbackMsg}</p>
                      {missionStatus === 'success' ? (
                        <button onClick={() => setShowReflection(true)} className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest hover:bg-green-500 hover:text-white transition-all">Selesaikan Level 3</button>
                      ) : (
                        <button onClick={resetMission} className="w-full py-4 bg-red-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-red-500 transition-all flex items-center justify-center gap-2">
                          <RotateCcw size={18} /> Ulangi Level
                        </button>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Footer */}
        <div className="pt-10 border-t border-white/10 flex justify-between items-center">
          <button disabled={scene === 1} onClick={() => setScene(s => s - 1)} className="px-8 py-4 bg-white/5 text-slate-400 rounded-2xl font-black border border-white/10 hover:bg-white/10 disabled:opacity-20 transition-all uppercase tracking-widest text-xs">Kembali</button>
          <div className="text-slate-600 font-black text-[10px] uppercase tracking-[0.4em]">Sektor {scene} / 8</div>
          {scene > 1 && scene < 5 ? (
            <button onClick={() => setScene(s => s + 1)} className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-600/20 flex items-center gap-3 hover:bg-blue-500 transition-all uppercase tracking-widest text-xs">Sektor Berikutnya <ArrowRight size={16}/></button>
          ) : (
            <div className="w-[140px]" />
          )}
        </div>
      </div>
    </div>
  );
};

const Level4Content = ({ onComplete, user, key }: { onComplete: () => void, user: any, key?: string }) => {
  const [scene, setScene] = useState(1);
  const [isAbsorbing, setIsAbsorbing] = useState(false);
  const [energyReleased, setEnergyReleased] = useState(0);
  const [showReflection, setShowReflection] = useState(false);

  const handleReflectionComplete = async (reflection: string) => {
    if (user) {
      await recordResult({
        name: user.name,
        class: user.class,
        level: 4,
        score: 100,
        reflection
      });
    }
    onComplete();
  };

  // Game State
  const [gameState, setGameState] = useState<'prediction' | 'simulation' | 'analysis' | 'result'>('prediction');
  const [selectedAtom, setSelectedAtom] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [selectedFactors, setSelectedFactors] = useState<string[]>([]);

  const gameAtoms = [
    { id: 1, name: "Atom X", radius: 40, core: 1, period: 2, group: 17, ea: 100, label: "Kecil, Inti Terang" },
    { id: 2, name: "Atom Y", radius: 80, core: 0.3, period: 4, group: 1, ea: 20, label: "Besar, Inti Redup" },
    { id: 3, name: "Atom Z", radius: 60, core: 0.7, period: 3, group: 16, ea: 70, label: "Sedang, Inti Cukup Terang" },
  ];

  const handleDragEnd = (event: any, info: any, atomId: number) => {
    // Basic hit detection for drag end
    if (gameState !== 'prediction') return;
    setSelectedAtom(atomId);
    setGameState('simulation');
    
    // Atom 1 is the correct answer (highest EA)
    setTimeout(() => {
      setIsCorrect(atomId === 1);
      setGameState('analysis');
    }, 2000);
  };

  useEffect(() => {
    if (isAbsorbing && scene === 2) {
      const timer = setTimeout(() => {
        setEnergyReleased(80);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setEnergyReleased(0);
    }
  }, [isAbsorbing, scene]);

  useEffect(() => {
    if (scene !== 6) {
      setGameState('prediction');
      setSelectedAtom(null);
      setIsCorrect(null);
      setSelectedFactors([]);
    }
  }, [scene]);

  return (
    <div className="min-h-screen bg-[#020617] p-6 md:p-10 relative overflow-hidden">
      {showReflection && <ReflectionModal level={4} onComplete={handleReflectionComplete} />}
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-white/10 pb-10">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-4xl font-black tracking-tighter uppercase italic flex items-center gap-3">
              <Zap className="text-orange-500" size={40} />
              Misi: Afinitas Elektron
            </h2>
            <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">Sektor {scene} / 6 — Operasi Penangkapan Elektron</p>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5, 6].map(s => (
              <div key={s} className={`h-2 w-8 rounded-full transition-all ${scene >= s ? 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* Scene 1: Hook */}
          {scene === 1 && (
            <motion.div key="scene1" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} className="flex flex-col items-center justify-center space-y-12 py-10">
              <div className="relative w-full h-[400px] bg-slate-900/30 rounded-[40px] border border-white/5 overflow-hidden flex items-center justify-center">
                {/* Atoms of different sizes */}
                <div className="absolute inset-0 flex items-center justify-around px-20">
                  <div className="relative group">
                    <div className="w-16 h-16 bg-blue-500/20 rounded-full border-2 border-blue-500/40 flex items-center justify-center">
                      <div className="w-4 h-4 bg-blue-500 rounded-full" />
                    </div>
                    <motion.div 
                      animate={{ x: [100, 20, 20, 20], opacity: [1, 1, 0, 0] }}
                      transition={{ duration: 4, repeat: Infinity, times: [0, 0.2, 0.3, 1] }}
                      className="absolute top-1/2 left-full -translate-y-1/2 w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_yellow]"
                    />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase font-black text-blue-400">Penarik Kuat</span>
                  </div>

                  <div className="relative group">
                    <div className="w-32 h-32 bg-purple-500/10 rounded-full border-2 border-purple-500/20 flex items-center justify-center">
                      <div className="w-6 h-6 bg-purple-500 rounded-full" />
                    </div>
                    <motion.div 
                      animate={{ x: [100, 80, 120, 100], opacity: [1, 1, 1, 1] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute top-1/2 left-full -translate-y-1/2 w-3 h-3 bg-yellow-400 rounded-full opacity-50"
                    />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase font-black text-slate-500">Penarik Lemah</span>
                  </div>
                </div>

                {/* Free moving electrons */}
                {[...Array(10)].map((_, i) => (
                  <motion.div 
                    key={i}
                    animate={{ 
                      x: [Math.random() * 600 - 300, Math.random() * 600 - 300],
                      y: [Math.random() * 300 - 150, Math.random() * 300 - 150]
                    }}
                    transition={{ duration: 5 + Math.random() * 5, repeat: Infinity, ease: "linear" }}
                    className="absolute w-1.5 h-1.5 bg-yellow-200 rounded-full blur-[1px]"
                  />
                ))}
              </div>

              <div className="text-center space-y-6 max-w-2xl">
                <h3 className="text-3xl font-black leading-tight italic">“Mengapa ada atom yang sangat menyukai elektron tambahan, sementara yang lain tidak?”</h3>
                <p className="text-slate-400 font-medium leading-relaxed">Mari kita jelajahi sifat atom yang menentukan kecenderungannya untuk menangkap elektron dari ruang hampa.</p>
                <button onClick={() => setScene(2)} className="px-12 py-5 bg-orange-600 text-white rounded-[32px] font-black shadow-xl shadow-orange-600/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest">Mulai Eksplorasi</button>
              </div>
            </motion.div>
          )}

          {/* Scene 2: Pengertian */}
          {scene === 2 && (
            <motion.div key="scene2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-10">
              <div className="space-y-8">
                <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 space-y-6">
                  <h3 className="text-2xl font-black text-orange-400 uppercase italic">Apa itu Afinitas Elektron?</h3>
                  <p className="text-slate-300 leading-relaxed text-lg">
                    <span className="text-white font-bold">Afinitas Elektron</span> adalah perubahan energi ketika atom netral dalam fase gas menerima satu elektron.
                  </p>
                  <div className="space-y-4 pt-4">
                    <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-500">
                      <span>Energi Dilepaskan</span>
                      <span className="text-orange-400">{energyReleased}%</span>
                    </div>
                    <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${energyReleased}%` }} className="h-full bg-gradient-to-r from-orange-600 to-yellow-500" />
                    </div>
                  </div>
                  <button onClick={() => setIsAbsorbing(!isAbsorbing)} className="w-full py-5 bg-white text-black rounded-3xl font-black uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all">
                    {isAbsorbing ? "Reset Simulasi" : "Tarik Elektron"}
                  </button>
                </div>
              </div>

              <div className="bg-slate-900/50 rounded-[40px] border border-white/5 flex flex-col items-center justify-center p-10 relative overflow-hidden h-[400px]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.1)_0%,transparent_70%)]" />
                <div className="relative w-64 h-64 flex items-center justify-center">
                  <div className="w-16 h-16 bg-orange-500 rounded-full z-10 shadow-[0_0_40px_rgba(249,115,22,0.3)]" />
                  <div className="absolute w-full h-full border border-dashed border-white/10 rounded-full" />
                  
                  <motion.div 
                    initial={{ x: 300, opacity: 0 }}
                    animate={isAbsorbing ? { x: 32, opacity: 1 } : { x: 300, opacity: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="absolute w-4 h-4 bg-yellow-400 rounded-full shadow-[0_0_15px_yellow]"
                  />

                  {isAbsorbing && energyReleased > 0 && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [1, 2, 1.5], opacity: [0, 0.8, 0] }}
                      transition={{ duration: 0.8 }}
                      className="absolute inset-0 rounded-full bg-orange-500/30 blur-xl"
                    />
                  )}
                </div>
                {isAbsorbing && energyReleased > 0 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-10 p-4 bg-orange-500/10 border border-orange-500/30 rounded-2xl text-orange-400 font-black uppercase tracking-widest text-xs">
                    Energi Dilepaskan! (Eksotermik)
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* Scene 3: Faktor */}
          {scene === 3 && (
            <motion.div key="scene3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-12 py-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Faktor 1: Jari-jari */}
                <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 space-y-6">
                  <h4 className="text-xl font-black text-orange-400 uppercase italic">Faktor 1: Jari-Jari Atom</h4>
                  <div className="flex justify-around items-center h-48 py-4">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-20 h-20 rounded-full border-2 border-white/10 flex items-center justify-center relative">
                        <div className="w-4 h-4 bg-orange-500 rounded-full" />
                        <motion.div 
                          animate={{ x: [60, 10], opacity: [1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute right-0 w-2 h-2 bg-yellow-400 rounded-full"
                        />
                      </div>
                      <span className="text-[10px] font-black uppercase text-slate-500">Atom Kecil (Kuat)</span>
                    </div>
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-36 h-36 rounded-full border-2 border-white/10 flex items-center justify-center relative">
                        <div className="w-4 h-4 bg-orange-500 rounded-full" />
                        <motion.div 
                          animate={{ x: [100, 80], opacity: [1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute right-0 w-2 h-2 bg-yellow-400 rounded-full opacity-50"
                        />
                      </div>
                      <span className="text-[10px] font-black uppercase text-slate-500">Atom Besar (Lemah)</span>
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm font-medium leading-relaxed italic">“Atom yang lebih kecil biasanya memiliki tarikan lebih kuat terhadap elektron tambahan karena jarak ke inti lebih dekat.”</p>
                </div>

                {/* Faktor 2: Muatan Inti */}
                <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 space-y-6">
                  <h4 className="text-xl font-black text-yellow-400 uppercase italic">Faktor 2: Muatan Inti</h4>
                  <div className="flex justify-around items-center h-48 py-4">
                    <div className="flex flex-col items-center gap-6">
                      <div className="relative w-24 h-24 flex items-center justify-center">
                        {/* Orbital Ring */}
                        <div className="absolute inset-0 border border-white/10 rounded-full" />
                        <div className="w-14 h-14 bg-orange-500/10 rounded-full flex items-center justify-center border border-orange-500/20">
                          <Plus className="text-orange-500/30" size={24} />
                        </div>
                        <motion.div 
                          animate={{ x: [48, 15], opacity: [0, 0.5, 0] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="absolute flex gap-1"
                        >
                          <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_5px_yellow]" />
                        </motion.div>
                      </div>
                      <span className="text-[10px] font-black uppercase text-slate-500">Inti Lemah</span>
                    </div>
                    <div className="flex flex-col items-center gap-6">
                      <div className="relative w-24 h-24 flex items-center justify-center">
                        {/* Orbital Ring */}
                        <div className="absolute inset-0 border border-white/10 rounded-full" />
                        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(249,115,22,1)] ring-4 ring-orange-500/30">
                          <Plus className="text-white" size={16} />
                        </div>
                        <motion.div 
                          animate={{ x: [48, 0], opacity: [0, 1, 0] }}
                          transition={{ duration: 1, repeat: Infinity, ease: "easeIn" }}
                          className="absolute flex gap-1"
                        >
                          <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_10px_yellow]" />
                        </motion.div>
                      </div>
                      <span className="text-[10px] font-black uppercase text-slate-500">Inti Kuat</span>
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm font-medium leading-relaxed italic">“Semakin besar muatan inti efektif, semakin kuat tarikan terhadap elektron tambahan.”</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Scene 4: Tren Golongan */}
          {scene === 4 && (
            <motion.div key="scene4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-10">
              <div className="flex flex-col items-center justify-center space-y-8">
                <div className="bg-white/5 p-6 rounded-3xl border border-white/10 w-48 space-y-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="relative h-16 bg-slate-800/50 rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden">
                      <motion.div 
                        animate={{ scale: 0.5 + (i * 0.2) }}
                        className="w-8 h-8 bg-orange-500/20 rounded-full border border-orange-500/40 flex items-center justify-center"
                      >
                        <div className="w-1 h-1 bg-orange-500 rounded-full" />
                      </motion.div>
                      <motion.div 
                        animate={{ x: [60, 40 + (i * 5)], opacity: [1, 0.2 + (1/i)] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute right-2 w-1.5 h-1.5 bg-yellow-400 rounded-full"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <ArrowDown className="text-orange-500" size={32} />
                  <span className="text-xs font-black uppercase tracking-widest text-orange-400">Afinitas Elektron Menurun</span>
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-8">
                <h3 className="text-3xl font-black text-orange-400 uppercase italic">Tren dalam Golongan</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Dari <span className="text-white font-bold">atas ke bawah</span> dalam satu golongan:
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-orange-500"/></div>
                    <p className="text-slate-400">Jari-jari atom membesar, jarak elektron tambahan ke inti semakin jauh.</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-orange-500"/></div>
                    <p className="text-slate-400">Tarikan inti terhadap elektron tambahan semakin lemah.</p>
                  </li>
                  <li className="flex items-start gap-4 border-t border-white/10 pt-4">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-1"><CheckCircle2 size={12} className="text-green-500"/></div>
                    <p className="text-white font-bold italic">Kesimpulan: Afinitas elektron cenderung menurun.</p>
                  </li>
                </ul>
              </div>
            </motion.div>
          )}

          {/* Scene 5: Tren Periode */}
          {scene === 5 && (
            <motion.div key="scene5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-10">
              <div className="flex flex-col justify-center space-y-8 order-2 lg:order-1">
                <h3 className="text-3xl font-black text-yellow-400 uppercase italic">Tren dalam Periode</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Dari <span className="text-white font-bold">kiri ke kanan</span> dalam satu periode:
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-yellow-500"/></div>
                    <p className="text-slate-400">Muatan inti efektif bertambah, inti menarik elektron lebih kuat.</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-yellow-500"/></div>
                    <p className="text-slate-400">Jari-jari atom mengecil, elektron tambahan lebih dekat ke inti.</p>
                  </li>
                  <li className="flex items-start gap-4 border-t border-white/10 pt-4">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-1"><CheckCircle2 size={12} className="text-green-500"/></div>
                    <p className="text-white font-bold italic">Kesimpulan: Afinitas elektron cenderung meningkat.</p>
                  </li>
                </ul>
                <button onClick={() => setScene(6)} className="mt-8 py-5 bg-orange-600 text-white rounded-[32px] font-black uppercase tracking-widest hover:bg-orange-500 transition-all shadow-xl flex items-center justify-center gap-3">
                  Masuk ke Arena Game <ArrowRight size={20} />
                </button>
              </div>
              <div className="flex flex-col items-center justify-center space-y-8 order-1 lg:order-2">
                <div className="bg-white/5 p-6 rounded-3xl border border-white/10 flex gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-16 h-16 bg-slate-800/50 rounded-2xl border border-white/5 flex items-center justify-center relative">
                      <motion.div 
                        animate={{ 
                          backgroundColor: i === 4 ? "#f97316" : "#475569",
                          boxShadow: i === 4 ? "0 0 20px rgba(249,115,22,0.5)" : "none"
                        }}
                        className="w-4 h-4 rounded-full" 
                      />
                      <motion.div 
                        animate={{ x: [40, 10], opacity: [1, 1] }}
                        transition={{ duration: 2 / i, repeat: Infinity }}
                        className="absolute right-1 w-1.5 h-1.5 bg-yellow-400 rounded-full"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <ArrowRight className="text-yellow-500" size={32} />
                  <span className="text-xs font-black uppercase tracking-widest text-yellow-400">Afinitas Elektron Meningkat</span>
                </div>
              </div>
            </motion.div>
          )}
          {/* Scene 6: Game */}
          {scene === 6 && (
            <motion.div key="scene6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8 py-4">
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-black text-orange-400 uppercase italic flex items-center justify-center gap-2">
                  <Target className="text-orange-500" />
                  Electron Attraction Arena
                </h3>
                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">
                  {gameState === 'prediction' && "Drag Elektron ke atom dengan Afinitas Terbesar!"}
                  {gameState === 'simulation' && "Menganalisis Tarikan..."}
                  {gameState === 'analysis' && "Mengapa Atom ini memiliki Afinitas Terbesar?"}
                  {gameState === 'result' && (isCorrect ? "Misi Berhasil!" : "Evaluasi Faktor")}
                </p>
              </div>

              <div className="relative h-[450px] bg-slate-900/40 rounded-[40px] border border-white/5 overflow-hidden p-8">
                {/* Arena Background */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.2)_0%,transparent_70%)]" />
                  <div className="grid grid-cols-10 h-full w-full border border-white/5" />
                </div>

                {/* Atoms */}
                <div className="flex justify-around items-center h-full relative z-10">
                  {gameAtoms.map((atom) => (
                    <div key={atom.id} className="flex flex-col items-center gap-6">
                      <div className="relative group">
                        {/* Atom Visual */}
                        <motion.div 
                          animate={{ 
                            scale: gameState === 'simulation' && selectedAtom === atom.id ? [1, 1.1, 1] : 1,
                            borderColor: selectedAtom === atom.id ? "rgba(249,115,22,0.8)" : "rgba(255,255,255,0.1)"
                          }}
                          style={{ width: atom.radius * 2, height: atom.radius * 2 }}
                          className="rounded-full border-2 flex items-center justify-center relative transition-colors"
                        >
                          {/* Core */}
                          <div 
                            style={{ 
                              width: 12, 
                              height: 12, 
                              opacity: atom.core,
                              boxShadow: `0 0 ${atom.core * 30}px rgba(249,115,22,1)`
                            }} 
                            className="bg-orange-500 rounded-full" 
                          />
                          
                          {/* Energy Effect on Capture */}
                          {gameState === 'analysis' && selectedAtom === atom.id && (
                            <motion.div 
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: [1, 2, 1.5], opacity: [0, 0.8, 0] }}
                              transition={{ duration: 0.8 }}
                              className="absolute inset-0 rounded-full bg-orange-500/30 blur-xl"
                            />
                          )}
                        </motion.div>

                        {/* Info Tooltip */}
                        <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-black/80 border border-white/10 px-3 py-1 rounded-lg text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                          <p className="font-black text-orange-400 uppercase">{atom.name}</p>
                          <p className="text-slate-400">Periode {atom.period} | Golongan {atom.group}</p>
                        </div>
                      </div>
                      
                      <div className="text-center space-y-1">
                        <p className="text-[10px] font-black uppercase text-slate-500">{atom.label}</p>
                        {gameState === 'analysis' && selectedAtom === atom.id && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] font-black text-orange-400 uppercase">
                            Afinitas: {atom.ea} kJ/mol
                          </motion.div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Floating Electron (Draggable) */}
                {gameState === 'prediction' && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <motion.div 
                      drag
                      dragConstraints={{ left: -300, right: 300, top: -200, bottom: 200 }}
                      onDragEnd={(e, info) => {
                        // Simple hit detection based on x position in the flex container
                        const x = info.point.x;
                        const screenWidth = window.innerWidth;
                        const relativeX = x / screenWidth;
                        
                        if (relativeX < 0.4) handleDragEnd(e, info, 1);
                        else if (relativeX > 0.6) handleDragEnd(e, info, 3);
                        else handleDragEnd(e, info, 2);
                      }}
                      whileDrag={{ scale: 1.5, cursor: "grabbing" }}
                      className="w-6 h-6 bg-yellow-400 rounded-full shadow-[0_0_20px_yellow] flex items-center justify-center cursor-grab"
                    >
                      <Plus size={12} className="text-orange-900" />
                    </motion.div>
                    <p className="text-[8px] font-black uppercase text-yellow-400/50 mt-4 text-center tracking-widest animate-pulse">Drag Me</p>
                  </div>
                )}

                {/* Simulation Animation */}
                {gameState === 'simulation' && selectedAtom && (
                  <motion.div 
                    initial={{ x: 0, y: 0, scale: 1 }}
                    animate={{ 
                      x: selectedAtom === 1 ? -200 : selectedAtom === 3 ? 200 : 0,
                      y: 0,
                      scale: 0.5,
                      opacity: 0
                    }}
                    transition={{ duration: 1.5, ease: "easeIn" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-yellow-400 rounded-full shadow-[0_0_20px_yellow]"
                  />
                )}
              </div>

              {/* Analysis Phase */}
              {gameState === 'analysis' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/5 p-8 rounded-[40px] border border-white/10 space-y-6">
                  <div className="flex items-center gap-4">
                    {isCorrect ? (
                      <CheckCircle2 className="text-green-500" size={32} />
                    ) : (
                      <AlertCircle className="text-red-500" size={32} />
                    )}
                    <div>
                      <h4 className="text-xl font-black uppercase italic">
                        {isCorrect ? "Prediksi Tepat!" : "Prediksi Kurang Tepat"}
                      </h4>
                      <p className="text-slate-400 text-sm">Pilih faktor-faktor yang menyebabkan atom ini memiliki afinitas tinggi:</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: 'radius', label: "Jari-jari Lebih Kecil" },
                      { id: 'core', label: "Muatan Inti Lebih Besar" },
                      { id: 'period', label: "Posisi di Kanan Periode" },
                      { id: 'shielding', label: "Efek Shielding Rendah" }
                    ].map(f => (
                      <button 
                        key={f.id}
                        onClick={() => {
                          if (selectedFactors.includes(f.id)) {
                            setSelectedFactors(s => s.filter(x => x !== f.id));
                          } else {
                            setSelectedFactors(s => [...s, f.id]);
                          }
                        }}
                        className={`p-4 rounded-2xl border font-bold text-xs uppercase tracking-widest transition-all ${
                          selectedFactors.includes(f.id) 
                            ? 'bg-orange-500 border-orange-400 text-white shadow-lg shadow-orange-500/20' 
                            : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  <button 
                    disabled={selectedFactors.length === 0}
                    onClick={() => setGameState('result')}
                    className="w-full py-5 bg-white text-black rounded-3xl font-black uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all disabled:opacity-20"
                  >
                    Konfirmasi Analisis
                  </button>
                </motion.div>
              )}

              {/* Result Phase */}
              {gameState === 'result' && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className={`${isCorrect ? 'bg-orange-600' : 'bg-red-900/80 border border-red-500/50'} p-10 rounded-[40px] text-center space-y-6 shadow-2xl shadow-orange-600/30`}>
                  <h3 className="text-4xl font-black uppercase italic tracking-tighter">
                    {isCorrect ? "Misi Berhasil!" : "Misi Gagal!"}
                  </h3>
                  <p className={`${isCorrect ? 'text-orange-100' : 'text-red-100'} font-medium leading-relaxed`}>
                    {isCorrect 
                      ? "Kamu berhasil mengidentifikasi atom dengan afinitas tertinggi dan memahami faktor-faktornya. Pengetahuanmu tentang tren periodik semakin tajam!"
                      : "Prediksi kamu kurang tepat. Untuk menyelesaikan misi ini, kamu harus bisa mengidentifikasi atom dengan afinitas elektron terbesar dengan benar."}
                  </p>
                  <div className="flex gap-4 justify-center">
                    <button onClick={() => setGameState('prediction')} className="px-8 py-4 bg-black/20 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-black/30 transition-all flex items-center gap-2">
                      <RotateCcw size={16} /> Ulangi Game
                    </button>
                    {isCorrect && (
                      <button onClick={() => setShowReflection(true)} className="px-10 py-4 bg-white text-orange-600 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl">
                        Selesaikan Level 4
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Footer */}
        <div className="pt-10 border-t border-white/10 flex justify-between items-center">
          <button disabled={scene === 1} onClick={() => setScene(s => s - 1)} className="px-8 py-4 bg-white/5 text-slate-400 rounded-2xl font-black border border-white/10 hover:bg-white/10 disabled:opacity-20 transition-all uppercase tracking-widest text-xs">Kembali</button>
          <div className="text-slate-600 font-black text-[10px] uppercase tracking-[0.4em]">Sektor {scene} / 6</div>
          {scene > 1 && scene < 5 ? (
            <button onClick={() => setScene(s => s + 1)} className="px-10 py-4 bg-orange-600 text-white rounded-2xl font-black shadow-xl shadow-orange-600/20 flex items-center gap-3 hover:bg-orange-500 transition-all uppercase tracking-widest text-xs">Sektor Berikutnya <ArrowRight size={16}/></button>
          ) : (
            <div className="w-[140px]" />
          )}
        </div>
      </div>
    </div>
  );
};

const Level5Content = ({ onComplete, user, key }: { onComplete: () => void, user: any, key?: string }) => {
  const [scene, setScene] = useState(1);
  const [pullA, setPullA] = useState(50);
  const [pullB, setPullB] = useState(50);
  const [showReflection, setShowReflection] = useState(false);

  const handleReflectionComplete = async (reflection: string) => {
    if (user) {
      await recordResult({
        name: user.name,
        class: user.class,
        level: 5,
        score: 100,
        reflection
      });
    }
    onComplete();
  };

  // Game State
  const [gameState, setGameState] = useState<'prediction' | 'simulation' | 'analysis' | 'result'>('prediction');
  const [prediction, setPrediction] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showFactors, setShowFactors] = useState(false);
  const [selectedFactors, setSelectedFactors] = useState<string[]>([]);

  const atoms = [
    { id: 'F', name: 'Fluorin', period: 2, group: 17, size: 40, core: 9, electronegativity: 4.0, color: 'from-red-400 to-red-600' },
    { id: 'Cl', name: 'Klorin', period: 3, group: 17, size: 60, core: 7, electronegativity: 3.0, color: 'from-orange-400 to-orange-600' },
    { id: 'O', name: 'Oksigen', period: 2, group: 16, size: 45, core: 8, electronegativity: 3.5, color: 'from-yellow-400 to-yellow-600' },
  ];

  const handlePrediction = (atomId: string) => {
    setPrediction(atomId);
    setGameState('simulation');
    
    // F is the most electronegative
    const correct = atomId === 'F';
    setIsCorrect(correct);

    setTimeout(() => {
      setGameState('analysis');
    }, 3000);
  };

  const toggleFactor = (factor: string) => {
    if (selectedFactors.includes(factor)) {
      setSelectedFactors(selectedFactors.filter(f => f !== factor));
    } else {
      setSelectedFactors([...selectedFactors, factor]);
    }
  };

  const checkAnalysis = () => {
    // Correct factors for F being most electronegative: Smaller radius, larger core charge
    const hasRadius = selectedFactors.includes('Jari-jari lebih kecil');
    const hasCore = selectedFactors.includes('Muatan inti lebih besar');
    const hasOthers = selectedFactors.some(f => f !== 'Jari-jari lebih kecil' && f !== 'Muatan inti lebih besar');
    
    if (isCorrect && hasRadius && hasCore && !hasOthers) {
      setGameState('result');
    } else {
      // If prediction was wrong OR factors are wrong, it's a failure
      setGameState('result');
      if (!isCorrect) {
        // Already false
      } else {
        setIsCorrect(false); // Factors were wrong
      }
    }
  };

  const resetGame = () => {
    setGameState('prediction');
    setPrediction(null);
    setIsCorrect(null);
    setShowFactors(false);
    setSelectedFactors([]);
  };

  return (
    <div className="min-h-screen bg-[#020617] p-6 md:p-10 relative overflow-hidden">
      {showReflection && <ReflectionModal level={5} onComplete={handleReflectionComplete} />}
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-white/10 pb-10">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-4xl font-black tracking-tighter uppercase italic flex items-center gap-3">
              <Zap className="text-red-500" size={40} />
              Misi: Keelektronegatifan
            </h2>
            <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">Sektor {scene} / 6 — Operasi Tarik Elektron</p>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5, 6].map(s => (
              <div key={s} className={`h-2 w-8 rounded-full transition-all ${scene >= s ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* Scene 1: Hook */}
          {scene === 1 && (
            <motion.div key="scene1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center justify-center space-y-12 py-10">
              <div className="relative w-full h-[400px] bg-slate-900/30 rounded-[40px] border border-white/5 overflow-hidden flex items-center justify-center">
                <div className="flex items-center gap-32 relative">
                  {/* Atom A */}
                  <motion.div 
                    animate={{ x: [-5, 5, -5] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="w-24 h-24 bg-blue-500/20 rounded-full border-2 border-blue-500/40 flex items-center justify-center relative z-10"
                  >
                    <div className="w-6 h-6 bg-blue-500 rounded-full" />
                  </motion.div>

                  {/* Electron Pair (Tug of war) */}
                  <motion.div 
                    animate={{ x: [-40, 40, -40] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex gap-2 z-20"
                  >
                    <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_yellow]" />
                    <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_yellow]" />
                  </motion.div>

                  {/* Atom B */}
                  <motion.div 
                    animate={{ x: [5, -5, 5] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="w-24 h-24 bg-red-500/20 rounded-full border-2 border-red-500/40 flex items-center justify-center relative z-10"
                  >
                    <div className="w-6 h-6 bg-red-500 rounded-full" />
                  </motion.div>

                  {/* Connection Line */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1 bg-white/10 -z-10" />
                </div>
              </div>

              <div className="text-center space-y-6 max-w-2xl">
                <h3 className="text-3xl font-black leading-tight italic">“Ketika dua atom berikatan, mereka berbagi elektron. Tetapi… apakah pembagiannya selalu adil?”</h3>
                <p className="text-slate-400 font-medium leading-relaxed">Mari kita selidiki kekuatan tarik-menarik atom terhadap pasangan elektron dalam sebuah ikatan.</p>
                <button onClick={() => setScene(2)} className="px-12 py-5 bg-red-600 text-white rounded-[32px] font-black shadow-xl shadow-red-600/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest">Mulai Eksplorasi</button>
              </div>
            </motion.div>
          )}

          {/* Scene 2: Pengertian */}
          {scene === 2 && (
            <motion.div key="scene2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-10">
              <div className="space-y-8">
                <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 space-y-6">
                  <h3 className="text-2xl font-black text-red-400 uppercase italic">Apa itu Keelektronegatifan?</h3>
                  <p className="text-slate-300 leading-relaxed text-lg">
                    <span className="text-white font-bold">Keelektronegatifan</span> adalah kemampuan suatu atom untuk menarik pasangan elektron dalam suatu ikatan kimia.
                  </p>
                  
                  <div className="space-y-6 pt-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-blue-400">
                        <span>Kekuatan Tarik Atom A</span>
                        <span>{pullA}%</span>
                      </div>
                      <input type="range" min="10" max="90" value={pullA} onChange={(e) => { setPullA(parseInt(e.target.value)); setPullB(100 - parseInt(e.target.value)); }} className="w-full accent-blue-500" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-red-400">
                        <span>Kekuatan Tarik Atom B</span>
                        <span>{pullB}%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div animate={{ width: `${pullB}%` }} className="h-full bg-red-500" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/50 rounded-[40px] border border-white/5 flex flex-col items-center justify-center p-10 relative overflow-hidden h-[400px]">
                <div className="flex items-center gap-24 relative">
                  {/* Atom A - Size scales inversely with pull */}
                  <motion.div 
                    animate={{ 
                      width: 140 - (pullA * 0.8), 
                      height: 140 - (pullA * 0.8),
                      borderColor: pullA > 50 ? "rgba(59, 130, 246, 0.8)" : "rgba(59, 130, 246, 0.2)"
                    }}
                    className="bg-blue-500/20 rounded-full border-2 flex items-center justify-center shrink-0"
                  >
                    <span className="text-xs font-black text-blue-400">A</span>
                  </motion.div>
                  
                  {/* Electron Pair shifting */}
                  <motion.div 
                    animate={{ x: (pullB - pullA) * 1.2 }}
                    transition={{ type: "spring", stiffness: 100 }}
                    className="flex gap-2 shrink-0"
                  >
                    <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_yellow]" />
                    <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_yellow]" />
                  </motion.div>

                  {/* Atom B - Size scales inversely with pull */}
                  <motion.div 
                    animate={{ 
                      width: 140 - (pullB * 0.8), 
                      height: 140 - (pullB * 0.8),
                      borderColor: pullB > 50 ? "rgba(239, 68, 68, 0.8)" : "rgba(239, 68, 68, 0.2)"
                    }}
                    className="bg-red-500/20 rounded-full border-2 flex items-center justify-center shrink-0"
                  >
                    <span className="text-xs font-black text-red-400">B</span>
                  </motion.div>
                </div>
                <p className="absolute bottom-10 text-xs font-bold text-slate-500 uppercase tracking-widest">
                  {pullA > pullB ? "Atom A Lebih Kecil & Kuat" : pullB > pullA ? "Atom B Lebih Kecil & Kuat" : "Ukuran & Kekuatan Seimbang"}
                </p>
              </div>
            </motion.div>
          )}

          {/* Scene 3: Faktor */}
          {scene === 3 && (
            <motion.div key="scene3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-12 py-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Faktor 1: Jari-jari */}
                <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 space-y-6">
                  <h4 className="text-xl font-black text-red-400 uppercase italic">Faktor 1: Jari-Jari Atom</h4>
                  <div className="flex justify-around items-center h-48 py-4">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 rounded-full border-2 border-white/10 flex items-center justify-center relative">
                        <div className="w-4 h-4 bg-red-500 rounded-full" />
                        <motion.div 
                          animate={{ x: [40, 0], opacity: [0, 1, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeIn" }}
                          className="absolute left-full flex gap-1"
                        >
                          <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                          <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                        </motion.div>
                      </div>
                      <span className="text-[10px] font-black uppercase text-slate-500">Atom Kecil (Kuat)</span>
                    </div>
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-32 h-32 rounded-full border-2 border-white/10 flex items-center justify-center relative">
                        <div className="w-4 h-4 bg-red-500 rounded-full" />
                        <motion.div 
                          animate={{ x: [60, 40], opacity: [0, 0.5, 0] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          className="absolute left-full flex gap-1"
                        >
                          <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                          <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                        </motion.div>
                      </div>
                      <span className="text-[10px] font-black uppercase text-slate-500">Atom Besar (Lemah)</span>
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm font-medium leading-relaxed italic">“Atom yang lebih kecil memiliki tarikan lebih kuat karena pasangan elektron lebih dekat dengan inti.”</p>
                </div>

                {/* Faktor 2: Muatan Inti */}
                <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 space-y-6">
                  <h4 className="text-xl font-black text-yellow-400 uppercase italic">Faktor 2: Muatan Inti</h4>
                  <div className="flex justify-around items-center h-48 py-4">
                    <div className="flex flex-col items-center gap-6">
                      <div className="relative w-24 h-24 flex items-center justify-center">
                        {/* Orbital Ring */}
                        <div className="absolute inset-0 border border-white/10 rounded-full" />
                        <div className="w-14 h-14 bg-red-500/10 rounded-full flex items-center justify-center border border-red-500/20">
                          <Plus className="text-red-500/30" size={24} />
                        </div>
                        <motion.div 
                          animate={{ x: [48, 15], opacity: [0, 0.5, 0] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="absolute flex gap-1"
                        >
                          <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                        </motion.div>
                      </div>
                      <span className="text-[10px] font-black uppercase text-slate-500">Inti Lemah</span>
                    </div>
                    <div className="flex flex-col items-center gap-6">
                      <div className="relative w-24 h-24 flex items-center justify-center">
                        {/* Orbital Ring */}
                        <div className="absolute inset-0 border border-white/10 rounded-full" />
                        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(239,68,68,1)] ring-4 ring-red-500/30">
                          <Plus className="text-white" size={16} />
                        </div>
                        <motion.div 
                          animate={{ x: [48, 0], opacity: [0, 1, 0] }}
                          transition={{ duration: 1, repeat: Infinity, ease: "easeIn" }}
                          className="absolute flex gap-1"
                        >
                          <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                        </motion.div>
                      </div>
                      <span className="text-[10px] font-black uppercase text-slate-500">Inti Kuat</span>
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm font-medium leading-relaxed italic">“Semakin besar muatan inti efektif, semakin kuat tarikan terhadap pasangan elektron.”</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Scene 4: Tren Golongan */}
          {scene === 4 && (
            <motion.div key="scene4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-10">
              <div className="flex flex-col items-center justify-center space-y-8">
                <div className="bg-white/5 p-6 rounded-3xl border border-white/10 w-48 space-y-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="relative h-16 bg-slate-800/50 rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden">
                      <motion.div 
                        animate={{ scale: 0.5 + (i * 0.2) }}
                        className="w-8 h-8 bg-red-500/20 rounded-full border border-red-500/40 flex items-center justify-center"
                      >
                        <div className="w-1 h-1 bg-red-500 rounded-full" />
                      </motion.div>
                      <motion.div 
                        animate={{ x: [60, 50], opacity: [0, 0.3, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute right-2 flex gap-1"
                      >
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full opacity-30" />
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full opacity-30" />
                      </motion.div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <ArrowDown className="text-red-500" size={32} />
                  <span className="text-xs font-black uppercase tracking-widest text-red-400">Keelektronegatifan Menurun</span>
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-8">
                <h3 className="text-3xl font-black text-red-400 uppercase italic">Tren dalam Golongan</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Dari <span className="text-white font-bold">atas ke bawah</span> dalam satu golongan:
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-red-500"/></div>
                    <p className="text-slate-400">Ukuran atom membesar, jarak inti ke pasangan elektron ikatan semakin jauh.</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-red-500"/></div>
                    <p className="text-slate-400">Kekuatan tarikan inti terhadap pasangan elektron semakin lemah.</p>
                  </li>
                  <li className="flex items-start gap-4 border-t border-white/10 pt-4">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-1"><CheckCircle2 size={12} className="text-green-500"/></div>
                    <p className="text-white font-bold italic">Kesimpulan: Keelektronegatifan cenderung menurun.</p>
                  </li>
                </ul>
              </div>
            </motion.div>
          )}

          {/* Scene 5: Tren Periode */}
          {scene === 5 && (
            <motion.div key="scene5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-10">
              <div className="flex flex-col justify-center space-y-8 order-2 lg:order-1">
                <h3 className="text-3xl font-black text-yellow-400 uppercase italic">Tren dalam Periode</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Dari <span className="text-white font-bold">kiri ke kanan</span> dalam satu periode:
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-yellow-500"/></div>
                    <p className="text-slate-400">Muatan inti efektif bertambah, tarikan terhadap pasangan elektron menguat.</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0 mt-1"><Plus size={12} className="text-yellow-500"/></div>
                    <p className="text-slate-400">Jari-jari atom mengecil, pasangan elektron lebih dekat ke inti.</p>
                  </li>
                  <li className="flex items-start gap-4 border-t border-white/10 pt-4">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-1"><CheckCircle2 size={12} className="text-green-500"/></div>
                    <p className="text-white font-bold italic">Kesimpulan: Keelektronegatifan cenderung meningkat.</p>
                  </li>
                </ul>
                <button onClick={() => setScene(6)} className="mt-8 py-5 bg-red-600 text-white rounded-[32px] font-black uppercase tracking-widest hover:bg-red-500 transition-all shadow-xl flex items-center justify-center gap-3">
                  Masuk ke Arena Game <ArrowRight size={20} />
                </button>
              </div>
              <div className="flex flex-col items-center justify-center space-y-8 order-1 lg:order-2">
                <div className="bg-white/5 p-6 rounded-3xl border border-white/10 flex gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-16 h-16 bg-slate-800/50 rounded-2xl border border-white/5 flex items-center justify-center relative">
                      <motion.div 
                        animate={{ 
                          backgroundColor: i === 4 ? "#ef4444" : "#475569",
                          boxShadow: i === 4 ? "0 0 20px rgba(239,68,68,0.5)" : "none"
                        }}
                        className="w-4 h-4 rounded-full" 
                      />
                      <motion.div 
                        animate={{ x: [40, 10], opacity: [1, 1] }}
                        transition={{ duration: 2 / i, repeat: Infinity }}
                        className="absolute right-1 flex gap-1"
                      >
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                      </motion.div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <ArrowRight className="text-yellow-500" size={32} />
                  <span className="text-xs font-black uppercase tracking-widest text-yellow-400">Keelektronegatifan Meningkat</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Scene 6: Game */}
          {scene === 6 && (
            <motion.div key="scene6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8 py-10">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-full text-red-400 text-xs font-black uppercase tracking-widest mb-4">
                  <Target size={14} />
                  Arena Tarik Elektron
                </div>
                <h3 className="text-4xl font-black text-white uppercase italic">Electron Attraction Arena</h3>
                <p className="text-slate-400 max-w-xl mx-auto">Prediksi atom mana yang memiliki keelektronegatifan terbesar berdasarkan faktor-faktor yang telah dipelajari.</p>
              </div>

              {gameState === 'prediction' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {atoms.map((atom) => (
                    <motion.div 
                      key={atom.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white/5 border border-white/10 rounded-[32px] p-8 flex flex-col items-center space-y-6 relative overflow-hidden group"
                    >
                      <div className="absolute top-4 right-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        P{atom.period} G{atom.group}
                      </div>
                      
                      {/* Atom Visual */}
                      <div className="relative w-32 h-32 flex items-center justify-center">
                        {/* Orbital Rings */}
                        <div className="absolute inset-0 border border-white/5 rounded-full" />
                        <div className="absolute inset-4 border border-white/5 rounded-full" />
                        
                        {/* Nucleus */}
                        <motion.div 
                          animate={{ 
                            scale: [1, 1.1, 1],
                            boxShadow: atom.core > 8 ? "0 0 30px rgba(239,68,68,0.6)" : "0 0 15px rgba(239,68,68,0.2)"
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                          style={{ width: 40 - (atom.core * 2), height: 40 - (atom.core * 2) }}
                          className={`rounded-full flex items-center justify-center ${atom.core > 8 ? 'bg-red-500' : 'bg-red-500/30'}`}
                        >
                          <Plus size={12} className={atom.core > 8 ? 'text-white' : 'text-red-500/50'} />
                        </motion.div>
                      </div>

                      <div className="text-center">
                        <h4 className="text-xl font-black text-white">{atom.name}</h4>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Simbol: {atom.id}</p>
                      </div>

                      <button 
                        onClick={() => handlePrediction(atom.id)}
                        className="w-full py-4 bg-white/5 hover:bg-red-600 text-slate-400 hover:text-white border border-white/10 hover:border-red-500 rounded-2xl font-black uppercase tracking-widest text-xs transition-all"
                      >
                        Pilih Atom Ini
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}

              {gameState === 'simulation' && (
                <div className="bg-slate-900/50 rounded-[40px] border border-white/5 p-12 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
                  <div className="flex items-center gap-32 relative">
                    {atoms.map((atom) => (
                      <div key={atom.id} className="flex flex-col items-center gap-4">
                        <motion.div 
                          animate={{ 
                            scale: prediction === atom.id ? 1.1 : 1,
                            borderColor: prediction === atom.id ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.05)"
                          }}
                          className="w-24 h-24 rounded-full border-2 flex items-center justify-center relative"
                        >
                          <div className="w-6 h-6 bg-red-500 rounded-full" />
                          {/* Entry Effect */}
                          {prediction === atom.id && (
                            <motion.div 
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: [0, 2, 0], opacity: [0, 1, 0] }}
                              transition={{ delay: 2, duration: 1 }}
                              className="absolute inset-0 bg-yellow-400 rounded-full"
                            />
                          )}
                        </motion.div>
                        <span className="text-[10px] font-black text-slate-500 uppercase">{atom.id}</span>
                      </div>
                    ))}

                    {/* Traveling Electron */}
                    <motion.div 
                      initial={{ x: 0, y: -150, opacity: 0 }}
                      animate={{ 
                        x: prediction === 'F' ? -160 : prediction === 'Cl' ? 0 : 160,
                        y: 0,
                        opacity: 1
                      }}
                      transition={{ 
                        y: { duration: 1 },
                        x: { delay: 1, duration: prediction === 'F' ? 0.5 : 1.5, ease: "easeIn" }
                      }}
                      className="absolute left-1/2 -translate-x-1/2 flex gap-1 z-30"
                    >
                      <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_15px_yellow]" />
                      <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_15px_yellow]" />
                    </motion.div>
                  </div>
                  <p className="mt-12 text-xs font-black text-slate-500 uppercase tracking-[0.3em] animate-pulse">Mensimulasikan Tarikan...</p>
                </div>
              )}

              {gameState === 'analysis' && (
                <div className="max-w-2xl mx-auto space-y-8">
                  <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 space-y-8">
                    <div className="space-y-2">
                      <h4 className="text-2xl font-black text-white uppercase italic">Analisis Faktor</h4>
                      <p className="text-slate-400">Mengapa atom yang kamu pilih memiliki keelektronegatifan terbesar?</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        'Jari-jari lebih kecil',
                        'Muatan inti lebih besar',
                        'Posisi dalam periode',
                        'Efek shielding'
                      ].map((factor) => (
                        <button 
                          key={factor}
                          onClick={() => toggleFactor(factor)}
                          className={`p-4 rounded-2xl border-2 text-left text-sm font-bold transition-all ${selectedFactors.includes(factor) ? 'border-red-500 bg-red-500/10 text-white' : 'border-white/10 bg-white/5 text-slate-500 hover:border-white/20'}`}
                        >
                          {factor}
                        </button>
                      ))}
                    </div>

                    <button 
                      onClick={checkAnalysis}
                      disabled={selectedFactors.length === 0}
                      className="w-full py-5 bg-red-600 text-white rounded-[32px] font-black uppercase tracking-widest shadow-xl shadow-red-600/20 hover:scale-[1.02] transition-all disabled:opacity-30"
                    >
                      Konfirmasi Analisis
                    </button>
                  </div>
                </div>
              )}

              {gameState === 'result' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  className={`max-w-2xl mx-auto p-12 rounded-[40px] border-2 text-center space-y-8 ${isCorrect ? 'bg-green-500/10 border-green-500/50' : 'bg-red-500/10 border-red-500/50'}`}
                >
                  <div className="flex flex-col items-center gap-4">
                    {isCorrect ? (
                      <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                        <CheckCircle2 size={40} className="text-white" />
                      </div>
                    ) : (
                      <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.4)]">
                        <AlertCircle size={40} className="text-white" />
                      </div>
                    )}
                    <h4 className="text-4xl font-black uppercase italic">{isCorrect ? "Misi Berhasil!" : "Misi Gagal!"}</h4>
                  </div>
                  
                  <p className="text-slate-300 text-lg leading-relaxed font-medium">
                    {isCorrect 
                      ? "Luar biasa! Kamu berhasil menganalisis bahwa Fluorin (F) memiliki keelektronegatifan terbesar karena kombinasi jari-jari yang kecil dan muatan inti yang besar."
                      : "Analisis kamu belum tepat. Ingat, keelektronegatifan dipengaruhi oleh seberapa dekat pasangan elektron dengan inti (jari-jari) dan seberapa kuat inti menariknya (muatan inti)."}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                    <button onClick={resetGame} className="px-10 py-4 bg-white/5 text-slate-400 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                      <RotateCcw size={16} /> Ulangi Game
                    </button>
                    {isCorrect && (
                      <button onClick={() => setShowReflection(true)} className="px-10 py-4 bg-white text-red-600 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl">
                        Selesaikan Level 5
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Footer */}
        <div className="pt-10 border-t border-white/10 flex justify-between items-center">
          <button disabled={scene === 1} onClick={() => setScene(s => s - 1)} className="px-8 py-4 bg-white/5 text-slate-400 rounded-2xl font-black border border-white/10 hover:bg-white/10 disabled:opacity-20 transition-all uppercase tracking-widest text-xs">Kembali</button>
          <div className="text-slate-600 font-black text-[10px] uppercase tracking-[0.4em]">Sektor {scene} / 5</div>
          {scene > 1 && scene < 6 ? (
            <button onClick={() => setScene(s => s + 1)} className="px-10 py-4 bg-red-600 text-white rounded-2xl font-black shadow-xl shadow-red-600/20 flex items-center gap-3 hover:bg-red-500 transition-all uppercase tracking-widest text-xs">Sektor Berikutnya <ArrowRight size={16}/></button>
          ) : (
            <div className="w-[140px]" />
          )}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState<'landing' | 'role' | 'student-form' | 'teacher-login' | 'teacher-dashboard' | 'menu' | 'level'>('landing');
  const [role, setRole] = useState<'student' | 'teacher' | null>(null);
  const [user, setUser] = useState<{ name: string, class: string } | null>(null);
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [unlockedLevels, setUnlockedLevels] = useState<number[]>([1, 2, 3, 4, 5]);
  const [showInstructions, setShowInstructions] = useState(false);

  const handleStart = () => setView('role');
  
  const handleRoleSelect = (selectedRole: 'student' | 'teacher') => {
    setRole(selectedRole);
    if (selectedRole === 'student') {
      setView('student-form');
    } else {
      setView('teacher-login');
    }
  };

  const handleStudentSubmit = (data: { name: string, class: string }) => {
    setUser(data);
    setView('menu');
  };

  const handleTeacherLogin = () => {
    setView('teacher-dashboard');
  };

  const handleSelectLevel = (level: number) => {
    setCurrentLevel(level);
    setView('level');
  };

  const handleLevelComplete = () => {
    const nextLevel = currentLevel + 1;
    if (nextLevel <= 5 && !unlockedLevels.includes(nextLevel)) {
      setUnlockedLevels([...unlockedLevels, nextLevel]);
    }
    setView('menu');
  };

  return (
    <div className="font-sans">
      {/* User Greeting for Students */}
      {view !== 'landing' && view !== 'role' && view !== 'student-form' && view !== 'teacher-login' && view !== 'teacher-dashboard' && user && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
            <User size={16} className="text-white" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Selamat Datang,</p>
            <p className="text-sm font-black text-white italic uppercase tracking-tight leading-none">{user.name}</p>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {view === 'landing' && <LandingPage key="landing" onStart={handleStart} onShowInstructions={() => setShowInstructions(true)} />}
        {view === 'role' && <RoleSelection key="role" onSelect={handleRoleSelect} onBack={() => setView('landing')} />}
        {view === 'student-form' && <StudentForm key="student-form" onSubmit={handleStudentSubmit} />}
        {view === 'teacher-login' && <TeacherLogin key="teacher-login" onLogin={handleTeacherLogin} onBack={() => setView('role')} />}
        {view === 'teacher-dashboard' && <TeacherDashboard key="teacher-dashboard" onBack={() => setView('role')} />}
        {view === 'menu' && <LevelMenu key="menu" unlockedLevels={unlockedLevels} onSelectLevel={handleSelectLevel} onBack={() => setView('landing')} />}
        {view === 'level' && (
          <motion.div 
            key="level" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="min-h-screen bg-[#020617] relative overflow-hidden"
          >
            {/* Global Cosmic Background for Levels */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(30,58,138,0.1)_0%,transparent_70%)]" />
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
            </div>

            <div className="fixed top-6 left-6 z-50">
              <button 
                onClick={() => setView('menu')} 
                className="p-4 bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl text-white hover:bg-white/10 transition-all group"
              >
                <ArrowLeft className="group-hover:-translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="relative z-10">
              {currentLevel === 1 && <Level1Content onComplete={handleLevelComplete} user={user} />}
              {currentLevel === 2 && <Level2Content onComplete={handleLevelComplete} user={user} />}
              {currentLevel === 3 && <Level3Content onComplete={handleLevelComplete} user={user} />}
              {currentLevel === 4 && <Level4Content onComplete={handleLevelComplete} user={user} />}
              {currentLevel === 5 && <Level5Content onComplete={handleLevelComplete} user={user} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showInstructions && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-[#020617] border border-white/10 max-w-2xl w-full rounded-[60px] p-12 relative shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto custom-scrollbar">
              {/* Background Decor */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl" />
              
              <h2 className="text-4xl font-black mb-8 text-white italic uppercase tracking-tighter flex items-center gap-4">
                <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20">
                  <Rocket size={24} />
                </div>
                Petunjuk Misi
              </h2>

              <div className="space-y-8 text-slate-300 leading-relaxed relative z-10">
                <p className="text-lg font-medium">Selamat datang di pusat komando <strong>Struktur Atom</strong>. Selesaikan 5 misi utama untuk menguasai rahasia sistem periodik:</p>
                
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { id: 1, title: "Identitas Unsur", desc: "Konfigurasi & Posisi Atom", color: "bg-blue-500" },
                    { id: 2, title: "Ukuran Atom", desc: "Tren Jari-jari Atom", color: "bg-green-500" },
                    { id: 3, title: "Energi Ionisasi", desc: "Tren Pelepasan Elektron", color: "bg-yellow-500" },
                    { id: 4, title: "Afinitas Elektron", desc: "Tren Penerimaan Elektron", color: "bg-orange-500" },
                    { id: 5, title: "Keelektronegatifan", desc: "Tren Tarikan Elektron", color: "bg-red-500" },
                  ].map((level) => (
                    <div key={level.id} className="flex items-center gap-4 bg-white/5 p-4 rounded-3xl border border-white/5 hover:bg-white/10 transition-all">
                      <div className={`w-10 h-10 ${level.color} text-white rounded-xl flex-shrink-0 flex items-center justify-center font-black shadow-lg`}>{level.id}</div>
                      <div>
                        <h4 className="font-black text-white uppercase text-sm italic tracking-tight">{level.title}</h4>
                        <p className="text-xs text-slate-500 font-medium">{level.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-600/10 p-6 rounded-[32px] border border-blue-500/20 flex items-start gap-4">
                  <Info className="text-blue-400 flex-shrink-0 mt-1" size={20} />
                  <p className="text-sm italic text-blue-100">Misi harus diselesaikan secara berurutan. Setiap keberhasilan akan membuka gerbang menuju tantangan berikutnya.</p>
                </div>
              </div>

              <button 
                onClick={() => setShowInstructions(false)} 
                className="mt-10 w-full py-5 bg-blue-600 text-white rounded-[32px] font-black uppercase tracking-widest italic shadow-xl shadow-blue-600/30 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Siap Meluncur!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
