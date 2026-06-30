import { useState } from "react";
import { ArrowRight, Mail, Linkedin, Facebook, Github, Database, BarChart2, BrainCircuit, FileSpreadsheet, LineChart, Search, Menu, X } from "lucide-react";

const HERO_IMG = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1800&h=900&fit=crop&auto=format";
const ABOUT_IMG = "/profile.png";

const foundation = [
  {
    title: "Data Entry & Accuracy",
    tag: "Real Foundation",
    desc: "Hands-on experience entering, organizing, and double-checking records with a focus on accuracy. I treat clean, correct data as the starting point for any useful analysis.",
    tools: ["Data Entry", "Quality Checks", "Attention to Detail"],
  },
  {
    title: "Web Research",
    tag: "Real Foundation",
    desc: "Gathering, verifying, and structuring information from across the web — sourcing details, cross-checking facts, and compiling them into organized, usable spreadsheets.",
    tools: ["Sourcing", "Verification", "Compilation"],
  },
  {
    title: "HR / Recruitment Data Handling",
    tag: "Real Foundation",
    desc: "At Toyota Butuan City I screened resumes, tracked candidates, and coordinated interview schedules — keeping recruitment records organized, consistent, and up to date.",
    tools: ["Candidate Tracking", "Scheduling", "Records"],
  },
  {
    title: "Spreadsheet Organization",
    tag: "Real Foundation",
    desc: "Building and maintaining clear, well-structured spreadsheets in Excel and Google Sheets — consistent formatting, sorting, filtering, and easy-to-read layouts.",
    tools: ["Excel", "Google Sheets", "Formatting"],
  },
];

const learning = [
  {
    title: "Data Cleaning & Analysis",
    tag: "Learning",
    desc: "Practicing how to clean, sort, and summarize data in Excel and Google Sheets — using formulas, pivot tables, and filtering to turn raw rows into a clear summary.",
    tools: ["Excel Formulas", "Pivot Tables", "Google Sheets"],
  },
  {
    title: "Basic SQL",
    tag: "Learning",
    desc: "Building foundational SQL skills — writing simple SELECT queries, filtering with WHERE, and grouping data to pull the answers I need from a table.",
    tools: ["SELECT", "WHERE", "GROUP BY"],
  },
  {
    title: "Data Visualization",
    tag: "Learning",
    desc: "Getting started with visualization tools to present findings simply and clearly — learning the basics of Looker Studio and Power BI to build readable charts.",
    tools: ["Looker Studio", "Power BI"],
  },
  {
    title: "Spotting Trends & Summarizing",
    tag: "Learning",
    desc: "Developing the habit of looking past the numbers — identifying patterns, noticing what stands out, and writing short, plain-language summaries of what the data shows.",
    tools: ["Trend Spotting", "Summaries", "Reporting"],
  },
];

const skills = [
  { icon: FileSpreadsheet, label: "Data Foundation", items: ["Data entry & accuracy", "Spreadsheet organization", "Excel & Google Sheets", "Quality / consistency checks"] },
  { icon: Search, label: "Research", items: ["Web research & sourcing", "Fact verification", "Information compiling", "Structured note-keeping"] },
  { icon: Database, label: "HR Data Handling", items: ["Resume screening", "Candidate tracking", "Interview scheduling", "Record keeping"] },
  { icon: BarChart2, label: "Learning: Analysis", items: ["Data cleaning in Sheets", "Formulas & pivot tables", "Sorting & filtering", "Summarizing findings"] },
  { icon: LineChart, label: "Learning: SQL", items: ["Basic SELECT queries", "Filtering with WHERE", "Grouping data", "Reading table structure"] },
  { icon: BrainCircuit, label: "Learning: Visualization", items: ["Looker Studio basics", "Power BI basics", "Simple, readable charts", "Trend spotting"] },
];

const timeline = [
  { year: "2025", role: "Assistant Marketing Coordinator / Admin Staff", org: "LetzMarket", note: "Canada (Remote)" },
  { year: "2024–2025", role: "Social Media Manager", org: "No Boundaries Marketing Group", note: "USA (Remote)" },
  { year: "2023–2024", role: "Human Resource Staff", org: "Toyota Butuan City", note: "Butuan City, PH" },
  { year: "2022", role: "BS Information System", org: "Caraga State University", note: "Graduated" },
];

function NavBar({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  const links = ["Focus", "Skills", "About", "Contact"];
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-[#1c1916]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-14">
        <a
          href="#"
          onClick={() => {
            setActive("hero");
            setOpen(false);
          }}
          style={{ fontFamily: "'Roboto Slab', serif" }}
          className="text-[#f4ece0] font-bold tracking-tight text-base"
        >
          John Louie <span style={{ color: "#c08a2d" }}>Caparoso</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setActive(l.toLowerCase())}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: active === l.toLowerCase() ? "#c08a2d" : "rgba(241,233,219,0.65)",
                fontSize: "0.72rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                transition: "color 0.2s",
              }}
            >
              {l}
            </a>
          ))}
        </nav>
        <a
          href="mailto:johnlouiecaparoso@gmail.com"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.1em", background: "#a8341f", color: "#fbf6ee" }}
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-[0.4rem] uppercase hover:bg-[#8f2c1a] transition-colors"
        >
          Get in Touch <ArrowRight size={12} />
        </a>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open ? "true" : "false"}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-[0.4rem] text-[#f4ece0]"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-border bg-[#1c1916]/98 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => {
                  setActive(l.toLowerCase());
                  setOpen(false);
                }}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  color: active === l.toLowerCase() ? "#c08a2d" : "rgba(241,233,219,0.7)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
                className="py-3"
              >
                {l}
              </a>
            ))}
            <a
              href="mailto:johnlouiecaparoso@gmail.com"
              onClick={() => setOpen(false)}
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", letterSpacing: "0.1em", background: "#a8341f", color: "#fbf6ee" }}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[0.4rem] uppercase hover:bg-[#8f2c1a] transition-colors"
            >
              Get in Touch <ArrowRight size={12} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-end pb-16 md:pb-24 pt-20 md:pt-14 overflow-hidden" style={{ backgroundColor: "#1c1916" }}>
      <img
        src={HERO_IMG}
        alt="Spreadsheets and simple charts on a laptop screen"
        className="absolute inset-0 w-full h-full object-cover object-center"
        style={{ opacity: 0.38 }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(28,25,22,0.97) 0%, rgba(28,25,22,0.62) 55%, rgba(28,25,22,0.18) 100%)" }}
      />
      <div className="relative max-w-6xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-end">
        <div>
          <p
            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.18em", color: "#c08a2d", textTransform: "uppercase" }}
            className="mb-6"
          >
            &#9632; Available for projects
          </p>
          <h1
            style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 800, fontSize: "clamp(2.8rem, 6vw, 5rem)", color: "#f4ece0", lineHeight: 1.08, letterSpacing: "-0.02em" }}
          >
            Turning data
            <br />
            <span style={{ color: "#c08a2d" }}>into clarity.</span>
          </h1>
          <p
            style={{ fontFamily: "'Libre Franklin', sans-serif", color: "rgba(241,233,219,0.7)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "44ch" }}
            className="mt-6 mb-10"
          >
            I'm John Louie — building data analysis skills (Excel, Google Sheets,
            SQL, visualization) on a foundation of hands-on data entry, web research,
            and HR data handling. Detail-oriented and accuracy-focused.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#focus"
              style={{ fontFamily: "'Roboto Slab', serif", background: "#a8341f", color: "#fbf6ee", fontWeight: 600, fontSize: "0.95rem" }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[0.4rem] hover:bg-[#8f2c1a] transition-colors"
            >
              What I'm Building <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              style={{ fontFamily: "'Libre Franklin', sans-serif", border: "1px solid rgba(241,233,219,0.25)", color: "#f1e9db", fontSize: "0.95rem" }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[0.4rem] hover:border-[rgba(241,233,219,0.5)] transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
        <div className="flex flex-row flex-wrap md:flex-col gap-x-8 gap-y-5 self-end pb-2">
          {[
            { num: "3", label: "Professional roles held" },
            { num: "BS", label: "Information System · 2022" },
            { num: "Detail", label: "Accuracy-focused mindset" },
          ].map((s) => (
            <div key={s.label} className="flex items-baseline gap-4">
              <span style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 800, fontSize: "2.2rem", color: "#c08a2d", letterSpacing: "-0.02em" }}>
                {s.num}
              </span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(241,233,219,0.5)" }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Focus() {
  return (
    <section id="focus" className="py-16 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a8341f" }} className="mb-3">
            The Foundation
          </p>
          <h2 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)" }} className="text-foreground">
            Data Work I Already Do
          </h2>
          <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#6f6354", fontSize: "0.95rem", marginTop: "0.75rem", maxWidth: "54ch" }}>
            Real, hands-on experience handling data carefully and accurately — the
            groundwork I'm building my analysis skills on.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {foundation.map((p) => (
            <article
              key={p.title}
              className="group bg-card border border-border rounded-[0.4rem] p-6 md:p-8 flex flex-col gap-4 hover:-translate-y-1 hover:shadow-xl transition-all duration-200"
              style={{ boxShadow: "0 2px 8px rgba(33,28,23,0.07)" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div style={{ background: "rgba(168,52,31,0.08)", border: "1px solid rgba(168,52,31,0.2)", borderRadius: "0.4rem", padding: "0.5rem 0.75rem" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.63rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#a8341f" }}>
                    {p.tag}
                  </span>
                </div>
              </div>
              <h3 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "1.35rem" }} className="text-foreground">
                {p.title}
              </h3>
              <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#6f6354", lineHeight: 1.65, fontSize: "0.92rem" }}>
                {p.desc}
              </p>
              <div className="flex flex-wrap gap-2 mt-1">
                {p.tools.map((t) => (
                  <span
                    key={t}
                    style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.63rem", letterSpacing: "0.08em", background: "rgba(33,28,23,0.06)", color: "#6f6354", padding: "0.2rem 0.55rem", borderRadius: "0.25rem", border: "1px solid rgba(33,28,23,0.1)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Learning() {
  return (
    <section className="py-16 md:py-28" style={{ background: "#211c17" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c08a2d" }} className="mb-3">
            In Progress
          </p>
          <h2 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#f4ece0" }}>
            Skills I'm Building
          </h2>
          <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#b3a48d", fontSize: "0.9rem", marginTop: "0.75rem", maxWidth: "54ch" }}>
            Where I'm actively developing as an aspiring data analyst. These are
            in-progress, not delivered client work — and I'm honest about that.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {learning.map((p) => (
            <article
              key={p.title}
              className="rounded-[0.4rem] p-6 md:p-8 flex flex-col gap-4"
              style={{ background: "rgba(251,246,238,0.03)", border: "1px solid rgba(241,233,219,0.1)" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div style={{ background: "rgba(192,138,45,0.1)", border: "1px solid rgba(192,138,45,0.28)", borderRadius: "0.4rem", padding: "0.5rem 0.75rem" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.63rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#c08a2d" }}>
                    {p.tag}
                  </span>
                </div>
              </div>
              <h3 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "1.3rem", color: "#f4ece0" }}>
                {p.title}
              </h3>
              <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#b3a48d", lineHeight: 1.65, fontSize: "0.92rem" }}>
                {p.desc}
              </p>
              <div className="flex flex-wrap gap-2 mt-1">
                {p.tools.map((t) => (
                  <span
                    key={t}
                    style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.63rem", letterSpacing: "0.08em", background: "rgba(251,246,238,0.05)", color: "#b3a48d", padding: "0.2rem 0.55rem", borderRadius: "0.25rem", border: "1px solid rgba(241,233,219,0.12)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="rounded-[0.4rem] p-6 mt-6" style={{ background: "rgba(251,246,238,0.04)", border: "1px solid rgba(241,233,219,0.1)" }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#c08a2d" }} className="mb-2">
            Currently Developing
          </p>
          <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#b3a48d", fontSize: "0.95rem", lineHeight: 1.7 }}>
            Excel/Google Sheets analysis, SQL basics, and data visualization
            (Looker Studio / Power BI).
          </p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-16 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a8341f" }} className="mb-3">
            The Toolkit
          </p>
          <h2 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)" }} className="text-foreground">
            What I Work With
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-[0.4rem] p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex items-center justify-center w-8 h-8 rounded-[0.35rem]" style={{ background: "rgba(168,52,31,0.1)", color: "#a8341f" }}>
                  <s.icon size={16} />
                </span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#a8341f" }}>
                  {s.label}
                </span>
              </div>
              <ul className="flex flex-col gap-2">
                {s.items.map((item) => (
                  <li key={item} style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#6f6354", fontSize: "0.88rem" }} className="flex items-start gap-2">
                    <span style={{ color: "#c08a2d", fontSize: "0.5rem", marginTop: "0.4rem", flexShrink: 0 }}>&#9632;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-16 md:py-28 bg-background border-t border-border overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-12 md:gap-16 items-center">
          <div className="relative order-2 md:order-1">
            <div className="aspect-[4/5] rounded-[0.4rem] overflow-hidden" style={{ background: "#c4b49c" }}>
              <img
                src={ABOUT_IMG}
                alt="John Louie Caparoso"
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className="absolute -bottom-4 right-3 md:-bottom-5 md:-right-5 rounded-[0.4rem] px-5 py-4"
              style={{ background: "#a8341f", color: "#fbf6ee", fontFamily: "'Roboto Slab', serif", fontWeight: 700, boxShadow: "0 8px 32px rgba(168,52,31,0.35)" }}
            >
              <div style={{ fontSize: "1.5rem", letterSpacing: "-0.02em" }}>Aspiring</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(251,246,238,0.8)" }}>
                Data Analyst
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a8341f" }} className="mb-3">
              About Me
            </p>
            <h2 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 2.6rem)" }} className="text-foreground mb-6">
              Accuracy first.
              <br />Analysis next.
            </h2>
            <div style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#6f6354", lineHeight: 1.8, fontSize: "0.95rem" }} className="space-y-4 mb-10">
              <p>
                I'm John Louie Caparoso, an aspiring data analyst based in Agusan
                del Norte, Philippines. My foundation is hands-on data work — data
                entry, web research, and HR/recruitment data handling — where being
                detail-oriented and accuracy-focused matters every single day.
              </p>
              <p>
                I'm now building the analysis side of that foundation: cleaning and
                summarizing data in Excel and Google Sheets, learning basic SQL, and
                getting started with visualization tools like Looker Studio and
                Power BI. I'd rather under-promise and learn honestly than overstate
                what I can do.
              </p>
              <p>
                My background spans HR recruitment, social media management, and
                marketing coordination, with a BS in Information System from Caraga State
                University. I work well independently and in a team, and I'm
                committed to delivering careful, reliable results.
              </p>
            </div>
            <div className="border-t border-border pt-8">
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.63rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#6f6354" }} className="mb-5">
                Experience & Education
              </p>
              <div className="space-y-5">
                {timeline.map((t) => (
                  <div key={t.role} className="flex items-start gap-4 sm:gap-5">
                    <span className="min-w-[5rem] sm:min-w-[7rem]" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#c08a2d", letterSpacing: "0.06em", paddingTop: "0.1rem" }}>
                      {t.year}
                    </span>
                    <div>
                      <div style={{ fontFamily: "'Libre Franklin', sans-serif", fontWeight: 600, fontSize: "0.92rem", color: "#211c17" }}>{t.role}</div>
                      <div style={{ fontFamily: "'Libre Franklin', sans-serif", fontSize: "0.83rem", color: "#6f6354" }}>{t.org} · {t.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16 md:py-28 border-t border-border" style={{ background: "#fbf6ee" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a8341f" }} className="mb-3">
            Let's Talk
          </p>
          <h2 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)" }} className="text-foreground mb-4">
            Looking for a careful,
            <br />detail-focused hand?
          </h2>
          <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#6f6354", fontSize: "0.95rem", lineHeight: 1.75, maxWidth: "46ch" }} className="mb-12">
            I'm available for entry-level data work — data entry, web research,
            spreadsheet organization, and HR data handling — while I keep growing
            my data analysis skills. If that's a fit, I'd love to hear from you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <a
              href="mailto:johnlouiecaparoso@gmail.com"
              style={{ fontFamily: "'Roboto Slab', serif", background: "#a8341f", color: "#fbf6ee", fontWeight: 600, fontSize: "0.95rem", wordBreak: "break-word" }}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 rounded-[0.4rem] hover:bg-[#8f2c1a] transition-colors text-center"
            >
              <Mail size={16} className="shrink-0" /> johnlouiecaparoso@gmail.com
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {[
              { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/john-louie-caparoso-0a344a256/" },
              { icon: Github, label: "GitHub", href: "https://github.com/johnlouiecaparoso" },
              { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/louiecaparoso4" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} style={{ color: "#6f6354" }} className="flex items-center gap-2 hover:text-foreground transition-colors">
                <s.icon size={18} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase" }} className="hidden sm:block">
                  {s.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-7" style={{ background: "#1c1916" }}>
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(241,233,219,0.35)" }}>
          © 2026 John Louie Caparoso · Magallanes, Agusan del Norte, PH
        </span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.1em", color: "rgba(241,233,219,0.25)" }}>
          Data entry · Research · Aspiring analyst
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("hero");

  return (
    <div className="min-h-screen bg-background overflow-x-hidden" style={{ fontFamily: "'Libre Franklin', sans-serif" }}>
      <NavBar active={active} setActive={setActive} />
      <Hero />
      <Focus />
      <Learning />
      <Skills />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
