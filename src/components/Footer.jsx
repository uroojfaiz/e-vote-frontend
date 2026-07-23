import { Link } from "react-router-dom";
import { Vote, Mail, Phone, MapPin, Facebook, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-pakGreen text-green-50 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-white/10 p-2 rounded-full">
              <Vote size={20} />
            </div>
            <span className="font-bold text-lg">E-Vote Pakistan</span>
          </div>
          <p className="text-sm text-green-100/80 leading-relaxed">
            An initiative for transparent, accessible, and secure digital democracy —
            connecting every citizen to the electoral process.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm tracking-wide uppercase text-green-200">Quick Links</h4>
          <ul className="space-y-2 text-sm text-green-100/80">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/register" className="hover:text-white transition">Register to Vote</Link></li>
            <li><Link to="/login" className="hover:text-white transition">Citizen Login</Link></li>
            <li><Link to="/voting" className="hover:text-white transition">Voting</Link></li>
            <li><Link to="/benefits" className="hover:text-white transition">Benefits</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm tracking-wide uppercase text-green-200">Resources</h4>
          <ul className="space-y-2 text-sm text-green-100/80">
            <li><span className="hover:text-white transition cursor-default">Voter Eligibility Criteria</span></li>
            <li><span className="hover:text-white transition cursor-default">Election Commission of Pakistan</span></li>
            <li><span className="hover:text-white transition cursor-default">Government Benefit Schemes</span></li>
            <li><span className="hover:text-white transition cursor-default">Data Privacy Policy</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm tracking-wide uppercase text-green-200">Contact</h4>
          <ul className="space-y-2 text-sm text-green-100/80">
            <li className="flex items-center gap-2"><Mail size={14} /> support@evote.gov.pk</li>
            <li className="flex items-center gap-2"><Phone size={14} /> 1800-VOTE-PK</li>
            <li className="flex items-center gap-2"><MapPin size={14} /> Islamabad, Pakistan</li>
          </ul>
          <div className="flex gap-3 mt-4">
            {[Facebook, Twitter, Youtube].map((Icon, i) => (
              <div key={i} className="bg-white/10 hover:bg-white/20 transition p-2 rounded-full cursor-pointer">
                <Icon size={15} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-green-100/60">
        © {new Date().getFullYear()} E-Vote Pakistan — A Digital Democracy Initiative. All rights reserved.
      </div>
    </footer>
  );
}
