/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LogIn, UserPlus, MessageCircle, TrendingUp, ShieldCheck, Zap, 
  Phone, Lock, Mail, User, ArrowLeft, Wallet, Coins, 
  Gamepad2, CircleDollarSign, UserCircle2, Bell, Menu
} from "lucide-react";

type ViewState = "landing" | "login" | "register" | "dashboard" | "wallet" | "qr";
type DashboardTab = "earn" | "games" | "profile";

interface UserData {
  mobile: string;
  password: string;
  gmail?: string;
  username?: string;
  coins: number;
  photo?: string;
}

import { useEffect, useRef } from "react";

export default function App() {
  const [view, setView] = useState<ViewState>("landing");
  const [activeTab, setActiveTab] = useState<DashboardTab>("games");
  
  // Mock Database (Array of users)
  const [users, setUsers] = useState<UserData[]>([]);
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);

  // Form States
  const [loginMobile, setLoginMobile] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  
  const [regMobile, setRegMobile] = useState("");
  const [regGmail, setRegGmail] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regPassword, setRegPassword] = useState("");

  // Profile Edit States
  const [isEditing, setIsEditing] = useState(false);
  const [editUsername, setEditUsername] = useState("");
  const [editPhoto, setEditPhoto] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Wallet States
  const [depositAmount, setDepositAmount] = useState("");
  const [walletMode, setWalletMode] = useState<"deposit" | "withdraw">("deposit");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const presetAmounts = [10, 20, 30, 40, 50, 100, 200];

  // Timer States
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [isTimerActive, setIsTimerActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Carousel State
  const [carouselIndex, setCarouselIndex] = useState(0);

  const [selectedGame, setSelectedGame] = useState<number | null>(null);

  const GAMES_DATA = [
    { title: "Battle Royale", subtitle: "Free Fire India", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop" },
    { title: "FF Survival", subtitle: "Free Fire India", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop" },
    { title: "LOSS/HEAL LW", subtitle: "Free Fire India", image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=2070&auto=format&fit=crop" },
    { title: "CS/LW 1V1", subtitle: "Free Fire India", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop" },
    { title: "CS/LW 2V2", subtitle: "Free Fire India", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop" },
    { title: "ONLY HEAD 1V1", subtitle: "Free Fire India", image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=2070&auto=format&fit=crop" },
    { title: "LOW MIX 2V2", subtitle: "Free Fire India", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop" },
    { title: "GUN PRO ??", subtitle: "Free Fire India", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop" },
    { title: "₹10 ONLY", subtitle: "Free Fire India", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop" },
    { title: "FREE MATCH", subtitle: "Free Fire India", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop" },
  ];

  useEffect(() => {
    if (isTimerActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsTimerActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startQRTimer = () => {
    setTimeLeft(300);
    setIsTimerActive(true);
    setView("qr");
  };

  const handleRegister = () => {
    if (!regMobile || !regPassword || !regUsername || !regGmail) {
      alert("Please fill all fields");
      return;
    }

    // Check for duplicates
    const isDuplicate = users.some(u => 
      u.mobile === regMobile || 
      u.username === regUsername || 
      u.gmail === regGmail
    );

    if (isDuplicate) {
      alert("User with this Mobile, Username or Gmail already exists!");
      return;
    }

    const newUser = {
      mobile: regMobile,
      password: regPassword,
      gmail: regGmail,
      username: regUsername,
      coins: 0,
      photo: ""
    };
    
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setView("dashboard");
    
    // Reset forms
    setRegMobile("");
    setRegPassword("");
    setRegGmail("");
    setRegUsername("");
  };

  const handleLogin = () => {
    const user = users.find(u => u.mobile === loginMobile && u.password === loginPassword);
    if (user) {
      setCurrentUser(user);
      setView("dashboard");
      setLoginMobile("");
      setLoginPassword("");
    } else {
      alert("Invalid Mobile Number or Password. Please register first.");
    }
  };

  const handleUpdateProfile = () => {
    if (!currentUser) return;

    // Password change logic
    if (oldPassword || newPassword) {
      if (oldPassword !== currentUser.password) {
        alert("Old password does not match!");
        return;
      }
      if (!newPassword) {
        alert("Please enter new password");
        return;
      }
    }

    const updatedUser = {
      ...currentUser,
      username: editUsername || currentUser.username,
      password: newPassword || currentUser.password,
      photo: editPhoto || currentUser.photo
    };

    // Update in users list
    setUsers(users.map(u => u.mobile === currentUser.mobile ? updatedUser : u));
    setCurrentUser(updatedUser);
    setIsEditing(false);
    setOldPassword("");
    setNewPassword("");
    alert("Profile updated successfully!");
  };

  const renderLanding = () => (
    <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-10">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="w-full text-center"
      >
        <div className="inline-flex items-center space-x-2 rounded-full bg-yellow-400/10 px-3 py-1 border border-yellow-400/20 mb-4">
          <Zap size={14} className="text-yellow-400" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-400">Premium Growth Service</span>
        </div>
        <h1 className="text-5xl font-black tracking-tighter uppercase italic leading-none">
          <span className="text-yellow-400">GT</span><br />
          <span className="text-white">CLASH</span>
        </h1>
      </motion.div>

      <div className="flex w-full flex-col items-center space-y-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur-xl border border-white/10 shadow-2xl"
        >
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-yellow-400/20 blur-2xl" />
          <div className="relative space-y-4 text-center">
            <h2 className="text-3xl font-black text-yellow-400 tracking-tight">Win Real Cash</h2>
            <p className="text-sm text-gray-300">Play Games • Earn Coins • Withdraw Instantly</p>
          </div>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex w-full items-center justify-center space-x-3 rounded-2xl bg-[#25D366] py-4 font-bold text-white shadow-[0_0_20px_rgba(37,211,102,0.2)]"
        >
          <MessageCircle size={24} fill="currentColor" />
          <span>Join Community</span>
        </motion.button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex w-full items-center justify-between gap-4"
      >
        <button 
          onClick={() => setView("login")}
          className="flex h-16 flex-1 items-center justify-center rounded-2xl bg-white/5 font-black uppercase tracking-widest backdrop-blur-md border border-white/10 transition-all hover:bg-white/10"
        >
          <div className="flex items-center space-x-2">
            <LogIn size={18} className="text-yellow-400" />
            <span>Login</span>
          </div>
        </button>

        <button 
          onClick={() => setView("register")}
          className="flex h-16 flex-1 items-center justify-center rounded-2xl bg-yellow-400 font-black uppercase tracking-widest text-black transition-all hover:bg-yellow-300 shadow-[0_10px_20px_rgba(250,204,21,0.2)]"
        >
          <div className="flex items-center space-x-2">
            <UserPlus size={18} />
            <span>Register</span>
          </div>
        </button>
      </motion.div>
    </div>
  );

  const renderLogin = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="relative z-10 flex h-full flex-col px-6 py-10"
    >
      <button onClick={() => setView("landing")} className="mb-8 flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10">
        <ArrowLeft size={20} />
      </button>

      <div className="mb-10">
        <h2 className="text-4xl font-black uppercase italic tracking-tighter">Welcome <span className="text-yellow-400">Back</span></h2>
        <p className="text-gray-400 mt-2">Login with your registered details</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Mobile Number</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400" size={18} />
            <input 
              type="tel" 
              value={loginMobile}
              onChange={(e) => setLoginMobile(e.target.value)}
              placeholder="Enter your number"
              className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-12 pr-4 focus:border-yellow-400/50 focus:outline-none focus:ring-1 focus:ring-yellow-400/50"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400" size={18} />
            <input 
              type="password" 
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-12 pr-4 focus:border-yellow-400/50 focus:outline-none focus:ring-1 focus:ring-yellow-400/50"
            />
          </div>
        </div>

        <button 
          onClick={handleLogin}
          className="mt-8 flex h-16 w-full items-center justify-center rounded-2xl bg-yellow-400 font-black uppercase tracking-widest text-black shadow-[0_10px_20px_rgba(250,204,21,0.2)]"
        >
          Login Now
        </button>
      </div>
    </motion.div>
  );

  const renderRegister = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="relative z-10 flex h-full flex-col px-6 py-10 overflow-y-auto"
    >
      <button onClick={() => setView("landing")} className="mb-8 flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 shrink-0">
        <ArrowLeft size={20} />
      </button>

      <div className="mb-8 shrink-0">
        <h2 className="text-4xl font-black uppercase italic tracking-tighter">Create <span className="text-yellow-400">Account</span></h2>
        <p className="text-gray-400 mt-2">Join GT CLASH and start winning</p>
      </div>

      <div className="space-y-4 pb-10">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Mobile Number</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400" size={18} />
            <input 
              type="tel" 
              value={regMobile}
              onChange={(e) => setRegMobile(e.target.value)}
              placeholder="Enter mobile number"
              className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-12 pr-4 focus:border-yellow-400/50 focus:outline-none focus:ring-1 focus:ring-yellow-400/50"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Gmail Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400" size={18} />
            <input 
              type="email" 
              value={regGmail}
              onChange={(e) => setRegGmail(e.target.value)}
              placeholder="Enter your gmail"
              className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-12 pr-4 focus:border-yellow-400/50 focus:outline-none focus:ring-1 focus:ring-yellow-400/50"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Username</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400" size={18} />
            <input 
              type="text" 
              value={regUsername}
              onChange={(e) => setRegUsername(e.target.value)}
              placeholder="Create a username"
              className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-12 pr-4 focus:border-yellow-400/50 focus:outline-none focus:ring-1 focus:ring-yellow-400/50"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400" size={18} />
            <input 
              type="password" 
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
              placeholder="Create a password"
              className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-12 pr-4 focus:border-yellow-400/50 focus:outline-none focus:ring-1 focus:ring-yellow-400/50"
            />
          </div>
        </div>

        <button 
          onClick={handleRegister}
          className="mt-4 flex h-16 w-full items-center justify-center rounded-2xl bg-yellow-400 font-black uppercase tracking-widest text-black shadow-[0_10px_20px_rgba(250,204,21,0.2)]"
        >
          Register Now
        </button>
      </div>
    </motion.div>
  );

  const renderGameDetail = () => {
    if (selectedGame === null) return null;
    
    return (
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col h-full bg-[#0f172a]"
      >
        <div className="flex items-center p-6">
          <button 
            onClick={() => setSelectedGame(null)}
            className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white"
          >
            <ArrowLeft size={20} />
          </button>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Game Screen</p>
        </div>
      </motion.div>
    );
  };

  const renderDashboard = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative z-10 flex h-full flex-col"
    >
      {/* Header */}
      {selectedGame === null && (
        <header className="flex items-center justify-between px-6 pt-10 pb-4">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-yellow-400 flex items-center justify-center text-black font-black italic">GT</div>
            <h1 className="text-xl font-black uppercase italic tracking-tighter">GT <span className="text-yellow-400">CLASH</span></h1>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setView("wallet")}
              className="flex items-center space-x-2 rounded-full bg-white/10 px-4 py-2 border border-white/10 backdrop-blur-md"
            >
              <Wallet size={16} className="text-yellow-400" />
              <span className="text-xs font-bold uppercase tracking-wider">Wallet</span>
              <div className="h-4 w-[1px] bg-white/20 mx-1" />
              <Coins size={14} className="text-yellow-400" />
              <span className="text-sm font-bold">{currentUser?.coins || 0}</span>
            </button>
            <button 
              onClick={startQRTimer}
              className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center border border-white/10"
            >
              <Bell size={18} />
            </button>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 overflow-y-auto ${selectedGame === null ? "px-6 py-4" : ""}`}>
        {selectedGame !== null ? renderGameDetail() : (
          <>
            {activeTab === "games" && (
          <div className="space-y-6">
            {/* Carousel */}
            <div className="relative h-48 w-full overflow-hidden rounded-3xl bg-white/5 border border-white/10 shadow-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={carouselIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center cursor-pointer"
                  onClick={() => {
                    const links = [
                      "https://whatsapp.com/channel/0029Vb8FPCh0AgWEhG9ESl3R",
                      "https://youtube.com/@ng_gaming20?si=0A7dD1PWvqM826Yo",
                      "https://t.me/purushotamkumar201120",
                      "https://www.instagram.com/purushotam_kr_20?igsh=MWtqMHo1aXBua3UxYQ=="
                    ];
                    window.open(links[carouselIndex], "_blank");
                  }}
                >
                  {carouselIndex === 0 && (
                    <>
                      <MessageCircle size={48} className="text-green-400 mb-4" />
                      <h3 className="text-xl font-black uppercase italic">Follow WhatsApp</h3>
                      <p className="text-gray-400 text-sm">Get latest updates instantly</p>
                    </>
                  )}
                  {carouselIndex === 1 && (
                    <>
                      <Gamepad2 size={48} className="text-red-500 mb-4" />
                      <h3 className="text-xl font-black uppercase italic">Subscribe YouTube</h3>
                      <p className="text-gray-400 text-sm">Watch gameplay & tutorials</p>
                    </>
                  )}
                  {carouselIndex === 2 && (
                    <>
                      <MessageCircle size={48} className="text-blue-400 mb-4" />
                      <h3 className="text-xl font-black uppercase italic">Join Telegram</h3>
                      <p className="text-gray-400 text-sm">Connect with community</p>
                    </>
                  )}
                  {carouselIndex === 3 && (
                    <>
                      <UserCircle2 size={48} className="text-pink-500 mb-4" />
                      <h3 className="text-xl font-black uppercase italic">Follow Instagram</h3>
                      <p className="text-gray-400 text-sm">Daily contests & winners</p>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
              
              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {[0, 1, 2, 3].map(i => (
                  <div key={i} className={`h-1.5 w-1.5 rounded-full transition-all ${carouselIndex === i ? "bg-yellow-400 w-4" : "bg-white/20"}`} />
                ))}
              </div>
            </div>

            {/* Small Boxes Grid */}
            <div className="grid grid-cols-3 gap-3">
              {GAMES_DATA.map((game, i) => (
                <motion.div 
                  key={i} 
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedGame(i)}
                  className="relative h-24 overflow-hidden rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center cursor-pointer"
                >
                  <img 
                    src={game.image} 
                    alt={game.title} 
                    className="absolute inset-0 h-full w-full object-cover opacity-60"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="relative z-10 flex flex-col items-center justify-end h-full pb-2 w-full px-1">
                    <span className="text-[8px] font-black uppercase text-yellow-400 leading-none mb-1">{game.subtitle}</span>
                    <span className="text-[10px] font-black uppercase text-white leading-none text-center">{game.title}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "earn" && (
          <div className="space-y-4">
            <h3 className="text-2xl font-black uppercase italic">Daily <span className="text-yellow-400">Tasks</span></h3>
            
            <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4 border border-white/10">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Join Telegram</h4>
                  <p className="text-xs text-gray-500">Official Channel</p>
                </div>
              </div>
              <button 
                onClick={() => window.open("https://t.me/purushotamkumar201120", "_blank")}
                className="rounded-lg bg-blue-500 px-4 py-2 text-[10px] font-black uppercase text-white"
              >
                Join
              </button>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4 border border-white/10">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
                  <Gamepad2 size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Subscribe YouTube</h4>
                  <p className="text-xs text-gray-500">GT Clash Official</p>
                </div>
              </div>
              <button 
                onClick={() => window.open("https://youtube.com/@ng_gaming20?si=0A7dD1PWvqM826Yo", "_blank")}
                className="rounded-lg bg-red-500 px-4 py-2 text-[10px] font-black uppercase text-white"
              >
                Subscribe
              </button>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4 border border-white/10">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500">
                  <UserCircle2 size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Follow Instagram</h4>
                  <p className="text-xs text-gray-500">@gtclash_pro</p>
                </div>
              </div>
              <button 
                onClick={() => window.open("https://www.instagram.com/purushotam_kr_20?igsh=MWtqMHo1aXBua3UxYQ==", "_blank")}
                className="rounded-lg bg-pink-500 px-4 py-2 text-[10px] font-black uppercase text-white"
              >
                Follow
              </button>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4 border border-white/10">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Follow WhatsApp</h4>
                  <p className="text-xs text-gray-500">Latest Updates</p>
                </div>
              </div>
              <button 
                onClick={() => window.open("https://whatsapp.com/channel/0029Vb8FPCh0AgWEhG9ESl3R", "_blank")}
                className="rounded-lg bg-green-500 px-4 py-2 text-[10px] font-black uppercase text-white"
              >
                Follow
              </button>
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="flex flex-col items-center space-y-6 pt-6 pb-10">
            <div className="relative">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 p-1">
                <div className="h-full w-full rounded-full bg-[#0f172a] overflow-hidden flex items-center justify-center">
                  {currentUser?.photo ? (
                    <img src={currentUser.photo} alt="Profile" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <UserCircle2 size={60} className="text-yellow-400" />
                  )}
                </div>
              </div>
              <button 
                onClick={() => {
                  setIsEditing(true);
                  setEditUsername(currentUser?.username || "");
                  setEditPhoto(currentUser?.photo || "");
                }}
                className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-yellow-400 border-4 border-[#0f172a] flex items-center justify-center text-black"
              >
                <Menu size={14} />
              </button>
            </div>

            {isEditing ? (
              <div className="w-full space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Profile Photo URL</label>
                  <input 
                    type="text" 
                    value={editPhoto}
                    onChange={(e) => setEditPhoto(e.target.value)}
                    placeholder="Paste image URL"
                    className="w-full rounded-xl bg-white/5 border border-white/10 py-3 px-4 text-sm focus:border-yellow-400/50 focus:outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Username</label>
                  <input 
                    type="text" 
                    value={editUsername}
                    onChange={(e) => setEditUsername(e.target.value)}
                    placeholder="Enter new username"
                    className="w-full rounded-xl bg-white/5 border border-white/10 py-3 px-4 text-sm focus:border-yellow-400/50 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Old Password</label>
                    <input 
                      type="password" 
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      placeholder="Old password"
                      className="w-full rounded-xl bg-white/5 border border-white/10 py-3 px-4 text-sm focus:border-yellow-400/50 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">New Password</label>
                    <input 
                      type="password" 
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="New password"
                      className="w-full rounded-xl bg-white/5 border border-white/10 py-3 px-4 text-sm focus:border-yellow-400/50 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="flex-1 rounded-xl bg-white/5 py-3 font-bold text-sm border border-white/10"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleUpdateProfile}
                    className="flex-1 rounded-xl bg-yellow-400 py-3 font-bold text-sm text-black"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="text-center">
                  <h3 className="text-2xl font-black uppercase italic">{currentUser?.username || "Player"}</h3>
                  <div className="flex flex-col space-y-1 mt-1">
                    <p className="text-gray-500 text-sm">{currentUser?.mobile}</p>
                    <p className="text-gray-500 text-xs">{currentUser?.gmail}</p>
                  </div>
                </div>
                <div className="w-full grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/5 p-4 border border-white/10 text-center">
                    <p className="text-xs text-gray-500 uppercase font-bold">Total Games</p>
                    <p className="text-xl font-black">0</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4 border border-white/10 text-center">
                    <p className="text-xs text-gray-500 uppercase font-bold">Total Wins</p>
                    <p className="text-xl font-black text-green-400">0</p>
                  </div>
                </div>
                <button 
                  onClick={() => setView("landing")}
                  className="w-full rounded-2xl bg-red-500/10 py-4 font-bold text-red-500 border border-red-500/20"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </>
    )}
  </main>

      {/* Bottom Navigation */}
      {selectedGame === null && (
        <nav className="h-20 bg-white/5 backdrop-blur-xl border-t border-white/10 flex items-center justify-around px-6">
          <button 
            onClick={() => setActiveTab("earn")}
            className={`flex flex-col items-center space-y-1 transition-all ${activeTab === "earn" ? "text-yellow-400" : "text-gray-500"}`}
          >
            <CircleDollarSign size={24} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Earn</span>
          </button>
          
          <button 
            onClick={() => setActiveTab("games")}
            className={`relative -top-6 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-400 text-black shadow-[0_10px_20px_rgba(250,204,21,0.3)] transition-all active:scale-90`}
          >
            <Gamepad2 size={32} />
          </button>

          <button 
            onClick={() => setActiveTab("profile")}
            className={`flex flex-col items-center space-y-1 transition-all ${activeTab === "profile" ? "text-yellow-400" : "text-gray-500"}`}
          >
            <UserCircle2 size={24} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
          </button>
        </nav>
      )}
    </motion.div>
  );

  const renderWallet = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="relative z-10 flex h-full flex-col px-6 py-10"
    >
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => setView("dashboard")} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10">
          <ArrowLeft size={20} />
        </button>
        <div className="flex rounded-full bg-white/5 p-1 border border-white/10">
          <button 
            onClick={() => setWalletMode("deposit")}
            className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all ${walletMode === "deposit" ? "bg-yellow-400 text-black" : "text-gray-400"}`}
          >
            Deposit
          </button>
          <button 
            onClick={() => setWalletMode("withdraw")}
            className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all ${walletMode === "withdraw" ? "bg-yellow-400 text-black" : "text-gray-400"}`}
          >
            Withdraw
          </button>
        </div>
      </div>

      {walletMode === "deposit" ? (
        <>
          <div className="mb-10">
            <h2 className="text-4xl font-black uppercase italic tracking-tighter">Add <span className="text-yellow-400">Money</span></h2>
            <p className="text-gray-400 mt-2">Set amount and pay securely</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Enter Amount</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400 font-bold">₹</div>
                <input 
                  type="number" 
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-10 pr-4 text-2xl font-black focus:border-yellow-400/50 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {presetAmounts.map(amount => (
                <button 
                  key={amount}
                  onClick={() => setDepositAmount(amount.toString())}
                  className="rounded-xl bg-white/5 border border-white/10 py-3 text-sm font-bold transition-all hover:bg-yellow-400 hover:text-black"
                >
                  ₹{amount}
                </button>
              ))}
            </div>

            <button 
              onClick={() => {
                if (!depositAmount || parseInt(depositAmount) < 10) {
                  alert("Minimum deposit is ₹10");
                  return;
                }
                startQRTimer();
              }}
              className="mt-8 flex h-16 w-full items-center justify-center rounded-2xl bg-yellow-400 font-black uppercase tracking-widest text-black shadow-[0_10px_20px_rgba(250,204,21,0.2)]"
            >
              Pay Now
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="mb-10">
            <h2 className="text-4xl font-black uppercase italic tracking-tighter">Withdraw <span className="text-yellow-400">Money</span></h2>
            <p className="text-gray-400 mt-2">Minimum withdrawal: 50 Coins</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Enter Coins</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400 font-bold">
                  <Coins size={16} />
                </div>
                <input 
                  type="number" 
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="Min 50"
                  className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-2xl font-black focus:border-yellow-400/50 focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-white/5 p-4 border border-white/10 space-y-3">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span className="text-gray-500">Amount to Receive</span>
                <span className="text-green-400">₹{withdrawAmount ? Math.max(0, parseInt(withdrawAmount) - 20) : 0}</span>
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-gray-600">
                <span>Service Fee</span>
                <span>₹20</span>
              </div>
              <div className="h-[1px] bg-white/10" />
              <div className="space-y-1">
                <p className="text-[10px] text-yellow-400/70 font-bold uppercase">Withdrawal Rules:</p>
                <p className="text-[9px] text-gray-500">• 50 Coins = ₹30 (₹20 Fee)</p>
                <p className="text-[9px] text-gray-500">• 100 Coins = ₹80 (₹20 Fee)</p>
                <p className="text-[9px] text-gray-500">• ₹20 will be deducted from any amount</p>
              </div>
            </div>

            <button 
              onClick={() => {
                const amount = parseInt(withdrawAmount);
                if (!withdrawAmount || amount < 50) {
                  alert("Minimum withdrawal is 50 Coins");
                  return;
                }
                if ((currentUser?.coins || 0) < amount) {
                  alert("Insufficient coins!");
                  return;
                }
                alert("Withdrawal request submitted! You will receive ₹" + (amount - 20) + " soon.");
              }}
              className="mt-8 flex h-16 w-full items-center justify-center rounded-2xl bg-yellow-400 font-black uppercase tracking-widest text-black shadow-[0_10px_20px_rgba(250,204,21,0.2)]"
            >
              Withdraw Now
            </button>
          </div>
        </>
      )}
    </motion.div>
  );

  const renderQR = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="relative z-10 flex h-full flex-col items-center justify-center px-6 py-10"
    >
      <button onClick={() => setView("dashboard")} className="absolute top-10 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10">
        <ArrowLeft size={20} />
      </button>

      <div className="w-full max-w-xs overflow-hidden rounded-[40px] bg-white p-8 shadow-2xl">
        <div className="mb-6 text-center">
          <h3 className="text-xl font-black text-black uppercase tracking-tight">Scan to Pay</h3>
          <p className="text-lg font-black text-yellow-500 mb-1">₹{depositAmount}</p>
          <p className="text-xs text-gray-500 font-bold">UPI ID: 9693908559@fam</p>
        </div>
        
        <div className="relative aspect-square w-full rounded-3xl bg-gray-100 p-4">
          <img 
            src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=9693908559@fam&pn=GT%20Clash&am=${depositAmount}&cu=INR`} 
            alt="Payment QR" 
            className="h-full w-full"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-12 w-12 rounded-xl bg-yellow-400 flex items-center justify-center text-black font-black italic shadow-lg border-4 border-white">GT</div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 rounded-full bg-black/5 px-4 py-2">
            <div className={`h-2 w-2 rounded-full ${timeLeft > 0 ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
            <span className="text-sm font-black text-black">{timeLeft > 0 ? formatTime(timeLeft) : "EXPIRED"}</span>
          </div>
          {timeLeft === 0 && (
            <p className="mt-4 text-sm font-bold text-red-500 uppercase tracking-wider">Payment Unsuccessful</p>
          )}
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-gray-400 px-10">
        Please complete the payment within 5 minutes. Do not close this screen.
      </p>
    </motion.div>
  );

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0f172a] font-sans text-white">
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-overlay"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f172a]/80 to-[#0f172a]" />
        
        {/* Big "P" Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <span className="text-[60vh] font-black text-white/[0.03] select-none leading-none">P</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === "landing" && renderLanding()}
        {view === "login" && renderLogin()}
        {view === "register" && renderRegister()}
        {view === "dashboard" && renderDashboard()}
        {view === "wallet" && renderWallet()}
        {view === "qr" && renderQR()}
      </AnimatePresence>

      <div className="absolute top-1/4 -left-20 h-96 w-96 rounded-full bg-yellow-400/10 blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />
    </div>
  );
}




