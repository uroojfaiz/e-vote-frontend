import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Vote, LogOut, Gift, Bell } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../utils/api.js";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!user) return;
    const fetchUnread = () => api.get("/notifications/unread-count").then(({ data }) => setUnread(data.count)).catch(() => {});
    fetchUnread();
    const interval = setInterval(fetchUnread, 15000); // poll every 15s for near real-time updates
    return () => clearInterval(interval);
  }, [user, location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const linkClass = (path) =>
    `text-sm font-medium transition ${location.pathname.startsWith(path) ? "text-pakGreen" : "text-gray-500 hover:text-pakGreen"}`;

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-pakGreen p-2 rounded-full">
            <Vote size={20} className="text-white" />
          </div>
          <span className="font-bold text-pakGreen text-lg sm:text-xl">E-Vote Pakistan</span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          {user ? (
            <>
              <Link to="/voting" className={linkClass("/voting")}>Voting</Link>
              <Link to="/benefits" className={`hidden sm:flex items-center gap-1 ${linkClass("/benefits")}`}>
                <Gift size={15} /> Benefits
              </Link>
              <Link to="/notifications" className="relative text-gray-500 hover:text-pakGreen transition">
                <Bell size={19} />
                {unread > 0 && (
                  <motion.span
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-1"
                  >
                    {unread > 9 ? "9+" : unread}
                  </motion.span>
                )}
              </Link>
              {user.role === "admin" && <Link to="/admin" className={linkClass("/admin")}>Admin</Link>}
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 bg-pakGreen text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-pakGreen-light transition"
              >
                <LogOut size={15} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-pakGreen font-medium hover:text-pakGreen-light transition text-sm">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-pakGreen text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-pakGreen-light transition"
              >
                Register to Vote
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
