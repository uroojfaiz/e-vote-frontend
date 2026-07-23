import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Compass, Lightbulb, ArrowLeft } from "lucide-react";
import api from "../utils/api.js";
import { getCategory } from "../utils/categories.js";
import CategoryHero from "../components/CategoryHero.jsx";

export default function BenefitCategory() {
  const { key } = useParams();
  const category = getCategory(key);
  const [benefits, setBenefits] = useState([]);
  const [applying, setApplying] = useState(null);
  const [notice, setNotice] = useState("");

  const load = () => api.get("/benefits", { params: { category: key } }).then(({ data }) => setBenefits(data)).catch(() => {});
  useEffect(() => { load(); }, [key]);

  const handleApply = async (id) => {
    setApplying(id);
    setNotice("");
    try {
      const { data } = await api.post(`/benefits/${id}/apply`);
      setNotice(data.message);
      load();
    } catch (err) {
      setNotice(err.response?.data?.message || "Could not apply");
    } finally {
      setApplying(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link to="/benefits" className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 mb-4 transition">
        <ArrowLeft size={14} /> All categories
      </Link>

      <CategoryHero category={category} />

      {/* About + Current Focus + Future Plan */}
      <div className="grid sm:grid-cols-3 gap-5 mb-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="sm:col-span-1 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-1.5"><Compass size={15} style={{ color: category.color }} /> About</h3>
          <p className="text-sm text-gray-500 leading-relaxed">{category.about}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 }} className="sm:col-span-1 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-1.5"><CheckCircle2 size={15} style={{ color: category.color }} /> Current Focus</h3>
          <ul className="space-y-1.5">
            {category.currentFocus.map((f) => (
              <li key={f} className="text-xs text-gray-500 flex gap-1.5">
                <span className="mt-1 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: category.color }} />
                {f}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="sm:col-span-1 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-1.5"><Lightbulb size={15} style={{ color: category.color }} /> Future Plan</h3>
          <p className="text-sm text-gray-500 leading-relaxed">{category.futurePlan}</p>
        </motion.div>
      </div>

      {notice && <div className="bg-blue-50 text-blue-700 text-sm p-3 rounded-lg mb-5">{notice}</div>}

      <h2 className="text-lg font-semibold text-gray-800 mb-4">Available Updates & Programs</h2>
      {benefits.length === 0 && (
        <p className="text-gray-400 text-sm bg-white rounded-xl p-8 text-center border border-dashed">
          No {category.label.toLowerCase()} programs posted yet — check back soon.
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        {benefits.map((b, i) => (
          <motion.div key={b._id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
            {b.imageUrl && (
              <img src={b.imageUrl} alt={b.title} className="w-full h-36 object-cover" onError={(e) => (e.target.style.display = "none")} />
            )}
            <div className="p-5 flex flex-col flex-1">
            <h3 className="font-semibold text-gray-800 text-sm mb-1">{b.title}</h3>
            <p className="text-xs text-gray-400 mb-2">{b.targetProvince} · {new Date(b.createdAt).toLocaleDateString()}</p>
            <p className="text-sm text-gray-500 leading-relaxed mb-3 flex-1">{b.description}</p>
            <p className="text-xs text-gray-400 mb-3"><b>Eligibility:</b> {b.eligibilityCriteria}</p>
            {b.applyEnabled ? (
              <button
                onClick={() => handleApply(b._id)}
                disabled={b.applied || applying === b._id}
                className="w-full py-2 rounded-lg text-sm font-semibold text-white transition disabled:opacity-60"
                style={{ backgroundColor: b.applied ? "#9CA3AF" : category.color }}
              >
                {b.applied ? "Applied ✓" : applying === b._id ? "Submitting..." : "Apply Now"}
              </button>
            ) : (
              <span className="text-xs text-gray-400 italic">Informational update — no application required</span>
            )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
