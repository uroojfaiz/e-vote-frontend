import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Clock, Vote as VoteIcon, LayoutGrid, Gift } from "lucide-react";
import api from "../utils/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { CATEGORIES, getCategory } from "../utils/categories.js";

const TABS = [
  { key: "overview", label: "Overview", icon: LayoutGrid },
  { key: "benefits", label: "Benefits & Updates", icon: Gift },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState("overview");
  const [elections, setElections] = useState([]);
  const [benefits, setBenefits] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.get("/elections/mine").then(({ data }) => setElections(data)).catch(() => {});
  }, []);

  useEffect(() => {
    api.get("/benefits", { params: { category: activeCategory } }).then(({ data }) => setBenefits(data)).catch(() => {});
  }, [activeCategory]);

  const handleVote = async (electionId, candidateId) => {
    try {
      const { data } = await api.post("/elections/vote", { electionId, candidateId });
      setMsg(data.message);
      const { data: fresh } = await api.get("/elections/mine");
      setElections(fresh);
    } catch (err) {
      setMsg(err.response?.data?.message || "Vote failed");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-bold text-pakGreen">Assalam-o-Alaikum, {user?.fullName?.split(" ")[0]} 👋</h1>
        <p className="text-gray-500 text-sm">Here's your voting status, elections, and the latest updates for you.</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-gray-200 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition ${
              tab === t.key ? "border-pakGreen text-pakGreen" : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "overview" && (
          <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {/* Eligibility Card */}
            <div
              className={`rounded-2xl p-6 mb-8 flex items-center gap-4 shadow-sm border ${
                user?.isEligibleToVote ? "bg-green-50 border-green-200" : "bg-yellow-50 border-yellow-200"
              }`}
            >
              {user?.isEligibleToVote ? (
                <CheckCircle2 className="text-green-600 shrink-0" size={36} />
              ) : (
                <Clock className="text-yellow-600 shrink-0" size={36} />
              )}
              <div>
                <h3 className="font-semibold text-gray-800">
                  {user?.isEligibleToVote ? "You're Eligible to Vote!" : "Not Yet Eligible"}
                </h3>
                <p className="text-sm text-gray-500">
                  {user?.isEligibleToVote
                    ? `Registered under ${user?.domicileProvince} domicile. You can vote in active elections below.`
                    : "You'll receive an email automatically once you turn 18."}
                </p>
              </div>
            </div>

            {msg && <div className="bg-pakGreen-soft text-pakGreen text-sm p-3 rounded-lg mb-6">{msg}</div>}

            <h2 className="text-lg font-semibold text-gray-800 mb-4">Elections in {user?.domicileProvince}</h2>
            {elections.length === 0 && (
              <p className="text-gray-400 text-sm bg-white rounded-xl p-6 text-center border border-dashed">
                No active elections in your province right now.
              </p>
            )}
            <div className="grid sm:grid-cols-2 gap-5">
              {elections.map((el, i) => (
                <motion.div
                  key={el._id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-800">{el.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${el.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {el.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-3">{el.province}</p>
                  <div className="space-y-2">
                    {el.candidates?.map((c) => (
                      <button
                        key={c._id}
                        onClick={() => handleVote(el._id, c._id)}
                        disabled={!user?.isEligibleToVote || el.status !== "active" || el.voters?.includes(user?.id)}
                        className="w-full flex justify-between items-center border border-gray-200 rounded-lg px-3 py-2 text-sm hover:border-pakGreen hover:bg-pakGreen-soft transition disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span>{c.name} <span className="text-gray-400">({c.party})</span></span>
                        <VoteIcon size={14} className="text-pakGreen" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {tab === "benefits" && (
          <motion.div key="benefits" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {/* category filter chips */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition ${
                  activeCategory === "all" ? "bg-pakGreen text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-pakGreen-light"
                }`}
              >
                All
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setActiveCategory(c.key)}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition ${
                    activeCategory === c.key ? "text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-pakGreen-light"
                  }`}
                  style={activeCategory === c.key ? { backgroundColor: c.color } : {}}
                >
                  <c.icon size={14} /> {c.label}
                </button>
              ))}
            </div>

            {benefits.length === 0 && (
              <p className="text-gray-400 text-sm bg-white rounded-xl p-8 text-center border border-dashed">
                No updates in this category yet.
              </p>
            )}

            <div className="grid sm:grid-cols-2 gap-5">
              {benefits.map((b, i) => {
                const cat = getCategory(b.category);
                return (
                  <motion.div
                    key={b._id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: cat.bg }}>
                        <cat.icon size={18} style={{ color: cat.color }} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{b.title}</p>
                        <p className="text-xs" style={{ color: cat.color }}>{cat.label} · {b.targetProvince}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{b.description}</p>
                    <p className="text-xs text-gray-300 mt-3">{new Date(b.createdAt).toLocaleDateString()}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
