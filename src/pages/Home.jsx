import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ShieldCheck, BarChart3, Mail, Smartphone, ArrowRight, CheckCircle2, Clock, Gift, GraduationCap, HeartPulse, Landmark, Mountain, Vote as VoteIcon } from "lucide-react";
import { CATEGORIES } from "../utils/categories.js";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../utils/api.js";

const HERO_IMAGES = [
  { src: "https://images.unsplash.com/photo-1597543177355-e874cee9dee8?auto=format&fit=crop&w=1600&q=75", caption: "The flag that unites every province, every citizen." },
  { src: "https://images.unsplash.com/photo-1514558427911-8e293bebf18c?auto=format&fit=crop&w=1600&q=75", caption: "From the peaks of Hunza to the plains of Punjab — one Pakistan." },
  { src: "https://images.unsplash.com/photo-1622546758596-f1f06ba11f58?auto=format&fit=crop&w=1600&q=75", caption: "A nation built on resolve — history, culture, and the future together." },
  { src: "https://images.unsplash.com/photo-1716672272742-f9990ab63f25?auto=format&fit=crop&w=1600&q=75", caption: "Pakistan today — a country in motion, building forward." },
  { src: "https://images.unsplash.com/photo-1704667408079-aa8590679e12?auto=format&fit=crop&w=1600&q=75", caption: "Every citizen, every province — represented, together." },
];

const animatedIcons = [
  { icon: GraduationCap, color: "#0B6E4F" },
  { icon: HeartPulse, color: "#B3261E" },
  { icon: Landmark, color: "#8A6D00" },
  { icon: Mountain, color: "#1A5276" },
  { icon: VoteIcon, color: "#7B2D8B" },
  { icon: Gift, color: "#01411C" },
];

const features = [
  { icon: ShieldCheck, title: "Secure & Verified", desc: "CNIC-based identity verification ensures every vote is authentic and fraud-free." },
  { icon: Mail, title: "Instant Notifications", desc: "Get emailed the moment you turn eligible, or when new government benefits launch." },
  { icon: BarChart3, title: "Transparent Analytics", desc: "Real, exact demographic insight — not vague charts — published for accountability." },
  { icon: Smartphone, title: "Fully Responsive", desc: "Vote and apply for benefits from anywhere — mobile, tablet, or desktop." },
];

export default function Home() {
  const { user } = useAuth();
  const [recent, setRecent] = useState([]);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setHeroIndex((i) => (i + 1) % HERO_IMAGES.length), 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (user) api.get("/benefits").then(({ data }) => setRecent(data.slice(0, 3))).catch(() => {});
  }, [user]);

  return (
    <div>
      {/* Hero — light, professional, minimal green */}
      <section className="relative overflow-hidden bg-white border-b border-gray-100">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-pakGreen via-pakGreen-light to-pakGreen" />
        <div className="max-w-7xl mx-auto px-6 py-16 sm:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block bg-pakGreen-soft text-pakGreen px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-5"
            >
              🇵🇰 A National Digital Democracy Initiative
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5 text-gray-800"
            >
              Your Vote. Your Province. <span className="text-pakGreen">Your Future.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-500 max-w-xl mb-8"
            >
              Register once, get verified automatically, and cast your vote securely.
              Discover and apply for education, health, and financial support programs
              relevant to you.
            </motion.p>
            {!user && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-4">
                <Link to="/register" className="group bg-pakGreen text-white font-semibold px-6 py-3 rounded-full hover:bg-pakGreen-light transition shadow-md flex items-center gap-2">
                  Register Now <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                </Link>
                <Link to="/login" className="border-2 border-gray-200 px-6 py-3 rounded-full hover:border-pakGreen transition font-semibold text-gray-700">
                  I'm Already Registered
                </Link>
              </motion.div>
            )}
            {user && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-4">
                <Link to="/voting" className="bg-pakGreen text-white font-semibold px-6 py-3 rounded-full hover:bg-pakGreen-light transition shadow-md flex items-center gap-2">
                  Go to Voting <ArrowRight size={16} />
                </Link>
                <Link to="/benefits" className="border-2 border-gray-200 px-6 py-3 rounded-full hover:border-pakGreen transition font-semibold text-gray-700">
                  Browse Benefits
                </Link>
              </motion.div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative rounded-3xl overflow-hidden shadow-xl h-64 sm:h-72 lg:h-80"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={heroIndex}
                src={HERO_IMAGES[heroIndex].src}
                alt="Pakistan"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={heroIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-white font-semibold text-sm sm:text-base leading-snug drop-shadow"
                >
                  {HERO_IMAGES[heroIndex].caption}
                </motion.p>
              </AnimatePresence>
            </div>
            {/* progress dots */}
            <div className="absolute top-3 right-3 flex gap-1.5">
              {HERO_IMAGES.map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all ${i === heroIndex ? "w-5 bg-white" : "w-1.5 bg-white/50"}`} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Animated icon strip — replaces static image mosaic */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex justify-center gap-4 sm:gap-8 flex-wrap">
          {animatedIcons.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring" }}
              animate={{ y: [0, -8, 0] }}
              className="flex flex-col items-center gap-2"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shadow-sm"
                style={{ backgroundColor: item.color + "18" }}
              >
                <item.icon size={26} style={{ color: item.color }} />
              </motion.div>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 mt-4">Education, health, finance, terrain, democracy, opportunity — one platform for all of Pakistan.</p>
      </section>

      {/* Personalized section for logged-in users */}
      {user && (
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid sm:grid-cols-3 gap-5">
            <div className={`rounded-2xl p-5 border flex items-center gap-3 ${user.isEligibleToVote ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"}`}>
              {user.isEligibleToVote ? <CheckCircle2 className="text-green-600" size={26} /> : <Clock className="text-amber-600" size={26} />}
              <div>
                <p className="font-semibold text-sm text-gray-800">{user.isEligibleToVote ? "Eligible to Vote" : "Not Yet Eligible"}</p>
                <Link to="/voting" className="text-xs text-blue-600 hover:underline">Go to Voting →</Link>
              </div>
            </div>
            {recent.slice(0, 2).map((b) => (
              <Link key={b._id} to={`/benefits/${b.category}`} className="rounded-2xl p-5 border border-gray-100 bg-white hover:shadow-md transition flex items-center gap-3">
                <Gift className="text-pakGreen shrink-0" size={22} />
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-gray-800 truncate">{b.title}</p>
                  <p className="text-xs text-gray-400 capitalize">{b.category} update</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="text-pakGreen font-semibold text-sm tracking-wide uppercase">Platform Features</span>
          <h2 className="text-3xl font-bold text-gray-800 mt-2">Why E-Vote Pakistan?</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="bg-pakGreen-soft text-pakGreen p-3 rounded-xl w-fit mb-4">
                <f.icon size={22} />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Category explainer — read about each area, with its own color identity */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-pakGreen font-semibold text-sm tracking-wide uppercase">Learn More</span>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">What We're Building, By Category</h2>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto text-sm">
              Every category has current initiatives and a future roadmap — read about it, then apply for what fits you.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.filter((c) => c.key !== "general").map((c, i) => (
              <motion.div key={c.key} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <Link
                  to={user ? `/benefits/${c.key}` : "/register"}
                  className="group block bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all h-full"
                >
                  <div className="h-28 overflow-hidden relative">
                    <img src={c.image} alt={c.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, ${c.color}CC)` }} />
                    <div className="absolute bottom-2 left-3 w-8 h-8 rounded-lg flex items-center justify-center bg-white/90">
                      <c.icon size={16} style={{ color: c.color }} />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-gray-800 mb-1">{c.label}</h3>
                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">{c.about}</p>
                    <span className="flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all" style={{ color: c.color }}>
                      {user ? "View programs" : "Register to explore"} <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {!user && (
        <section className="py-16 text-center bg-white">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Ready to make your voice count?</h2>
          <Link to="/register" className="bg-pakGreen text-white px-8 py-3 rounded-full font-semibold hover:bg-pakGreen-light transition inline-flex items-center gap-2">
            Get Started <ArrowRight size={16} />
          </Link>
        </section>
      )}
    </div>
  );
}
