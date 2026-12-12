import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, Layers3, Terminal, Sparkles, ExternalLink, Phone,
  GraduationCap, BriefcaseBusiness, Cpu, Globe, Download, Send, CheckCircle2
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    no: "01", name: "E-commerce Website", category: "FULL STACK APPLICATION",
    summary: "A web-based shopping experience with a focus on user accounts, product browsing, cart workflows and order management.",
    details: "Built with a Python backend and relational database concepts. Add the exact modules and features you implemented before publishing.",
    stack: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"],
    repo: "https://github.com/DevenderMogurla/ADD-ECOMMERCE-REPO",
    accent: "purple", visual: "shop"
  },
  {
    no: "02", name: "Malicious URL Detection", category: "PYTHON · MACHINE LEARNING",
    summary: "A Python project that examines URL characteristics to help classify potentially malicious links.",
    details: "Demonstrates Python development and an applied machine-learning use case for identifying suspicious URLs.",
    stack: ["Python", "Machine Learning", "Flask"],
    repo: "https://github.com/DevenderMogurla/Malicious-Url-Detection",
    accent: "blue", visual: "security"
  },
  {
    no: "03", name: "Gym Management System", category: "DATABASE-DRIVEN APPLICATION",
    summary: "An application concept for organizing gym information and supporting day-to-day management workflows.",
    details: "A database-oriented project demonstrating application logic and structured record management.",
    stack: ["Python", "MySQL", "Database"],
    repo: "https://github.com/DevenderMogurla/Gym-Management-system",
    accent: "green", visual: "dashboard"
  }
];

const skillGroups = [
  { name: "Programming", icon: Code2, skills: ["Python", "JavaScript", "SQL", "OOP", "Data Structures"] },
  { name: "Frontend", icon: Layers3, skills: ["React", "HTML5", "CSS3", "Responsive UI"] },
  { name: "Backend & APIs", icon: Terminal, skills: ["Flask", "REST APIs", "API Integration"] },
  { name: "Databases & Tools", icon: Database, skills: ["MySQL", "PostgreSQL", "Git", "GitHub"] }
];

const education = [
  { year: "2018 — 2019", level: "SCHOOL", name: "Vagdevi Vidyalayam", score: "93%", note: "School education" },
  { year: "2019 — 2021", level: "INTERMEDIATE", name: "Vidwan Junior College", score: "65%", note: "Higher secondary education" },
  { year: "2021 — 2025", level: "B.TECH", name: "Brillant Institute of Technology", score: "61%", note: "Engineering" }
];

const nav = ["Introduction", "Projects", "Skills", "Experience", "Education", "Contact"];

function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("introduction");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const update = () => {
      const ids = ["introduction", "projects", "skills", "experience", "education", "contact"];
      const found = [...ids].reverse().find(id => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= 170;
      });
      if (found) setActive(found);
    };
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);

  const close = () => setMenu(false);
  const email = "devender8008277974@gmail.com";
  const phone = "6301135101";

  return (
    <div className="app">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="ambient ambient-a" /><div className="ambient ambient-b" /><div className="grid-bg" />
      <header className="topbar">
        <a className="logo" href="#introduction" onClick={close}><span className="logo-icon">D<span>.</span></span><span>DEVENDER<span className="logo-sub"> / PYTHON FULL STACK</span></span></a>
        <button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X /> : <Menu />}</button>
        <nav className={menu ? "nav nav-show" : "nav"}>
          {nav.map(item => {
            const id = item.toLowerCase();
            return <a key={id} href={`#${id}`} onClick={close} className={active === id ? "nav-item selected" : "nav-item"}>{item}</a>;
          })}
          <a className="nav-contact" href={`mailto:${email}`}>Hire me <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="introduction">
          <div className="hero-left">
            <motion.div className="availability" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>
              <span className="live-dot" /> PYTHON FULL STACK DEVELOPER <span className="availability-line" /> PORTFOLIO 2026
            </motion.div>
            <motion.p className="hero-overline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }}>HELLO WORLD, I'M</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .25 }}>Devender<span className="accent">.</span></motion.h1>
            <motion.div className="hero-role" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4 }}>
              <span className="role-bracket">{"<"}</span> Python Full Stack <span className="role-highlight">Developer</span> <span className="role-bracket">{"/>"}</span>
            </motion.div>
            <motion.p className="hero-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>
              I create functional, user-focused web applications with Python, Flask, React and databases. I enjoy turning ideas into clean code and useful digital experiences.
            </motion.p>
            <motion.div className="hero-buttons" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7 }}>
              <a className="btn btn-main" href="#projects">Explore projects <ArrowRight size={16} /></a>
              <a className="btn btn-outline" href={`mailto:${email}`}>Contact me <Mail size={15} /></a>
            </motion.div>
            <motion.div className="hero-social" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}>
              <a href="https://github.com/DevenderMogurla" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com/in/devender-mogurla-901163416/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href={`mailto:${email}`} aria-label="Email"><Mail /></a>
              <span className="social-caption">BASED IN INDIA · OPEN TO OPPORTUNITIES</span>
            </motion.div>
          </div>

          <motion.div className="hero-right" initial={{ opacity: 0, scale: .88, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .3 }}>
            <div className="tech-orbit orbit-a" /><div className="tech-orbit orbit-b" /><div className="tech-orbit orbit-c" />
            <div className="orbit-node node-python">Py</div><div className="orbit-node node-react">⚛</div><div className="orbit-node node-db"><Database size={18}/></div><div className="orbit-node node-api">API</div>
            <div className="terminal-card">
              <div className="terminal-head"><div className="traffic"><i/><i/><i/></div><span>devender@portfolio: ~/developer</span><span className="terminal-lock">● ONLINE</span></div>
              <div className="terminal-body">
                <p><span className="term-muted">01</span> <span className="term-purple">class</span> <span className="term-cyan">FullStackDeveloper</span>:</p>
                <p><span className="term-muted">02</span> &nbsp;&nbsp;<span className="term-purple">def</span> <span className="term-yellow">__init__</span>(self):</p>
                <p><span className="term-muted">03</span> &nbsp;&nbsp;&nbsp;&nbsp;self.name = <span className="term-green">"Devender"</span></p>
                <p><span className="term-muted">04</span> &nbsp;&nbsp;&nbsp;&nbsp;self.focus = [</p>
                <p><span className="term-muted">05</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="term-green">"Python"</span>, <span className="term-green">"Flask"</span>,</p>
                <p><span className="term-muted">06</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="term-green">"React"</span>, <span className="term-green">"MySQL"</span></p>
                <p><span className="term-muted">07</span> &nbsp;&nbsp;&nbsp;&nbsp;]</p>
                <p><span className="term-muted">08</span> &nbsp;&nbsp;<span className="term-purple">def</span> <span className="term-yellow">build</span>(self):</p>
                <p><span className="term-muted">09</span> &nbsp;&nbsp;&nbsp;&nbsp;<span className="term-purple">return</span> <span className="term-green">"Ideas into impact"</span><span className="cursor">▍</span></p>
              </div>
              <div className="terminal-foot"><span className="live-dot"/> SYSTEM READY <span>UTF-8</span><span>PYTHON 3</span></div>
            </div>
            <div className="hero-float float-top"><Cpu size={16}/> <span>BUILD · LEARN · IMPROVE</span></div>
            <div className="hero-float float-bottom"><Sparkles size={16}/> <span>CREATIVE PROBLEM SOLVER</span></div>
            <div className="hero-coordinate">17.3850° N<br/>78.4867° E</div>
          </motion.div>
          <a className="scroll-down" href="#projects"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
          <span className="hero-count">01 — 06</span>
        </section>

        <section className="section page-width" id="projects">
          <SectionTitle index="01" eyebrow="WHAT I'VE BEEN BUILDING" title="Featured projects" subtitle="A selection of development work. Replace the repository URLs with your final project links before publishing." />
          <div className="project-grid">
            {projects.map((p, i) => <motion.article className={`project-card ${p.accent}`} key={p.no} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .12, duration: .6 }}>
              <div className="project-card-top"><span className="project-id">PROJECT / {p.no}</span><span className="project-symbol">{p.visual === "shop" ? "◈" : p.visual === "security" ? "⌁" : "▥"}</span></div>
              <div className={`project-art ${p.visual}`}>
                {p.visual === "shop" && <div className="shop-mock"><div className="mock-nav">STORE<span>⌕　☰</span></div><div className="mock-products"><i/><i/><i/></div><div className="mock-caption">DISCOVER MORE <b>↗</b></div></div>}
                {p.visual === "security" && <div className="security-mock"><div className="shield">⌑</div><span>URL ANALYSIS</span><strong>THREAT CHECK</strong><div className="scan-line"/></div>}
                {p.visual === "dashboard" && <div className="dash-mock"><div className="dash-title">MEMBER OVERVIEW</div><div className="dash-stats"><i/><i/><i/></div><div className="dash-chart"><b/><b/><b/><b/><b/><b/><b/></div></div>}
              </div>
              <p className="project-category">{p.category}</p><h3>{p.name}</h3><p className="project-summary">{p.summary}</p><p className="project-detail">{p.details}</p>
              <div className="project-tech">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
              <a className="project-open" href={p.repo} target="_blank" rel="noreferrer">ADD / OPEN PROJECT LINK <ArrowUpRight size={16}/></a>
            </motion.article>)}
          </div>
          <p className="project-note"><span>NOTE</span> Update the E-commerce repository URL in <code>src/main.jsx</code>. Make sure each project description reflects features you personally implemented.</p>
        </section>

        <section className="section skills-section" id="skills">
          <div className="page-width">
            <SectionTitle index="02" eyebrow="MY DEVELOPMENT TOOLKIT" title="Skills & technologies" subtitle="Core technologies and tools I work with across frontend, backend and database development." />
            <div className="skills-layout">
              <div className="skills-lead"><span className="code-symbol">{"{ }"}</span><h3>Good software starts with strong fundamentals.</h3><p>I focus on understanding the problem, choosing the right tools and building solutions that are easy to use and maintain.</p><div className="skill-callout"><CheckCircle2 size={17}/> Focused on continuous learning</div></div>
              <div className="skill-groups">
                {skillGroups.map((g, i) => { const Icon = g.icon; return <motion.div className="skill-group" key={g.name} initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}><div className="skill-group-head"><span className="skill-icon"><Icon size={19}/></span><h3>{g.name}</h3><span className="skill-group-num">0{i+1}</span></div><div className="skill-pills">{g.skills.map(s => <span key={s}>{s}</span>)}</div></motion.div>; })}
              </div>
            </div>
          </div>
        </section>

        <section className="section page-width" id="experience">
          <SectionTitle index="03" eyebrow="LEARNING THROUGH PRACTICE" title="Internship experience" subtitle="Hands-on learning and development experience." />
          <motion.div className="experience-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="experience-side"><div className="experience-icon"><BriefcaseBusiness size={25}/></div><span className="experience-label">INTERNSHIP</span><span className="experience-mark">CODEGNAN</span></div>
            <div className="experience-content"><div className="experience-top"><div><p className="experience-kicker">PYTHON DEVELOPMENT</p><h3>Python Full Stack Development Intern</h3><h4>Codegnan</h4></div><span className="experience-status"><i/> INTERNSHIP</span></div>
              <p className="experience-copy">Developed and strengthened practical skills in Python full stack development through internship learning, exercises and project-based work.</p>
              <div className="experience-points"><span><CheckCircle2/> Python programming fundamentals</span><span><CheckCircle2/> Full stack application concepts</span><span><CheckCircle2/> Flask and database learning</span><span><CheckCircle2/> Frontend and backend integration</span></div>
              <p className="experience-disclaimer">Edit these responsibility points to match the exact work and technologies covered during your Codegnan internship.</p>
            </div>
          </motion.div>
        </section>

        <section className="section education-section" id="education">
          <div className="page-width">
            <SectionTitle index="04" eyebrow="MY ACADEMIC JOURNEY" title="Education" subtitle="Academic background and qualifications." />
            <div className="education-timeline">
              {education.map((e, i) => <motion.article className="education-item" key={e.name} initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}>
                <div className="edu-marker"><GraduationCap size={17}/></div><div className="edu-year">{e.year}</div><div className="edu-info"><span>{e.level}</span><h3>{e.name}</h3><p>{e.note}</p></div><div className="edu-score"><strong>{e.score}</strong><span>RESULT</span></div>
              </motion.article>)}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-width contact-wrap">
            <SectionTitle index="05" eyebrow="LET'S CONNECT" title="Have an opportunity?" subtitle="I'm interested in Python full stack development roles, internships and opportunities to contribute to a team." />
            <div className="contact-panel">
              <div className="contact-message"><span className="contact-overline">GET IN TOUCH</span><h3>Let's create<br/><em>something meaningful.</em></h3><p>Have a role, project or question in mind? Reach out using the details below.</p><a className="btn btn-main" href={`mailto:${email}?subject=Opportunity%20for%20Devender`}>Email me <ArrowUpRight size={16}/></a></div>
              <div className="contact-details">
                <a className="contact-detail" href={`mailto:${email}`}><span className="contact-icon"><Mail/></span><span><small>EMAIL</small><strong>{email}</strong></span><ArrowUpRight className="contact-arrow"/></a>
                <a className="contact-detail" href={`tel:+91${phone}`}><span className="contact-icon"><Phone/></span><span><small>PHONE</small><strong>+91 {phone}</strong></span><ArrowUpRight className="contact-arrow"/></a>
                <a className="contact-detail" href="https://github.com/DevenderMogurla" target="_blank" rel="noreferrer"><span className="contact-icon"><Github/></span><span><small>GITHUB</small><strong>github.com/DevenderMogurla</strong></span><ArrowUpRight className="contact-arrow"/></a>
                <a className="contact-detail" href="https://www.linkedin.com/in/devender-mogurla-901163416/" target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin/></span><span><small>LINKEDIN</small><strong>https://www.linkedin.com/in/devender-mogurla-901163416/</strong></span><ArrowUpRight className="contact-arrow"/></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer page-width"><a className="logo" href="#introduction"><span className="logo-icon">D<span>.</span></span><span>DEVENDER</span></a><span>DESIGNED & BUILT WITH CODE <b>✦</b></span><span>© {new Date().getFullYear()} DEVENDER</span><a href="#introduction" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

function SectionTitle({ index, eyebrow, title, subtitle }) {
  return <div className="section-title"><div className="section-eyebrow"><span>{index}</span><i/>{eyebrow}</div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>;
}

createRoot(document.getElementById("root")).render(<App />);