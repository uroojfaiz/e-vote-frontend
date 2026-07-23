import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const PROVINCES = [
  "Sindh", "Punjab", "Khyber Pakhtunkhwa", "Balochistan",
  "Gilgit-Baltistan", "Azad Jammu & Kashmir", "Islamabad Capital Territory",
];

const initial = {
  fullName: "", email: "", password: "", cnic: "", dateOfBirth: "", gender: "male",
  province: "Sindh", city: "", domicileProvince: "Sindh", address: "",
  educationLevel: "bachelors", employmentStatus: "student",
};

export default function Register() {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pakGreen-light text-sm";
  const labelClass = "text-sm font-medium text-gray-600 mb-1 block";

  return (
    <div className="min-h-[calc(100vh-64px)] bg-pakGreen-soft py-10 px-4 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 w-full max-w-2xl"
      >
        <h2 className="text-2xl font-bold text-pakGreen mb-1">Citizen Registration</h2>
        <p className="text-gray-500 text-sm mb-6">Complete your profile to check voting eligibility.</p>

        {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelClass}>Full Name</label>
            <input className={inputClass} name="fullName" value={form.fullName} onChange={handleChange} required />
          </div>

          <div>
            <label className={labelClass}>Email</label>
            <input className={inputClass} type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div>
            <label className={labelClass}>Password</label>
            <input className={inputClass} type="password" name="password" value={form.password} onChange={handleChange} required minLength={6} />
          </div>

          <div>
            <label className={labelClass}>CNIC (00000-0000000-0)</label>
            <input className={inputClass} name="cnic" value={form.cnic} onChange={handleChange} required placeholder="42101-1234567-1" />
          </div>
          <div>
            <label className={labelClass}>Date of Birth</label>
            <input className={inputClass} type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} required />
          </div>

          <div>
            <label className={labelClass}>Gender</label>
            <select className={inputClass} name="gender" value={form.gender} onChange={handleChange}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>City</label>
            <input className={inputClass} name="city" value={form.city} onChange={handleChange} required />
          </div>

          <div>
            <label className={labelClass}>Current Province</label>
            <select className={inputClass} name="province" value={form.province} onChange={handleChange}>
              {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass}>Domicile Province (for voting)</label>
            <select className={inputClass} name="domicileProvince" value={form.domicileProvince} onChange={handleChange}>
              {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Address</label>
            <input className={inputClass} name="address" value={form.address} onChange={handleChange} required />
          </div>

          <div>
            <label className={labelClass}>Education Level</label>
            <select className={inputClass} name="educationLevel" value={form.educationLevel} onChange={handleChange}>
              <option value="none">None</option>
              <option value="primary">Primary</option>
              <option value="matric">Matric</option>
              <option value="intermediate">Intermediate</option>
              <option value="bachelors">Bachelors</option>
              <option value="masters">Masters</option>
              <option value="phd">PhD</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Employment Status</label>
            <select className={inputClass} name="employmentStatus" value={form.employmentStatus} onChange={handleChange}>
              <option value="student">Student</option>
              <option value="employed_private">Employed (Private)</option>
              <option value="employed_government">Employed (Government)</option>
              <option value="self_employed_business">Self-Employed / Business</option>
              <option value="unemployed">Unemployed</option>
              <option value="retired">Retired</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="sm:col-span-2 bg-pakGreen text-white py-3 rounded-lg font-semibold hover:bg-pakGreen-light transition disabled:opacity-60"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already registered? <Link to="/login" className="text-pakGreen font-medium">Login</Link>
        </p>
      </motion.div>
    </div>
  );
}
