import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AreaChart, Area, BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Users, UserCheck, Clock3, LayoutGrid, PieChart as PieIcon, Gift, Vote, Trash2, Plus, Pencil, CheckCircle2, Printer } from "lucide-react";
import api from "../utils/api.js";
import { CATEGORIES, getCategory } from "../utils/categories.js";

// Vibrant, distinct palette for categorical charts (not shades of one color)
const VIVID = ["#E63946", "#F4A261", "#2A9D8F", "#264653", "#8E44AD", "#3B82F6", "#F72585", "#FFB703", "#06D6A0", "#EF476F"];

// Magnitude-based color: lowest value = red, highest = green, smooth gradient through amber
const magnitudeColor = (value, max) => {
  const pct = max ? value / max : 0;
  if (pct < 0.34) return "#E63946"; // low — red
  if (pct < 0.67) return "#F4A261"; // mid — amber
  return "#2A9D8F"; // high — green
};

const SECTIONS = [
  { key: "overview", label: "Overview", icon: LayoutGrid },
  { key: "demographics", label: "Demographics", icon: PieIcon },
  { key: "benefits", label: "Benefits", icon: Gift },
  { key: "voters", label: "Voters", icon: Users },
  { key: "elections", label: "Elections", icon: Vote },
];

export default function AdminDashboard() {
  const [section, setSection] = useState("overview");
  const [stats, setStats] = useState(null);

  useEffect(() => { api.get("/admin/demographics").then(({ data }) => setStats(data)).catch(() => {}); }, []);

  if (!stats) return <div className="text-center py-20 text-gray-400">Loading dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6">
      {/* Sidebar */}
      <div className="lg:w-56 shrink-0">
        <h1 className="text-xl font-bold text-pakGreen mb-4 px-1">Admin Panel</h1>
        <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => setSection(s.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                section === s.key ? "bg-pakGreen text-white shadow-sm" : "text-gray-500 hover:bg-pakGreen-soft"
              }`}
            >
              <s.icon size={16} /> {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <AnimatePresence mode="wait">
          {section === "overview" && <Overview key="overview" stats={stats} />}
          {section === "demographics" && <Demographics key="demographics" stats={stats} />}
          {section === "benefits" && <BenefitsManager key="benefits" />}
          {section === "voters" && <VotersManager key="voters" />}
          {section === "elections" && <ElectionsManager key="elections" />}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SectionWrap({ children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      {children}
    </motion.div>
  );
}

function Overview({ stats }) {
  const genderData = stats.genderBreakdown.map((g) => ({ name: g._id, value: g.count }));
  const provinceData = stats.provinceBreakdown.map((p) => ({ name: p._id, value: p.count }));
  const participationPct = stats.totalUsers ? Math.round((stats.eligibleVoters / stats.totalUsers) * 100) : 0;

  const blocks = [
    { label: "Eligible Turnout", value: `${participationPct}%`, icon: UserCheck, bg: "#2A9D8F" },
    { label: "Total Voters", value: stats.totalUsers, icon: Users, bg: "#F4A261" },
    { label: "Awaiting Eligibility", value: stats.minors, icon: Clock3, bg: "#E63946" },
    { label: "Eligible Now", value: stats.eligibleVoters, icon: CheckCircle2, bg: "#7B2D8B" },
  ];

  return (
    <SectionWrap>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {blocks.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="rounded-2xl p-5 shadow-sm text-white relative overflow-hidden" style={{ backgroundColor: c.bg }}>
            <c.icon size={22} className="mb-6 opacity-90" />
            <p className="text-2xl sm:text-3xl font-extrabold">{c.value}</p>
            <p className="text-xs opacity-90 mt-0.5">{c.label}</p>
            <c.icon size={70} className="absolute -right-3 -bottom-3 opacity-15" />
          </motion.div>
        ))}
      </div>

      {/* Real-time growth line — registrations over the last 14 days */}
      <ChartCard title="Citizen Registrations — Last 14 Days">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={stats.registrationTrend}>
            <defs>
              <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2A9D8F" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#2A9D8F" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tick={{ fontSize: 9 }} tickFormatter={(d) => d.slice(5)} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip />
            <Area type="monotone" dataKey="total" stroke="#2A9D8F" strokeWidth={2.5} fill="url(#growthFill)" name="Total registered" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid sm:grid-cols-2 gap-6 mt-6">
        <ChartCard title="Gender Distribution (Quick View)">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={genderData}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis /><Tooltip />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {genderData.map((_, i) => <Cell key={i} fill={VIVID[i % VIVID.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Province-wise Voters (low → high)">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={provinceData}>
              <XAxis dataKey="name" tick={{ fontSize: 9 }} interval={0} angle={-20} textAnchor="end" height={55} />
              <YAxis /><Tooltip />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {provinceData.map((p, i) => (
                  <Cell key={i} fill={magnitudeColor(p.value, Math.max(...provinceData.map((x) => x.value)))} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: "#E63946" }} /> Low turnout</span>
        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: "#F4A261" }} /> Moderate</span>
        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: "#2A9D8F" }} /> High turnout</span>
      </div>
      <p className="text-xs text-gray-400 mt-4">For exact, category-wise numbers and percentages, open the "Demographics" tab.</p>
    </SectionWrap>
  );
}

function StatRow({ label, count, total, color }) {
  const pct = total ? ((count / total) * 100).toFixed(1) : 0;
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600 capitalize">{label.replace(/_/g, " ")}</span>
        <span className="font-semibold text-gray-800">{count} <span className="text-gray-400 font-normal">({pct}%)</span></span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className="h-2 rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

function Demographics({ stats }) {
  const total = stats.totalUsers;
  return (
    <SectionWrap>
      <h2 className="text-lg font-semibold text-gray-800 mb-1">Detailed Demographics</h2>
      <p className="text-sm text-gray-500 mb-6">Exact counts and percentages across every category — total {total} registered citizens.</p>

      <div className="grid sm:grid-cols-2 gap-6">
        <DemoCard title="Gender">
          {stats.genderBreakdown.map((g, i) => <StatRow key={g._id} label={g._id} count={g.count} total={total} color={VIVID[i % VIVID.length]} />)}
        </DemoCard>
        <DemoCard title="Province / Domicile">
          {stats.provinceBreakdown.map((p, i) => <StatRow key={p._id} label={p._id} count={p.count} total={total} color={VIVID[i % VIVID.length]} />)}
        </DemoCard>
        <DemoCard title="Education Level">
          {stats.educationBreakdown.map((e, i) => <StatRow key={e._id} label={e._id} count={e.count} total={total} color={VIVID[i % VIVID.length]} />)}
        </DemoCard>
        <DemoCard title="Employment Status">
          {stats.employmentBreakdown.map((e, i) => <StatRow key={e._id} label={e._id} count={e.count} total={total} color={VIVID[i % VIVID.length]} />)}
        </DemoCard>
        <DemoCard title="Voting Eligibility">
          <StatRow label="Eligible (18+)" count={stats.eligibleVoters} total={total} color="#046A38" />
          <StatRow label="Minors (Not Yet Eligible)" count={stats.minors} total={total} color="#B9770E" />
        </DemoCard>
      </div>
    </SectionWrap>
  );
}

function DemoCard({ title, children }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h3 className="font-semibold text-gray-700 mb-4 text-sm">{title}</h3>
      {children}
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h3 className="font-semibold text-gray-700 mb-2 text-sm">{title}</h3>
      {children}
    </div>
  );
}

function BenefitsManager() {
  const [grouped, setGrouped] = useState([]);
  const [activeCat, setActiveCat] = useState("education");
  const emptyForm = { title: "", description: "", category: "education", targetProvince: "All Pakistan", eligibilityCriteria: "", applyEnabled: true, imageUrl: "" };
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [posting, setPosting] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [notice, setNotice] = useState("");

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingImg(true);
    try {
      const fd = new FormData();
      fd.append("image", file);
      const { data } = await api.post("/admin/upload-image", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setForm((f) => ({ ...f, imageUrl: data.url }));
    } catch (err) {
      setNotice(err.response?.data?.message || "Image upload failed");
    } finally {
      setUploadingImg(false);
    }
  };

  const load = () => api.get("/admin/benefits").then(({ data }) => setGrouped(data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const resetForm = () => {
    setForm({ ...emptyForm, category: activeCat });
    setEditingId(null);
  };

  const handlePost = async (e) => {
    e.preventDefault();
    setPosting(true);
    try {
      if (editingId) {
        await api.put(`/admin/benefits/${editingId}`, { ...form, category: activeCat });
        setNotice("Updated successfully.");
      } else {
        const { data } = await api.post("/admin/benefits", { ...form, category: activeCat });
        setNotice(`Posted! ${data.notifiedCount} citizens notified via email.`);
      }
      resetForm();
      load();
    } catch (err) {
      setNotice(err.response?.data?.message || "Failed to save");
    } finally {
      setPosting(false);
    }
  };

  const handleEdit = (b) => {
    setEditingId(b._id);
    setForm({
      title: b.title, description: b.description, category: b.category,
      targetProvince: b.targetProvince, eligibilityCriteria: b.eligibilityCriteria || "",
      applyEnabled: b.applyEnabled, imageUrl: b.imageUrl || "",
    });
  };

  const handleDelete = async (id) => {
    await api.delete(`/admin/benefits/${id}`);
    if (editingId === id) resetForm();
    load();
  };

  const current = grouped.find((g) => g.category === activeCat);
  const catMeta = getCategory(activeCat);

  return (
    <SectionWrap>
      <h2 className="text-lg font-semibold text-gray-800 mb-1">Benefits & Updates Management</h2>
      <p className="text-sm text-gray-500 mb-6">Each category has its own space — citizens see only what's posted here, organized the same way.</p>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {CATEGORIES.map((c) => {
          const g = grouped.find((x) => x.category === c.key);
          return (
            <button
              key={c.key}
              onClick={() => { setActiveCat(c.key); setForm((f) => ({ ...f, category: c.key })); setEditingId(null); }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                activeCat === c.key ? "text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-pakGreen-light"
              }`}
              style={activeCat === c.key ? { backgroundColor: c.color } : {}}
            >
              <c.icon size={15} /> {c.label} <span className="opacity-70 text-xs">({g?.count ?? 0})</span>
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 h-fit">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: catMeta.bg }}>
              <catMeta.icon size={17} style={{ color: catMeta.color }} />
            </div>
            <h3 className="font-semibold text-gray-700 text-sm">{editingId ? `Edit ${catMeta.label} Update` : `New ${catMeta.label} Update`}</h3>
          </div>
          {notice && <div className="bg-pakGreen-soft text-pakGreen text-xs p-2.5 rounded-lg mb-3">{notice}</div>}
          <form onSubmit={handlePost} className="space-y-3">
            <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Title" required
              value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <textarea className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Description" rows={3} required
              value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Image URL (optional — or upload below)"
              value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
            <label className="flex items-center justify-center gap-2 text-xs text-gray-500 border border-dashed rounded-lg py-2 cursor-pointer hover:bg-gray-50">
              {uploadingImg ? "Uploading..." : "📷 Or upload an image from your device"}
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploadingImg} />
            </label>
            {form.imageUrl && (
              <img src={form.imageUrl} alt="preview" className="w-full h-24 object-cover rounded-lg border border-gray-100" onError={(e) => (e.target.style.display = "none")} />
            )}
            <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Target Province (default: All Pakistan)"
              value={form.targetProvince} onChange={(e) => setForm({ ...form, targetProvince: e.target.value })} />
            <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Eligibility criteria (e.g. Students under 25, low-income households)"
              value={form.eligibilityCriteria} onChange={(e) => setForm({ ...form, eligibilityCriteria: e.target.value })} />
            <label className="flex items-center gap-2 text-xs text-gray-500">
              <input type="checkbox" checked={form.applyEnabled} onChange={(e) => setForm({ ...form, applyEnabled: e.target.checked })} />
              Citizens can apply for this (uncheck for info-only announcements)
            </label>
            <div className="flex gap-2">
              <button disabled={posting} className="flex-1 flex items-center justify-center gap-1.5 bg-pakGreen text-white py-2.5 rounded-lg font-semibold hover:bg-pakGreen-light transition disabled:opacity-60 text-sm">
                <Plus size={15} /> {posting ? "Saving..." : editingId ? "Save Changes" : "Post & Notify Citizens"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} className="px-4 py-2.5 rounded-lg text-sm font-medium border border-gray-200 text-gray-500 hover:bg-gray-50">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="lg:col-span-3 space-y-3">
          {(!current || current.items.length === 0) && (
            <p className="text-gray-400 text-sm bg-white rounded-xl p-8 text-center border border-dashed">
              No {catMeta.label.toLowerCase()} updates posted yet.
            </p>
          )}
          {current?.items.map((b) => (
            <div key={b._id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex gap-3">
              {b.imageUrl && (
                <img src={b.imageUrl} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" onError={(e) => (e.target.style.display = "none")} />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-gray-800">{b.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{b.description}</p>
                <p className="text-xs text-gray-300 mt-1">{b.targetProvince} · {new Date(b.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <button onClick={() => handleEdit(b)} className="text-gray-300 hover:text-blue-500 transition">
                  <Pencil size={15} />
                </button>
                <button onClick={() => handleDelete(b._id)} className="text-gray-300 hover:text-red-500 transition">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrap>
  );
}

function VotersManager() {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ province: "", gender: "", eligible: "", search: "" });

  const load = () => api.get("/admin/users", { params: filters }).then(({ data }) => setUsers(data)).catch(() => {});
  useEffect(() => { load(); }, [filters]);

  return (
    <SectionWrap>
      <h2 className="text-lg font-semibold text-gray-800 mb-1">Registered Voters</h2>
      <p className="text-sm text-gray-500 mb-4">{users.length} results</p>

      <div className="flex flex-wrap gap-2 mb-4">
        <input className="border rounded-lg px-3 py-1.5 text-sm" placeholder="Search name..."
          value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
        <select className="border rounded-lg px-3 py-1.5 text-sm" value={filters.gender} onChange={(e) => setFilters({ ...filters, gender: e.target.value })}>
          <option value="">All Genders</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <select className="border rounded-lg px-3 py-1.5 text-sm" value={filters.eligible} onChange={(e) => setFilters({ ...filters, eligible: e.target.value })}>
          <option value="">All Eligibility</option>
          <option value="true">Eligible</option>
          <option value="false">Not Eligible</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-100">
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Province</th>
              <th className="px-4 py-3 font-medium">Gender</th>
              <th className="px-4 py-3 font-medium">Education</th>
              <th className="px-4 py-3 font-medium">Eligible</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-b border-gray-50 hover:bg-pakGreen-soft/40">
                <td className="px-4 py-2.5 text-gray-700">{u.fullName}</td>
                <td className="px-4 py-2.5 text-gray-500">{u.domicileProvince}</td>
                <td className="px-4 py-2.5 text-gray-500 capitalize">{u.gender}</td>
                <td className="px-4 py-2.5 text-gray-500 capitalize">{u.educationLevel}</td>
                <td className="px-4 py-2.5">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${u.isEligibleToVote ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {u.isEligibleToVote ? "Yes" : "No"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionWrap>
  );
}

function ElectionsManager() {
  const [elections, setElections] = useState([]);
  const emptyCandidate = { name: "", party: "", gender: "male" };
  const [form, setForm] = useState({ title: "", province: "All Pakistan", startDate: "", endDate: "" });
  const [candidates, setCandidates] = useState([{ ...emptyCandidate }]);
  const [creating, setCreating] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = () => api.get("/elections/all").then(({ data }) => setElections(data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const addCandidateRow = () => setCandidates((c) => [...c, { ...emptyCandidate }]);
  const removeCandidateRow = (i) => setCandidates((c) => c.filter((_, idx) => idx !== i));
  const updateCandidateRow = (i, field, value) => setCandidates((c) => c.map((row, idx) => (idx === i ? { ...row, [field]: value } : row)));

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    const validCandidates = candidates
      .filter((c) => c.name.trim() && c.party.trim())
      .map((c, i) => ({ name: c.name.trim(), party: c.party.trim(), gender: c.gender, partyColor: VIVID[i % VIVID.length] }));
    try {
      await api.post("/elections", {
        title: form.title, province: form.province, startDate: form.startDate, endDate: form.endDate,
        candidates: validCandidates, status: "active",
      });
      setForm({ title: "", province: "All Pakistan", startDate: "", endDate: "" });
      setCandidates([{ ...emptyCandidate }]);
      load();
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/elections/${id}`);
    setConfirmDelete(null);
    load();
  };

  const printResults = (el) => {
    const win = window.open("", "_blank");
    const rows = el.candidates.map((c) => `<tr><td style="padding:8px 12px;">${c.name}</td><td style="padding:8px 12px;">${c.party}</td><td style="padding:8px 12px;font-weight:bold;">${c.votes}</td></tr>`).join("");
    win.document.write(`
      <html><head><title>${el.title} — Results</title></head>
      <body style="font-family:sans-serif;padding:24px;">
        <h2>${el.title}</h2>
        <p style="color:#666;">${el.province} — ${new Date().toLocaleDateString()}</p>
        <table style="width:100%;border-collapse:collapse;margin-top:16px;">
          <thead><tr style="background:#01411C;color:white;text-align:left;"><th style="padding:8px 12px;">Candidate</th><th style="padding:8px 12px;">Party</th><th style="padding:8px 12px;">Votes</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </body></html>
    `);
    win.document.close();
    win.print();
  };

  return (
    <SectionWrap>
      <h2 className="text-lg font-semibold text-gray-800 mb-1">Elections</h2>
      <p className="text-sm text-gray-500 mb-6">Create one ballot per position, add as many candidates as needed, then manage or print results.</p>

      <div className="grid lg:grid-cols-5 gap-6">
        <form onSubmit={handleCreate} className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3 h-fit">
          <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Ballot Title (e.g. Education Board Election)" required
            value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Province (or 'All Pakistan')"
            value={form.province} onChange={(e) => setForm({ ...form, province: e.target.value })} />
          <div className="grid grid-cols-2 gap-2">
            <input className="border rounded-lg px-3 py-2 text-sm" type="date" required
              value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
            <input className="border rounded-lg px-3 py-2 text-sm" type="date" required
              value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
          </div>

          <div className="border-t border-gray-100 pt-3">
            <p className="text-xs font-semibold text-gray-500 mb-2">Candidates</p>
            <div className="space-y-2">
              {candidates.map((c, i) => (
                <div key={i} className="flex gap-1.5 items-center">
                  <input className="flex-1 min-w-0 border rounded-lg px-2 py-1.5 text-xs" placeholder="Name" value={c.name}
                    onChange={(e) => updateCandidateRow(i, "name", e.target.value)} />
                  <input className="flex-1 min-w-0 border rounded-lg px-2 py-1.5 text-xs" placeholder="Party" value={c.party}
                    onChange={(e) => updateCandidateRow(i, "party", e.target.value)} />
                  <select className="border rounded-lg px-1.5 py-1.5 text-xs" value={c.gender} onChange={(e) => updateCandidateRow(i, "gender", e.target.value)}>
                    <option value="male">M</option>
                    <option value="female">F</option>
                  </select>
                  {candidates.length > 1 && (
                    <button type="button" onClick={() => removeCandidateRow(i)} className="text-gray-300 hover:text-red-500 shrink-0">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button type="button" onClick={addCandidateRow} className="mt-2 flex items-center gap-1 text-xs font-medium text-pakGreen hover:text-pakGreen-light">
              <Plus size={13} /> Add Candidate
            </button>
          </div>

          <button disabled={creating} className="w-full bg-pakGreen text-white py-2.5 rounded-lg font-semibold hover:bg-pakGreen-light transition text-sm disabled:opacity-60">
            {creating ? "Creating..." : "Create Election"}
          </button>
        </form>

        <div className="lg:col-span-3 space-y-4">
          {elections.map((el) => {
            const totalVotes = el.candidates.reduce((s, c) => s + c.votes, 0);
            const maxVotes = Math.max(...el.candidates.map((c) => c.votes), 1);
            return (
              <div key={el._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-pakGreen px-5 py-3 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-white text-sm">{el.title} <span className="opacity-70 font-normal">({el.candidates.length})</span></p>
                    <p className="text-xs text-green-100">{el.province} · {totalVotes} total votes</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${el.status === "active" ? "bg-white/20 text-white" : "bg-white/10 text-green-100"}`}>{el.status}</span>
                    <button onClick={() => printResults(el)} title="Print results" className="p-1.5 bg-white/15 hover:bg-white/25 rounded-lg transition text-white">
                      <Printer size={14} />
                    </button>
                    <button onClick={() => setConfirmDelete(el)} title="Delete election" className="p-1.5 bg-white/15 hover:bg-red-500/80 rounded-lg transition text-white">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-gray-50">
                  {el.candidates.map((c) => {
                    const pct = totalVotes ? Math.round((c.votes / totalVotes) * 100) : 0;
                    return (
                      <div key={c._id} className="p-4 flex items-center gap-3">
                        <GenderAvatar gender={c.gender} color={c.partyColor} size={44} />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-baseline">
                            <p className="font-medium text-sm text-gray-800 truncate">{c.name} <span className="text-xs text-gray-400 font-normal">{c.party}</span></p>
                            <p className="text-sm font-bold text-gray-700 shrink-0 ml-2">{c.votes}</p>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2 mt-1.5">
                            <motion.div
                              initial={{ width: 0 }} animate={{ width: `${(c.votes / maxVotes) * 100}%` }} transition={{ duration: 0.6 }}
                              className="h-2 rounded-full" style={{ backgroundColor: c.partyColor }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Delete confirmation */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4" onClick={() => setConfirmDelete(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
              <h3 className="font-bold text-gray-800 mb-1">Delete this election?</h3>
              <p className="text-sm text-gray-500 mb-5">"{confirmDelete.title}" and all its vote data will be permanently removed. This cannot be undone.</p>
              <div className="flex gap-2">
                <button onClick={() => setConfirmDelete(null)} className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-600 font-medium text-sm hover:bg-gray-50">Cancel</button>
                <button onClick={() => handleDelete(confirmDelete._id)} className="flex-1 py-2.5 rounded-lg bg-red-500 text-white font-semibold text-sm hover:bg-red-600">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrap>
  );
}

// Generic gender-based avatar — no real photos, just a silhouette icon colored by party
function GenderAvatar({ gender, color, size = 44 }) {
  return (
    <div
      className="rounded-full flex items-center justify-center shrink-0 border-2"
      style={{ width: size, height: size, borderColor: color, backgroundColor: (gender === "female" ? "#EC489915" : "#3B82F615") }}
    >
      {gender === "female" ? (
        <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="4.5" fill="#EC4899" />
          <path d="M12 12.5c-4 0-7 2.2-7 5.5v1h5.5l.7-2h1.6l.7 2H19v-1c0-3.3-3-5.5-7-5.5z" fill="#EC4899" />
        </svg>
      ) : (
        <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="4.5" fill="#3B82F6" />
          <path d="M12 13c-4.4 0-8 2.5-8 6v1h16v-1c0-3.5-3.6-6-8-6z" fill="#3B82F6" />
        </svg>
      )}
    </div>
  );
}
