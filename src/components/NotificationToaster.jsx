import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Gift, Vote, CheckCircle2, X } from "lucide-react";
import api from "../utils/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const ICONS = { eligibility: Vote, benefit: Gift, election_update: Bell, system: CheckCircle2 };

export default function NotificationToaster() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [toasts, setToasts] = useState([]);
  const lastSeenRef = useRef(null); // ISO timestamp of the newest notification we've already shown
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!user) return;

    const poll = async () => {
      try {
        const { data } = await api.get("/notifications");
        if (!data.length) return;

        if (!initializedRef.current) {
          // First load — just record the newest timestamp, don't toast the whole history
          lastSeenRef.current = data[0].createdAt;
          initializedRef.current = true;
          return;
        }

        const fresh = data.filter((n) => new Date(n.createdAt) > new Date(lastSeenRef.current));
        if (fresh.length > 0) {
          lastSeenRef.current = data[0].createdAt;
          setToasts((prev) => [...fresh.reverse().map((n) => ({ ...n, _toastId: n._id + Date.now() })), ...prev].slice(0, 4));
          fresh.forEach((n) => {
            setTimeout(() => {
              setToasts((prev) => prev.filter((t) => t._id !== n._id));
            }, 7000);
          });
        }
      } catch {
        /* silent */
      }
    };

    poll();
    const interval = setInterval(poll, 8000);
    return () => clearInterval(interval);
  }, [user]);

  const dismiss = (id) => setToasts((prev) => prev.filter((t) => t._toastId !== id));

  const handleClick = async (n) => {
    dismiss(n._toastId);
    try {
      await api.patch(`/notifications/${n._id}/read`);
    } catch {}
    if (n.link) navigate(n.link);
  };

  if (!user) return null;

  return (
    <div className="fixed top-20 right-4 z-[100] flex flex-col gap-2.5 w-[calc(100%-2rem)] sm:w-96">
      <AnimatePresence>
        {toasts.map((n) => {
          const Icon = ICONS[n.type] || Bell;
          return (
            <motion.div
              key={n._toastId}
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.95 }}
              transition={{ type: "spring", damping: 22 }}
              onClick={() => handleClick(n)}
              className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 flex gap-3 cursor-pointer hover:shadow-xl transition"
            >
              <div className="bg-pakGreen-soft p-2 rounded-full h-fit shrink-0">
                <Icon size={17} className="text-pakGreen" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-sm text-gray-800 truncate">{n.title}</p>
                <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">{n.message}</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); dismiss(n._toastId); }}
                className="text-gray-300 hover:text-gray-500 shrink-0 h-fit"
              >
                <X size={15} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
