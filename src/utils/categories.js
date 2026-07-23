import { GraduationCap, HeartPulse, Briefcase, Landmark, Users, Baby, Megaphone } from "lucide-react";

export const CATEGORIES = [
  {
    key: "education",
    label: "Education",
    icon: GraduationCap,
    color: "#0B6E4F",
    bg: "#E9F7F0",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=70",
    tagline: "Building a literate, skilled Pakistan.",
    about:
      "Access to quality education remains one of the most powerful tools for national progress. This space brings together scholarships, school enrollment drives, digital learning access, and skill-development programs available to registered citizens and their families.",
    currentFocus: [
      "Expanding scholarship access for underprivileged students",
      "Digital classrooms and learning resources for remote areas",
      "Technical & vocational training tied to job-market demand",
      "Adult literacy programs in underserved districts",
    ],
    futurePlan:
      "The long-term vision is to close the enrollment gap between provinces, expand STEM and vocational tracks, and make higher education more affordable — so a strong education system becomes a lever for reducing inequality nationwide.",
  },
  {
    key: "health",
    label: "Health",
    icon: HeartPulse,
    color: "#B3261E",
    bg: "#FCEEEC",
    image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=1200&q=70",
    tagline: "A healthier population is a stronger nation.",
    about:
      "This space covers health insurance schemes, vaccination drives, maternal & child healthcare programs, and hospital access initiatives — helping citizens find and apply for the coverage and care programs relevant to their province.",
    currentFocus: [
      "Universal health coverage enrollment (Sehat Card-style schemes)",
      "Maternal and child health outreach in rural areas",
      "Immunization and preventive care campaigns",
      "Mental health awareness and access programs",
    ],
    futurePlan:
      "The goal is broader insurance coverage, more primary healthcare centers in underserved regions, and stronger emergency response infrastructure — reducing the healthcare gap between urban and rural Pakistan.",
  },
  {
    key: "employment",
    label: "Employment",
    icon: Briefcase,
    color: "#1A5276",
    bg: "#EAF2F8",
    image: "https://images.unsplash.com/photo-1758873268745-dd2cf0d677b5?auto=format&fit=crop&w=1200&q=70",
    tagline: "Connecting citizens to opportunity.",
    about:
      "From government job openings to skills-training placements and self-employment loans, this section is where citizens can discover and apply for employment-related programs matched to their province and qualifications.",
    currentFocus: [
      "Public sector job openings and application drives",
      "Youth internship & apprenticeship placements",
      "Small business and self-employment loan schemes",
      "Skills certification aligned with in-demand industries",
    ],
    futurePlan:
      "Future programs aim to reduce youth unemployment through industry-linked training, expand remote work access for rural citizens, and support entrepreneurship with easier access to microfinance.",
  },
  {
    key: "financial",
    label: "Financial",
    icon: Landmark,
    color: "#8A6D00",
    bg: "#FBF3D9",
    image: "https://images.unsplash.com/photo-1560472355-536de3962603?auto=format&fit=crop&w=1200&q=70",
    tagline: "Economic relief where it's needed most.",
    about:
      "Cash transfer programs, subsidy schemes, and financial relief initiatives for low-income households are listed here — with clear eligibility criteria so citizens know exactly what they qualify for.",
    currentFocus: [
      "Conditional cash transfer programs for low-income families",
      "Utility and fuel subsidy relief schemes",
      "Financial literacy and savings programs",
      "Disaster relief and emergency financial aid",
    ],
    futurePlan:
      "The direction is toward more targeted, transparent disbursement — using verified digital identity to ensure aid reaches the households that need it most, with less leakage and delay.",
  },
  {
    key: "women",
    label: "Women",
    icon: Users,
    color: "#7B2D8B",
    bg: "#F5EAF8",
    image: "https://images.unsplash.com/photo-1590650046871-92c887180603?auto=format&fit=crop&w=1200&q=70",
    tagline: "Equal opportunity, equal voice.",
    about:
      "Programs supporting women's economic participation, safety, education, and healthcare are grouped here — including entrepreneurship grants, protection helplines, and skill-building initiatives.",
    currentFocus: [
      "Women's business grants and microloans",
      "Vocational training centers for women",
      "Legal aid and protection helpline access",
      "Maternal health and family planning support",
    ],
    futurePlan:
      "Long-term goals include raising female workforce participation, expanding safe transport and workplace protections, and increasing representation in leadership and public office.",
  },
  {
    key: "children",
    label: "Children",
    icon: Baby,
    color: "#B9770E",
    bg: "#FDF2E3",
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=70",
    tagline: "Investing early, for the next generation.",
    about:
      "Child welfare, nutrition, school enrollment support, and protection programs are listed here for families to review and apply for on behalf of their children.",
    currentFocus: [
      "Child nutrition and stunting-prevention programs",
      "Out-of-school children enrollment drives",
      "Birth registration and identity documentation support",
      "Child protection and welfare helplines",
    ],
    futurePlan:
      "The vision is universal birth registration, zero out-of-school children by expanding local school access, and stronger child-protection systems nationwide.",
  },
  {
    key: "general",
    label: "General",
    icon: Megaphone,
    color: "#01411C",
    bg: "#EAF6EE",
    image: "https://images.unsplash.com/photo-1597543177355-e874cee9dee8?auto=format&fit=crop&w=1200&q=70",
    tagline: "Announcements that affect every citizen.",
    about:
      "Nationwide announcements, civic initiatives, and updates that don't fall under a specific category — from infrastructure projects to public safety notices — are posted here.",
    currentFocus: [
      "Public infrastructure and utility announcements",
      "Civic participation and community programs",
      "Disaster preparedness and safety notices",
      "Cross-department public initiatives",
    ],
    futurePlan:
      "As more departments come online, this becomes a single, transparent feed for every citizen-facing government update — searchable, categorized, and always up to date.",
  },
];

export const getCategory = (key) => CATEGORIES.find((c) => c.key === key) || CATEGORIES[6];
