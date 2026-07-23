import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ShieldAlert, Check, Users, MapPin, X, PartyPopper } from "lucide-react";
import api from "../utils/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Voting() {
  const { user } = useAuth();
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [drawerFor, setDrawerFor] = useState(null); // election object currently open in side drawer
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [successFor, setSuccessFor] = useState(null); // candidate just voted for, drives sweet-alert style success
  const [errorMsg, setErrorMsg] = useState("");

  const load = () => api.get("/elections/mine").then(({ data }) => setElections(data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openBallot = (election) => {
    setSelectedCandidate(null);
    setErrorMsg("");
    setDrawerFor(election);
  };

  const submitVote = async () => {
    if (!selectedCandidate) return;
    setSubmitting(true);
    setErrorMsg("");
    try {
      await api.post("/elections/vote", { electionId: drawerFor._id, candidateId: selectedCandidate._id });
      setSuccessFor(selectedCandidate);
      setDrawerFor(null);
      await load();
      setTimeout(() => setSuccessFor(null), 3200);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Vote failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Voting</h1>
        <p className="text-gray-500 text-sm">Check your eligibility and cast your vote in active elections for {user?.domicileProvince}.</p>
      </motion.div>

      {/* Eligibility banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-2xl p-6 mb-8 flex items-center gap-4 border ${
          user?.isEligibleToVote ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"
        }`}
      >
        {user?.isEligibleToVote ? (
          <CheckCircle2 className="text-green-600 shrink-0" size={40} />
        ) : (
          <ShieldAlert className="text-amber-600 shrink-0" size={40} />
        )}
        <div>
          <h3 className="font-semibold text-gray-800 text-lg">
            {user?.isEligibleToVote ? "You are eligible to vote" : "You are not eligible to vote yet"}
          </h3>
          <p className="text-sm text-gray-500 mt-0.5">
            {user?.isEligibleToVote
              ? `Verified under ${user?.domicileProvince} domicile. Voting requires age 18+, which you meet — you can vote below.`
              : "Voting requires citizens to be 18 years or older. You'll be notified by email automatically the day you become eligible."}
          </p>
        </div>
      </motion.div>

      <h2 className="text-lg font-semibold text-gray-800 mb-4">Elections in {user?.domicileProvince}</h2>

      {loading && <p className="text-gray-400 text-sm">Loading elections...</p>}
      {!loading && elections.length === 0 && (
        <p className="text-gray-400 text-sm bg-white rounded-xl p-8 text-center border border-dashed">
          No active elections in your province right now. Check back soon.
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-6">
        {elections.map((el, i) => {
          const alreadyVoted = el.voters?.includes(user?.id);
          const partySet = new Set(el.candidates?.map((c) => c.party));
          const totalVotes = el.candidates?.reduce((s, c) => s + c.votes, 0) || 0;
          return (
            <motion.div
              key={el._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col"
            >
              <div className="p-5 border-b border-gray-100">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-800">{el.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full shrink-0 ${el.status === "active" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-500"}`}>
                    {alreadyVoted ? "You voted" : el.status}
                  </span>
                </div>
                {/* live stats — how many candidates, how many parties, total votes so far */}
                <div className="flex gap-4 text-xs text-gray-500 mt-2">
                  <span className="flex items-center gap-1"><Users size={13} /> {el.candidates?.length} candidates</span>
                  <span className="flex items-center gap-1"><MapPin size={13} /> {partySet.size} parties</span>
                  <span>{totalVotes} votes cast</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-end">
                <button
                  onClick={() => openBallot(el)}
                  disabled={!user?.isEligibleToVote || el.status !== "active" || alreadyVoted}
                  className="w-full py-3 rounded-xl font-semibold text-white bg-pakGreen hover:bg-pakGreen-light transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {alreadyVoted ? "Ballot Already Cast" : "Open Ballot Box"}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Side drawer — the "ballot box" opens from the side, shows all candidates by name only */}
      <AnimatePresence>
        {drawerFor && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setDrawerFor(null)}
            />
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-pakGreen text-white">
                <div>
                  <h3 className="font-bold">{drawerFor.title}</h3>
                  <p className="text-xs text-green-100">Select a candidate to mark your ballot</p>
                </div>
                <button onClick={() => setDrawerFor(null)} className="p-1.5 hover:bg-white/10 rounded-full transition">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {errorMsg && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{errorMsg}</div>}
                {drawerFor.candidates.map((c) => (
                  <button
                    key={c._id}
                    onClick={() => setSelectedCandidate(c)}
                    className="w-full flex items-center gap-4 border-2 rounded-2xl p-4 text-left transition"
                    style={{
                      borderColor: selectedCandidate?._id === c._id ? c.partyColor : "#e5e7eb",
                      backgroundColor: selectedCandidate?._id === c._id ? (c.partyColor + "12") : "transparent",
                    }}
                  >
                    <motion.div
                      animate={selectedCandidate?._id === c._id ? { scale: [1, 1.15, 1] } : {}}
                      className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 border-2"
                      style={{ borderColor: c.partyColor, backgroundColor: (c.gender === "female" ? "#EC489915" : "#3B82F615") }}
                    >
                      {c.gender === "female" ? (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="8" r="4.5" fill="#EC4899" />
                          <path d="M12 12.5c-4 0-7 2.2-7 5.5v1h5.5l.7-2h1.6l.7 2H19v-1c0-3.3-3-5.5-7-5.5z" fill="#EC4899" />
                        </svg>
                      ) : (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="8" r="4.5" fill="#3B82F6" />
                          <path d="M12 13c-4.4 0-8 2.5-8 6v1h16v-1c0-3.5-3.6-6-8-6z" fill="#3B82F6" />
                        </svg>
                      )}
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800">{c.name}</p>
                      <p className="text-sm font-medium" style={{ color: c.partyColor }}>{c.party}</p>
                    </div>
                    {selectedCandidate?._id === c._id && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0" style={{ backgroundColor: c.partyColor }}>
                        <Check size={14} />
                      </motion.div>
                    )}
                  </button>
                ))}
              </div>

              <div className="p-5 border-t border-gray-100">
                <button
                  onClick={submitVote}
                  disabled={!selectedCandidate || submitting}
                  className="w-full py-3.5 rounded-xl font-bold text-white transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{ backgroundColor: selectedCandidate?.partyColor || "#01411C" }}
                >
                  {submitting ? "Casting your vote..." : selectedCandidate ? `Cast Vote for ${selectedCandidate.name}` : "Select a candidate"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Sweet-alert style success celebration */}
      <AnimatePresence>
        {successFor && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 15 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
                className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4"
                style={{ backgroundColor: (successFor.partyColor || "#01411C") + "18" }}
              >
                <PartyPopper size={38} style={{ color: successFor.partyColor || "#01411C" }} />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Vote Cast Successfully!</h3>
              <p className="text-sm text-gray-500">
                Your vote for <b>{successFor.name}</b> ({successFor.party}) has been recorded securely.
              </p>
              <button onClick={() => setSuccessFor(null)} className="mt-5 text-sm font-semibold" style={{ color: successFor.partyColor || "#01411C" }}>
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
