import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Bell, CheckCircle2, Gift, Vote } from "lucide-react";
import api from "../utils/api.js";

const ICONS = { eligibility: Vote, benefit: Gift, election_update: Bell, system: CheckCircle2 };

export default function Notifications() {
  const [notes, setNotes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/notifications").then(({ data }) => setNotes(data)).catch(() => {});
  }, []);

  const handleClick = async (n) => {
    if (!n.isRead) {
      await api.patch(`/notifications/${n._id}/read`);
      setNotes((prev) => prev.map((x) => (x._id === n._id ? { ...x, isRead: true } : x)));
    }
    if (n.link) navigate(n.link);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Notifications</h1>
      <p className="text-gray-500 text-sm mb-6">Tap any update to open exactly what it's about.</p>

      {notes.length === 0 && <p className="text-gray-400 text-center py-16">No notifications yet.</p>}
      <div className="space-y-3">
        {notes.map((n, i) => {
          const Icon = ICONS[n.type] || Bell;
          return (
            <motion.div
              key={n._id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => handleClick(n)}
              className={`flex gap-3 p-4 rounded-xl border cursor-pointer transition hover:shadow-sm ${
                n.isRead ? "bg-white border-gray-100" : "bg-pakGreen-soft border-pakGreen-light/30"
              }`}
            >
              <div className="bg-white p-2 rounded-full h-fit border border-gray-100">
                <Icon size={18} className="text-pakGreen" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-gray-800">{n.title}</h4>
                <p className="text-sm text-gray-500">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
