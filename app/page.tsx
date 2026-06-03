import Image from "next/image";

const NAV_LINKS = [
  { href: "#solution", label: "Solution" },
  { href: "#recognition", label: "Recognition" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
];

const STEPS = [
  {
    icon: "⌚",
    title: "Continuous Monitoring",
    description:
      "Apple Watch passively collects heart rate, HRV, respiratory rate, and SpO2 around the clock — no patient effort required.",
  },
  {
    icon: "📋",
    title: "Adaptive Questionnaires",
    description:
      "Phase-specific symptom surveys based on validated instruments (EORTC QLQ-C30, ESAS-r, BPI) adapt dynamically to each patient's journey.",
  },
  {
    icon: "📊",
    title: "Automated KPIs",
    description:
      "Symptom burden, respiratory severity, anxiety levels, and a priority index are calculated automatically after each response.",
  },
  {
    icon: "🩺",
    title: "Physician Dashboard",
    description:
      "Doctors get a real-time overview of all patients — filtered by phase, risk level, and alarm flags — so the most urgent cases are never missed.",
  },
];

const RECOGNITION = [
  {
    title: "Boehringer Ingelheim Hackathon 2025",
    category: "Best solution — Improving Primary Care Quality",
    description:
      "Selected as the winning team in the primary care track for our approach to proactive oncological monitoring.",
    link: null,
  },
  {
    title: "Startup Pioneer Program — UIC",
    category: "Selected startup",
    description:
      "Chosen by the Universitat Internacional de Catalunya's entrepreneurship programme to represent Medyournal at South Summit Madrid 2026.",
    link: null,
  },
  {
    title: "Santander X Entrepreneurship Grant",
    category: "Grant recipient",
    description:
      "Awarded a €2,000 grant by Santander X to accelerate the development of the Medyournal platform.",
    link: null,
  },
];

const TEAM = [
  {
    name: "Fernando Guirao",
    role: "Computer Science",
    initials: "FG",
  },
  {
    name: "Ana Zuluaga",
    role: "Biomedical Engineering",
    initials: "AZ",
  },
  {
    name: "Luis Sanz",
    role: "Biomedical Engineering",
    initials: "LS",
  },
  {
    name: "Tomás Tomeo",
    role: "Biomedical Engineering",
    initials: "TT",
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
            Smarter follow-up for<br />oncological patients
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-500 leading-relaxed mb-10">
            Medyournal bridges the gap between appointments. It continuously collects biometric data
            from Apple Watch, runs adaptive symptom questionnaires, and delivers automated clinical
            KPIs — so doctors can prioritise care before crises occur.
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
            A closed loop from wrist to clinic — passive data collection, intelligent analysis, and
            actionable insights for the doctor.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.title}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100"
              >
                <span className="text-3xl mb-4 block">{step.icon}</span>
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
            A cross-disciplinary team combining computer science and biomedical engineering.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="flex flex-col items-center text-center gap-3">
                <div className="w-20 h-20 rounded-full bg-teal-50 border-2 border-teal-100 flex items-center justify-center text-teal-700 font-bold text-lg">
                  {member.initials}
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">{member.name}</p>
                  <p className="text-slate-400 text-xs">{member.role}</p>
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
