import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "../utils/categories.js";

export default function Benefits() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Government Benefits & Updates</h1>
        <p className="text-gray-500 text-sm mt-1">
          Browse initiatives by category — read what's being done, what's planned next, and apply for what applies to you.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CATEGORIES.map((c, i) => (
          <motion.div key={c.key} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <Link
              to={`/benefits/${c.key}`}
              className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all h-full"
            >
              <div className="h-32 overflow-hidden relative">
                <img src={c.image} alt={c.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 50%, ${c.color}CC)` }} />
                <div className="absolute bottom-2 left-3 w-9 h-9 rounded-lg flex items-center justify-center bg-white/90">
                  <c.icon size={18} style={{ color: c.color }} />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-gray-800 mb-1">{c.label}</h3>
                <p className="text-xs text-gray-500 mb-4 leading-relaxed">{c.tagline}</p>
                <span className="flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all" style={{ color: c.color }}>
                  View updates <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
