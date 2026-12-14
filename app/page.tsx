'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Database, Cloud, Code2, Layers3, Terminal, BarChart3, GraduationCap, ExternalLink, Send, MapPin, Sparkles } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, Sphere, MeshDistortMaterial, Stars, TorusKnot } from '@react-three/drei';

const nav = ['About', 'Skills', 'Projects', 'Journey', 'Contact'];
const skills = [
  { title: 'Programming', icon: Code2, items: ['Python', 'SQL'] },
  { title: 'Database Management', icon: Database, items: ['Microsoft SQL Server', 'PostgreSQL', 'SQL queries & database management'] },
  { title: 'Data Engineering', icon: Layers3, items: ['ETL pipelines', 'Data cleaning', 'Data transformation', 'Data processing', 'Data lakes · learning'] },
  { title: 'Data Analytics', icon: BarChart3, items: ['Power BI', 'Microsoft Excel', 'Pandas', 'NumPy'] },
  { title: 'Cloud & Platforms', icon: Cloud, items: ['AWS · learning', 'Microsoft Azure · learning', 'Snowflake · learning'] },
  { title: 'Developer Tools', icon: Terminal, items: ['Git & GitHub', 'VS Code', 'Jupyter Notebook', 'SQL Server Management Studio'] },
];
const projects = [
  { number: '01', title: 'E-commerce ETL Pipeline & Dashboard', type: 'DATA ENGINEERING', description: 'An end-to-end workflow to clean, transform and load retail data into SQL Server, then explore business performance through a Power BI dashboard.', stack: ['Python', 'Pandas', 'SQL Server', 'Power BI'], href: 'https://github.com/murads2468/Ecommerce-ETL-Pipeline', visual: 'pipeline' },
  { number: '02', title: 'University Learning Management System', type: 'FULL-STACK DEVELOPMENT', description: 'A university learning portal concept with dedicated Student, Teacher and Admin experiences, supported by a Node.js API and MySQL database.', stack: ['React', 'Node.js', 'Express.js', 'MySQL'], href: 'https://github.com/murads2468', visual: 'portal' },
  { number: '03', title: 'Personal Portfolio Website', type: 'WEB DEVELOPMENT', description: 'A personal space to present my technical journey, selected projects, skills and long-term direction in cloud data engineering.', stack: ['Next.js', 'TypeScript', 'Three.js', 'Framer Motion'], href: 'https://github.com/murads2468', visual: 'portfolio' },
];

function Scene() {
  return <Canvas camera={{ position: [0, 0, 5], fov: 48 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
    <ambientLight intensity={1.2} /><pointLight position={[4, 3, 4]} intensity={30} color="#4f9cff" /><pointLight position={[-4, -2, 2]} intensity={18} color="#7257ff" />
    <Stars radius={55} depth={35} count={1100} factor={3} saturation={0} fade speed={0.35} />
    <Float speed={1.3} rotationIntensity={0.35} floatIntensity={0.8}><Sphere args={[1.18, 64, 64]}><MeshDistortMaterial color="#1767d4" roughness={0.22} metalness={0.55} distort={0.34} speed={1.7} emissive="#082b67" emissiveIntensity={0.55} /></Sphere></Float>
    <Float speed={1.7} rotationIntensity={0.5} floatIntensity={1.1}><TorusKnot args={[1.62, 0.018, 180, 12, 2, 5]}><meshStandardMaterial color="#66b8ff" emissive="#1676e8" emissiveIntensity={2.2} metalness={0.85} roughness={0.2} /></TorusKnot></Float>
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
  </Canvas>;
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const submit = (e: React.FormEvent) => { e.preventDefault(); const subject = encodeURIComponent(`Portfolio contact from ${form.name}`); const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`); window.location.href = `mailto:murads2468@gmail.com?subject=${subject}&body=${body}`; setSent(true); };

  return <main>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="header"><a className="brand" href="#home"><span className="brand-mark">AM</span><span>ALI MURAD<small>PORTFOLIO / 2026</small></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}<a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a></nav>
    </header>

    <section className="hero" id="home"><div className="hero-copy"><motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="availability"><span/> OPEN TO INTERNSHIP OPPORTUNITIES</motion.div>
      <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .15 }}>COMPUTER SCIENCE STUDENT <i/> CLOUD DATA ENGINEERING</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2, duration: .8 }}>Hi, I’m Ali<br/><span>Murad.</span></motion.h1>
      <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }}>Building the future with <em>data,</em><br/> cloud & technology.</motion.h2>
      <p className="hero-description">I’m a Computer Science student exploring the world of data engineering — turning raw data into useful insights and building the foundations for scalable cloud solutions.</p>
      <div className="hero-actions"><a className="button button-primary" href="#projects">Explore projects <ArrowUpRight size={17}/></a><a className="button button-ghost" href="mailto:murads2468@gmail.com">Get in touch <Mail size={16}/></a></div>
      <div className="social-row"><a href="https://github.com/murads2468" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/in/alimuradghumro" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><span className="social-location"><MapPin size={15}/> Karachi, Pakistan</span></div>
    </div><div className="hero-visual"><div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/><div className="scene-wrap"><Scene/></div><div className="visual-label label-top"><span className="pulse-dot"/> DATA IN MOTION</div><div className="visual-label label-bottom"><Database size={15}/> ENGINEERING TOMORROW</div><div className="floating-chip chip-one"><Cloud size={17}/><span>CLOUD<br/><b>INFRASTRUCTURE</b></span></div><div className="floating-chip chip-two"><Database size={17}/><span>DATA<br/><b>PIPELINES</b></span></div></div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
    </section>

    <section className="about section" id="about"><div className="about-grid"><div><SectionHeading eyebrow="01 / ABOUT ME" title="Curious by nature.\nDriven by data."/><div className="about-copy"><p>I’m a <strong>Computer Science student</strong> at Federal Urdu University of Arts and Technology, Karachi. I’m passionate about data engineering, cloud computing and analytics — especially the process of transforming raw information into something meaningful.</p><p>My learning journey is focused on strengthening my foundations in <strong>Python and SQL</strong>, building practical data pipelines, and exploring cloud platforms including AWS and Microsoft Azure.</p><p>I believe in learning by building. Each project is an opportunity to understand the technology more deeply and solve a real problem.</p></div><a className="text-link" href="#journey">Explore my journey <ArrowUpRight size={16}/></a></div>
      <div className="about-panel"><div className="panel-grid"/><div className="about-orb"><div className="orb-core"><Database size={43}/></div><div className="orb-ring ring-one"/><div className="orb-ring ring-two"/></div><div className="about-stat stat-left"><span>01</span><b>DATA</b><small>Understand it</small></div><div className="about-stat stat-right"><span>02</span><b>ENGINEER</b><small>Transform it</small></div><div className="about-panel-caption">FROM RAW DATA TO REAL VALUE <Sparkles size={14}/></div></div></div>
      <div className="quick-facts"><div><span>EDUCATION</span><b>BS Computer Science</b></div><div><span>UNIVERSITY</span><b>Federal Urdu University</b></div><div><span>CURRENT STATUS</span><b>7th Semester</b></div><div><span>EXPECTED GRADUATION</span><b>2027</b></div></div>
    </section>

    <section className="skills section" id="skills"><SectionHeading eyebrow="02 / TECHNICAL TOOLKIT" title="Tools I use to build\nand keep learning." text="A growing toolkit across programming, databases, analytics and cloud technologies."/><div className="skills-grid">{skills.map((group, i) => { const Icon = group.icon; return <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }}><div className="skill-card-top"><span className="skill-icon"><Icon size={20}/></span><span className="skill-index">0{i + 1}</span></div><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}><span className="tiny-dot"/>{item}</li>)}</ul></motion.article>})}</div><p className="skills-note">* Cloud platforms and selected tools are currently part of my learning journey.</p></section>

    <section className="projects section" id="projects"><SectionHeading eyebrow="03 / SELECTED WORK" title="Learning through\nreal-world projects." text="A selection of projects where I turn concepts into working applications and data workflows."/><div className="project-list">{projects.map((project, i) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }}><div className={`project-visual ${project.visual}`}><span className="project-visual-number">{project.number} / PROJECT</span>{project.visual === 'pipeline' ? <div className="pipeline-art"><div><FileIcon/><b>SOURCE</b><small>CSV DATA</small></div><span className="flow-line"/><div><Code2/><b>TRANSFORM</b><small>PYTHON</small></div><span className="flow-line"/><div><Database/><b>LOAD</b><small>SQL SERVER</small></div></div> : project.visual === 'portal' ? <div className="portal-art"><div className="portal-sidebar"/><div className="portal-content"><i/><i/><i/><i/></div><div className="portal-bubble"><GraduationCap size={30}/></div></div> : <div className="portfolio-art"><div className="portfolio-window"><span/><span/><span/><div className="portfolio-line"/><div className="portfolio-block"/></div><Sparkles className="portfolio-spark"/></div>}</div><div className="project-info"><div className="project-type">{project.type}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><a className="project-link" href={project.href} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={17}/></a></div></motion.article>)}</div></section>

    <section className="journey section" id="journey"><SectionHeading eyebrow="04 / EDUCATION & JOURNEY" title="Building knowledge,\none step at a time."/><div className="journey-grid"><div className="timeline"><div className="timeline-item"><span className="timeline-dot active"/><div className="timeline-date">2023 — 2027 · EXPECTED</div><h3>BS Computer Science</h3><p>Federal Urdu University of Arts and Technology · Karachi</p><span className="timeline-tag">7TH SEMESTER</span></div><div className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">LEARNING FOCUS</div><h3>Python, SQL & Data Analytics</h3><p>Strengthening programming, database and analytical foundations through practice and projects.</p></div><div className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">PROJECT EXPERIENCE</div><h3>Building Data Workflows</h3><p>Practicing data cleaning, transformation, ETL pipelines and dashboard development.</p></div><div className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">CURRENT LEARNING</div><h3>AWS & Microsoft Azure</h3><p>Exploring cloud fundamentals and modern data platforms.</p></div><div className="timeline-item"><span className="timeline-dot future"/><div className="timeline-date">THE GOAL</div><h3>Cloud Data Engineer</h3><p>Grow into an engineer who designs reliable, scalable data solutions.</p></div></div><aside className="education-card"><div className="education-icon"><GraduationCap size={28}/></div><span className="eyebrow">EDUCATION</span><h3>Federal Urdu University of Arts and Technology</h3><p>Bachelor of Science in Computer Science</p><div className="education-divider"/><div className="education-detail"><span>LOCATION</span><b>Karachi, Pakistan</b></div><div className="education-detail"><span>EXPECTED COMPLETION</span><b>2027</b></div><div className="education-divider"/><span className="eyebrow">CERTIFICATION</span><h4>Artificial Intelligence</h4><p>Machine Learning & Deep Learning</p><small>NAVTTC · May 2026</small></aside></div></section>

    <section className="contact section" id="contact"><div className="contact-glow"/><div className="contact-grid"><div className="contact-copy"><SectionHeading eyebrow="05 / GET IN TOUCH" title="Let's build something\nmeaningful with data." text="Interested in opportunities, collaboration or a conversation about technology? Feel free to reach out."/><a className="contact-email" href="mailto:murads2468@gmail.com">murads2468@gmail.com <ArrowUpRight size={18}/></a><div className="contact-socials"><a href="https://github.com/murads2468" target="_blank" rel="noreferrer"><Github/> GitHub <ExternalLink size={13}/></a><a href="https://www.linkedin.com/in/alimuradghumro" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ExternalLink size={13}/></a></div></div><form className="contact-form" onSubmit={submit}><div className="form-heading"><span>START A CONVERSATION</span><Send size={18}/></div><label>Your name<input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Name"/></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@example.com"/></label><label>Your message<textarea required rows={4} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Tell me what’s on your mind..."/></label><button className="button button-primary form-submit" type="submit">Send message <ArrowUpRight size={17}/></button>{sent && <p className="form-note">Your email app should open with your message ready to send.</p>}</form></div></section>

    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">AM</span><span>ALI MURAD<small>BUILDING WITH PURPOSE.</small></span></a><span>© 2026 ALI MURAD · DESIGNED WITH CURIOSITY.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </main>;
}

function FileIcon() { return <Layers3 size={22}/>; }
