import Image from "next/image";
import { Activity, ClipboardList, BarChart2, LayoutDashboard } from "lucide-react";

const NAV_LINKS = [
  { href: "#solution", label: "Solution" },
  { href: "#recognition", label: "Recognition" },
  { href: "#team", label: "Team" },
];

const STEPS = [
  {
    Icon: Activity,
    title: "Continuous monitoring",
    description:
      "Clinically validated wearables passively collect heart rate, HRV, respiratory rate, and SpO2 around the clock. No patient effort required.",
  },
  {
    Icon: ClipboardList,
    title: "Adaptive questionnaires",
    description:
      "Phase-specific symptom surveys based on validated instruments (EORTC QLQ-C30, ESAS-r, BPI) adapt dynamically to each patient's journey.",
  },
  {
    Icon: BarChart2,
    title: "Automated KPIs",
    description:
      "Symptom burden, respiratory severity, anxiety levels, and a priority index are calculated automatically after each response.",
  },
  {
    Icon: LayoutDashboard,
    title: "Doctor dashboard",
    description:
      "Doctors get a real-time overview of all patients, filtered by phase, risk level, and alarm flags, so the most urgent cases are never missed.",
  },
];

const RECOGNITION = [
  {
    title: "Boehringer Ingelheim Hackathon 2025",
    category: "Best solution — Improving Primary Care Quality",
    description:
      "Selected as the winning team in the primary care track for our approach to proactive oncological monitoring.",
    link: "https://www.boehringer-ingelheim.com/es/boehringer-ingelheim-premia-con-7500eu-las-mejores-soluciones-digitales-en-salud",
  },
  {
    title: "Startup Pioneer Program — UIC",
    category: "Selected startup",
    description:
      "Chosen by the Universitat Internacional de Catalunya's entrepreneurship programme to represent Medyournal at South Summit Madrid 2026.",
    link: "https://www.uic.es/ca/noticia/uic-barcelona-celebra-la-final-de-la-cinquena-edicio-de-lstartup-pioneer-programme-amb",
  },
  {
    title: "Santander X Entrepreneurship Grant",
    category: "Grant recipient",
    description:
      "Awarded a grant by Santander X to accelerate the development of the Medyournal platform.",
    link: "#", // TODO: replace with actual link
  },
];

const TEAM = [
  {
    name: "Fernando Guirao",
    medyournalRole: "Tech Lead",
    degree: "BSc Computer Science",
    initials: "FG",
  },
  {
    name: "Ana Zuluaga",
    medyournalRole: "Clinical Research",
    degree: "BSc Biomedicine",
    initials: "AZ",
  },
  {
    name: "Luis Sanz",
    medyournalRole: "Clinical Research",
    degree: "BSc Biomedicine",
    initials: "LS",
  },
  {
    name: "Tomás Tomeo",
    medyournalRole: "Business & Strategy",
    degree: "BSc Biomedicine",
    initials: "TT",
  },
  {
    name: "Cintia Valentí",
    medyournalRole: "Business & Strategy",
    degree: "BSc Biomedicine",
    initials: "CV",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Medyournal logo" width={32} height={32} />
            <span className="font-semibold text-slate-900 tracking-tight">Medyournal</span>
          </div>
          <nav className="hidden sm:flex items-center gap-8 text-sm text-slate-500">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-slate-900 transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="text-sm font-medium bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-full transition-colors"
          >
            Get in touch
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-teal-600 mb-4">
            Oncology · Primary Care · Digital Health
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight mb-6">
            A better follow-up for<br />oncological patients
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-500 leading-relaxed mb-10">
            Medyournal bridges the gap between appointments. It continuously collects biometric data,
            runs adaptive symptom questionnaires, and delivers automated clinical KPIs
            so doctors can prioritise care before crises occur.
          </p>
          <a
            href="#contact"
            className="inline-block bg-teal-600 hover:bg-teal-700 text-white font-medium px-8 py-3 rounded-full transition-colors"
          >
            Contact us
          </a>
        </section>

        {/* Divider */}
        <div className="border-t border-slate-100" />

        {/* Solution */}
        <section id="solution" className="max-w-5xl mx-auto px-6 py-20">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">How it works</h2>
          <p className="text-slate-500 mb-12 max-w-xl">
            A closed loop from wrist to clinic: passive data collection, intelligent analysis, and
            actionable insights for the doctor.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.title}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mb-4">
                  <step.Icon className="w-5 h-5 text-teal-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-slate-100" />

        {/* Recognition */}
        <section id="recognition" className="max-w-5xl mx-auto px-6 py-20">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Recognition</h2>
          <p className="text-slate-500 mb-12 max-w-xl">
            Validated by leading organisations in healthcare innovation and entrepreneurship.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {RECOGNITION.map((award) => (
              <div
                key={award.title}
                className="rounded-2xl border border-slate-100 p-6 flex flex-col gap-3"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-teal-600">
                  {award.category}
                </span>
                <h3 className="font-semibold text-slate-900">{award.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-1">
                  {award.description}
                </p>
                <a
                  href={award.link ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors"
                >
                  See more →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-slate-100" />

        {/* Team */}
        <section id="team" className="max-w-5xl mx-auto px-6 py-20">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Team</h2>
          <p className="text-slate-500 mb-12 max-w-xl">
            A cross-disciplinary team focused on improving the oncological patient journey.
          </p>
          <div className="flex flex-wrap justify-center gap-16">
            {TEAM.map((member) => (
              <div key={member.name} className="flex flex-col items-center text-center gap-3">
                <div className="w-20 h-20 rounded-full bg-teal-50 border-2 border-teal-100 flex items-center justify-center text-teal-700 font-bold text-lg">
                  {member.initials}
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-semibold text-slate-900 text-sm">{member.name}</p>
                  <p className="text-teal-600 text-xs font-medium">{member.medyournalRole}</p>
                  <p className="text-slate-400 text-xs">{member.degree}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-slate-100" />

        {/* Contact */}
        <section id="contact" className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Get in touch</h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">
            Interested in Medyournal? Whether you are an investor, a healthcare institution, or a
            potential partner — we would love to hear from you.
          </p>
          <a
            href="mailto:hello@medyournal.com"
            className="inline-block bg-teal-600 hover:bg-teal-700 text-white font-medium px-8 py-3 rounded-full transition-colors"
          >
            hello@medyournal.com
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Medyournal logo" width={20} height={20} />
            <span>Medyournal</span>
          </div>
          <span>© {new Date().getFullYear()} Medyournal. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
