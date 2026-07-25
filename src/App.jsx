import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, ChevronRight, Command, Download, GitBranch, Mail, Menu, MessageCircle, Network, X } from 'lucide-react'

const contacts = {
  email: 'mailto:alfredodeguzman0932@gmail.com',
  github: 'https://github.com/deguzmanalfredo0932-sys',
  linkedin: 'https://www.linkedin.com/in/alfredo-de-guzman-0a9420372/',
  facebook: 'https://www.facebook.com/ItsFredo02',
}

const navItems = ['About', 'Experience', 'Projects', 'Skills', 'Contact']
const technical = ['HTML', 'CSS', 'JavaScript', 'Java', 'SQL', 'React', 'Git', 'GitHub']
const professional = ['Communication', 'Customer Service', 'Leadership', 'Teamwork', 'Adaptability', 'Problem Solving', 'Time Management', 'Attention to Detail']
const experiences = [
  ['Travel Associate', 'Travel & Customer Support', 'Assisted travelers with bookings, changes, and support while delivering calm, accurate service in a fast-moving environment.'],
  ['Hotel Reservations Specialist', 'Hospitality', 'Helped guests find the right stay through thoughtful recommendations, clear communication, and reliable reservation support.'],
  ['Customer Service Representative', 'E-commerce & Support', 'Resolved customer concerns with empathy and attention to detail while balancing quality, speed, and team collaboration.'],
  ["McDonald's Service Crew", 'Food Service', 'Built a strong foundation in teamwork, adaptability, and delivering consistent service during high-volume shifts.'],
]
const projects = [
  ['AR Science Learning Application', 'An interactive concept that makes science lessons more memorable through augmented, hands-on learning.', ['Java', 'AR', 'UX Research'], 'science'],
  ['Personal Portfolio Website', 'A responsive portfolio experience designed to communicate a professional story with clarity and personality.', ['React', 'Tailwind', 'Motion'], 'portfolio'],
  ['Coffee Shop Website', 'A polished digital home for a neighborhood coffee brand, focused on atmosphere, menus, and discovery.', ['HTML', 'CSS', 'JavaScript'], 'coffee'],
  ['Java Applications', 'A collection of focused applications that explore fundamentals, problem solving, and clean program structure.', ['Java', 'SQL', 'Git'], 'java'],
]

const reveal = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } } }
const Section = ({ id, eyebrow, title, children, className = '' }) => <motion.section id={id} className={`section ${className}`} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .18 }}><p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title}</h2>{children}</motion.section>
const IconLink = ({ href, label, children }) => <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label} className="icon-link">{children}</a>

function CommandPalette({ open, close }) {
  const go = (id) => { close(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  const commands = [
    ['Go to About', () => go('about')], ['Go to Experience', () => go('experience')], ['Go to Projects', () => go('projects')], ['Go to Skills', () => go('skills')], ['Contact Me', () => go('contact')],
    ['Download Resume', () => { close(); window.location.href = '/Alfredo-De-Guzman-Resume.pdf' }], ['Open GitHub', () => window.open(contacts.github, '_blank')], ['Open LinkedIn', () => window.open(contacts.linkedin, '_blank')], ['Open Facebook', () => window.open(contacts.facebook, '_blank')], ['Send Email', () => window.location.href = contacts.email],
  ]
  return <AnimatePresence>{open && <motion.div className="command-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={close}><motion.div className="command-panel" initial={{ opacity: 0, y: 14, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .98 }} onMouseDown={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Command palette"><div className="command-input"><Command size={17} /><span>Jump to a destination...</span><kbd>ESC</kbd></div><div className="command-list">{commands.map(([name, action]) => <button key={name} onClick={action}><span>{name}</span><ChevronRight size={16} /></button>)}</div></motion.div></motion.div>}</AnimatePresence>
}

export default function App() {
  const [menu, setMenu] = useState(false); const [palette, setPalette] = useState(false)
  useEffect(() => { const onKey = e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(v => !v) } if (e.key === 'Escape') setPalette(false) }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey) }, [])
  const scroll = (id) => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  return <><header className="site-nav"><a href="#top" onClick={e => { e.preventDefault(); scroll('top') }} className="brand">Alfredo <span>De Guzman</span></a><nav>{navItems.map(item => <button key={item} onClick={() => scroll(item.toLowerCase())}>{item}</button>)}</nav><div className="nav-actions"><button className="command-trigger" onClick={() => setPalette(true)} aria-label="Open command palette"><Command size={15} /><span>⌘ K</span></button><button className="contact-button" onClick={() => scroll('contact')}>Contact Me <ArrowUpRight size={16} /></button><button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? <X /> : <Menu />}</button></div>{menu && <div className="mobile-menu">{navItems.map(item => <button key={item} onClick={() => scroll(item.toLowerCase())}>{item}</button>)}</div>}</header>

  <main id="top">
    <section className="hero"><div className="hero-grid" /><motion.div className="hero-content" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: .14 } } }}><motion.div variants={reveal} className="availability"><span /><div><strong>Open to Work</strong><small>Available for Full-Time Opportunities</small></div></motion.div><motion.p variants={reveal} className="hero-kicker">Computer Science Graduate <span>•</span> Philippines</motion.p><motion.h1 variants={reveal}>Hi, I’m Alfredo <span>👋</span><br /><em>Building with purpose.</em></motion.h1><motion.p variants={reveal} className="hero-description">Passionate about technology, problem solving, and creating meaningful digital experiences. I’m eager to begin my career in technology while continuously learning and growing as a professional.</motion.p><motion.div variants={reveal} className="hero-actions"><button className="primary-button" onClick={() => scroll('projects')}>View Projects <ArrowUpRight size={18} /></button><a className="secondary-button" href="/Alfredo-De-Guzman-Resume.pdf" download><Download size={17} /> Download Resume</a></motion.div></motion.div><button className="scroll-indicator" onClick={() => scroll('about')} aria-label="Scroll to about"><span>Scroll to explore</span><ArrowDown size={17} /></button></section>

    <Section id="about" eyebrow="01 — A LITTLE ABOUT ME" title={<>A people-first mindset<br /><i>meets technical curiosity.</i></>} className="about-section"><div className="about-grid"><div className="profile-art" role="img" aria-label="Alfredo De Guzman profile placeholder"><div className="profile-initials">AD</div><div className="profile-note"><span>Computer Science</span><strong>Class of 2026</strong></div></div><div className="about-copy"><p>I’m a Computer Science graduate with more than three years of customer service experience across travel, hospitality, e-commerce, and customer support industries. These experiences strengthened my communication, adaptability, teamwork, and problem-solving skills while working in fast-paced environments.</p><p>As I begin my career in technology, I’m excited to combine my technical education with my professional experience to contribute to meaningful projects while continuously improving my skills.</p><div className="values"><span><Check /> Thoughtful collaboration</span><span><Check /> Always learning</span><span><Check /> Detail-oriented delivery</span></div></div></div></Section>

    <Section id="experience" eyebrow="02 — EXPERIENCE" title={<>Learning from every<br /><i>customer interaction.</i></>}><div className="timeline">{experiences.map(([role, field, text], i) => <motion.article className="timeline-card" key={role} initial={{ opacity: 0, x: i % 2 ? 25 : -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .4 }} transition={{ duration: .5 }}><span className="timeline-dot" /><p>{field}</p><h3>{role}</h3><div>{text}</div></motion.article>)}</div></Section>

    <Section id="projects" eyebrow="03 — SELECTED WORK" title={<>Projects built to<br /><i>keep learning moving.</i></>}><div className="project-grid">{projects.map(([title, description, stack, art]) => <motion.article className="project-card" key={title} whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 250, damping: 20 }}><div className={`project-art ${art}`}><div className="art-ui"><span /><span /><span /></div><div className="project-symbol">{art === 'science' ? 'AR' : art === 'coffee' ? '☕' : art === 'java' ? 'J' : 'AD'}</div></div><div className="project-info"><h3>{title}</h3><p>{description}</p><div className="stack">{stack.map(x => <span key={x}>{x}</span>)}</div><div className="project-links"><a href={contacts.github} target="_blank" rel="noreferrer"><GitBranch size={16} /> GitHub</a><button onClick={() => alert('A live demo will be added soon.')}>Live Demo <ArrowUpRight size={16} /></button></div></div></motion.article>)}</div></Section>

    <Section id="skills" eyebrow="04 — CAPABILITIES" title={<>A balanced toolkit<br /><i>for the work ahead.</i></>}><div className="skills-layout"><SkillGroup title="Technical Skills" skills={technical} /><SkillGroup title="Professional Skills" skills={professional} /></div></Section>

    <section id="contact" className="contact-section"><motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}><p className="eyebrow">05 — LET’S CONNECT</p><h2>Let’s make something<br /><i>meaningful together.</i></h2><p>I’m always open to discussing new opportunities, collaborations, or simply connecting with fellow professionals. Feel free to reach out through any of the platforms below.</p><a className="resume-button" href="/Alfredo-De-Guzman-Resume.pdf" download><Download size={17} /> Download Resume</a></motion.div><div className="contact-list"><ContactItem icon={<Mail />} title="Email" value="alfredodeguzman0932@gmail.com" href={contacts.email} /><ContactItem icon={<GitBranch />} title="GitHub" value="deguzmanalfredo0932-sys" href={contacts.github} /><ContactItem icon={<Network />} title="LinkedIn" value="Alfredo De Guzman" href={contacts.linkedin} /><ContactItem icon={<MessageCircle />} title="Facebook" value="ItsFredo02" href={contacts.facebook} /></div></section>
  </main>
  <aside className="social-dock" aria-label="Social links"><IconLink href={contacts.github} label="GitHub"><GitBranch /></IconLink><IconLink href={contacts.linkedin} label="LinkedIn"><Network /></IconLink><IconLink href={contacts.facebook} label="Facebook"><MessageCircle /></IconLink><IconLink href={contacts.email} label="Email"><Mail /></IconLink></aside>
  <footer><span>© 2026 Alfredo De Guzman</span><div><IconLink href={contacts.github} label="GitHub"><GitBranch /></IconLink><IconLink href={contacts.linkedin} label="LinkedIn"><Network /></IconLink><IconLink href={contacts.facebook} label="Facebook"><MessageCircle /></IconLink><IconLink href={contacts.email} label="Email"><Mail /></IconLink></div></footer><CommandPalette open={palette} close={() => setPalette(false)} /></>
}

function SkillGroup({ title, skills }) { return <div className="skill-group"><h3>{title}</h3><div>{skills.map((skill, i) => <motion.span key={skill} initial={{ opacity: 0, scale: .88 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * .045 }}>{skill}</motion.span>)}</div></div> }
function ContactItem({ icon, title, value, href }) { return <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="contact-item"><span>{icon}</span><div><small>{title}</small><strong>{value}</strong></div><ArrowUpRight size={17} /></a> }
