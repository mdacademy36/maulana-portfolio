import Link from "next/link";
import { ArrowUpRight, BarChart3, BrainCircuit, Database, FileSpreadsheet, Github, Linkedin, Mail, Workflow, GraduationCap, BriefcaseBusiness, Code2, ExternalLink } from "lucide-react";

const projects = [
  { title: "Retail Customer Segmentation", 
    category: "DATA ANALYTICS", 
    description: "Customer behavior analysis using RFM to identify valuable customer groups and support targeted marketing decisions.", 
    tools: ["Python", "Power BI", "RFM"], 
    color: "violet", 
    href: "https://github.com/" },
  { title: "Used Car Price Prediction", 
    category: "DATA SCIENCE", 
    description: "Exploratory analysis and a machine learning workflow to estimate used car prices from vehicle attributes.", 
    tools: ["Python", "EDA", "Machine Learning"], 
    color: "orange", 
    href: "https://github.com/" },
  { title: "Sales Performance Dashboard", 
    category: "DATA VISUALIZATION", 
    description: "An interactive dashboard concept to monitor sales performance, trends, and key business indicators.", 
    tools: ["Power BI", "DAX", "Dashboard"], 
    color: "blue", 
    href: "https://github.com/" },
  { title: "ShopNova - AI Customer Service Automation",
    category: "AI & WORKFLOW AUTOMATION",
    description: "An AI-powered e-commerce customer service automation system that handles customer inquiries, FAQ responses, support ticket creation, order tracking, and human support escalation.",
    tools: ["n8n", "Google Gemini", "PostgreSQL", "Gmail API"],
    color: "green",
    href: "#"
}
];

const skills = [
  { name: "Excel & Google Sheets", level: 90 },
  { name: "Power BI & Data Visualization", level: 85 },
  { name: "SQL & MySQL", level: 85 },
  { name: "Python for Data Analysis", level: 85 },
  { name: "Data Cleaning & EDA", level: 85 },
  { name: "n8n Workflow Automation", level: 85 }
];

const education = [
  { date: "2015", title: "Bachelor's Degree in Management Economics", place: "Universitas Syiah Kuala", detail: "Background in management, economics, and business understanding." },
  { date: "CONTINUOUS LEARNING", title: "Data Analytics & Technical Training", place: "Online courses and practical projects", detail: "Developing skills in Python, SQL, Power BI, machine learning, and workflow automation." }
];

export default function Home() {
  return <main>
    <header className="header"><nav className="container nav">
      <a className="brand" href="#home"><span className="brand-mark"><BarChart3 size={19}/></span>
      <span>My<span className="orange">Portfolio</span><small>DATA · SCIENCE · AUTOMATION</small></span></a>
      <div className="nav-links"><a href="#home">Home</a><a href="#about">About</a>
      <a href="#projects">Projects</a><a href="#education">Education</a>
      <a href="#skills">Skills</a><a href="#contact">Contact</a></div>
      <a className="nav-cta" href="#contact">LET&apos;S TALK <ArrowUpRight size={14}/></a>
    </nav></header>

    <section className="hero" id="home"><div className="container hero-grid">
      <div className="hero-copy"><div className="eyebrow"><span/> DATA · SCIENCE · AUTOMATION</div>
        <h1>Hi, I&apos;m Maulana.<br/><em>I make data useful.</em></h1>
        <p>I explore data, build visual stories, develop predictive models, and design workflows that help make work more efficient.</p>
        <div className="hero-buttons"><a className="btn-primary" href="#projects">EXPLORE PROJECTS <ArrowUpRight size={16}/></a>
        <a className="btn-secondary" href="#about">ABOUT ME <ArrowUpRight size={15}/></a></div>
        <div className="hero-tags"><span>Data Analytics</span><span>Data Science</span>
        <span>Visualization</span><span>n8n Automation</span></div>
      </div>
      <div className="hero-visual">
        <div className="photo-orbit photo-orbit-a"/><div className="photo-orbit photo-orbit-b"/>
        <div className="portrait-frame">
          <img src="/profile.jpg" alt="Your professional portrait" className="hero-portrait" />
          <div className="portrait-shade"/>
        </div>
        <div className="tech-float tech-excel"><span className="tech-float-icon">▦</span><span>Data Analyst<small>Excel-SQL</small></span></div>
        <div className="tech-float tech-sql"><span className="tech-float-icon">⌘</span><span>Data Science<small>Machine Learning</small></span></div>
        <div className="tech-float tech-powerbi"><span className="tech-float-icon">▥</span><span>Visualization<small>Power BI - Looker Studio</small></span></div>
        <div className="tech-float tech-n8n"><span className="tech-float-icon">↗</span><span>Workflow Automation<small>n8n</small></span></div>
      </div>
    </div></section>

    
  <section className="intro-section" id="about">
    <div className="container intro-grid">
      <div>
        <div className="section-label">01 / ABOUT ME</div>
        <h2>
          Data Analytics.<br />
          <em>Business Insights.</em>
        </h2>
      </div>

      <div className="intro-content">
        <p>
          I am a data analytics professional with 8 years of experience
          in sales, marketing, and business operations. My professional
          background gives me a strong understanding of business
          challenges and the ability to translate data into actionable
          insights that support strategic decision-making.

          I work with tools such as Excel, SQL, Python, Power BI, and
          Looker Studio to collect, analyze, and visualize data.
          I also explore machine learning techniques to build predictive
          models and use n8n workflow automation to streamline processes
          and improve operational efficiency.

          My goal is to bridge the gap between business and technology
          by delivering data-driven solutions that help organizations
          make better decisions and achieve measurable results.
        </p>

        <a
          className="btn-secondary"
          href="/Resume Maulana.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          View My Resume <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  </section>
  <section className="projects-section section" id="projects">
      <div className="container"><div className="section-heading"><div>
      <div className="section-label">02 / SELECTED WORK</div>
      <h2>Projects I&apos;ve <em>Worked On</em></h2>
      <p className="muted">A selection of projects across analytics, machine learning, dashboards, and workflow automation.</p>
    </div><a className="btn-secondary" href="https://github.com/" target="_blank" rel="noreferrer">EXPLORE ALL PROJECTS <ArrowUpRight size={15}/></a></div>
      <div className="project-grid">{projects.map((p,i)=><article className="project-card" key={p.title}><div className={`project-visual ${p.color}`}>
        <div className="pv-head"><span>PROJECT / 0{i+1}</span><ArrowUpRight size={16}/></div>
      <div className="pv-main">{i===0?<><div className="donut">RFM</div>
      <div className="pv-bars"><i/><i/><i/><i/><i/></div></>:i===1?<><BrainCircuit size={50}/>
      <div className="model-lines"><i/><i/><i/></div></>:i===2?<>
      <div className="pv-bars"><i/><i/><i/><i/><i/><i/></div><BarChart3 size={43}/></>:<><Workflow size={48}/>
      <div className="node-row"><i/><b/><i/><b/><i/></div></>}</div>
      <div className="pv-foot">
        {[
          "CUSTOMER ANALYTICS · RFM ANALYSIS",
          "MACHINE LEARNING · PRICE PREDICTION",
          "BUSINESS INTELLIGENCE · SALES ANALYTICS",
          "AI AUTOMATION · CUSTOMER SERVICE"
        ][i]}
      </div>
      </div>
      <div className="project-body">
        <div className="project-category">{p.category}</div><h3>{p.title}</h3><p>{p.description}</p>
        <div className="tool-tags">{p.tools.map(t=><span key={t}>{t}</span>)}</div>
<div className="project-actions">
  <Link
  className="btn-primary"
  href={
    i === 0
      ? "https://portofolio-customersegmentation-maulana.streamlit.app/"
      : i === 1
      ? "https://data-science-portfolio-zvoubp63cg23kvc6hh55iw.streamlit.app/"
      : i === 2
      ? "https://mdacademy36-taxi-surge-analytics.streamlit.app/"
      : i === 3
      ? "/projects/shopnova/demo"
      : p.href
  }
  target={i === 3 ? "_self" : "_blank"}
  rel="noopener noreferrer"
>
  LIVE DEMO <ArrowUpRight size={15} />
</Link>
{(i <= 1 || i === 3) && (
  <Link
    className="btn-secondary"
    href={
      i === 0
        ? "/Final Persentation - Maulana DS36.pdf"
        : i === 1
        ? "/Project Data Science Car Prediction.pdf"
        : "/projects/shopnova"
    }
    target={i === 3 ? "_self" : "_blank"}
    rel="noopener noreferrer"
  >
    VIEW CASE STUDY <ArrowUpRight size={15}/>
  </Link>
)}

</div>
</div></article>)}</div>
    </div></section>

    <section className="education-section section" id="education"><div className="container education-grid"><div><div className="section-label">03 / EDUCATION</div>
    <h2>Learning is a <em>continuous process.</em></h2><p className="muted">Academic foundation and technical learning that support my work in data and automation.</p><a className="text-button" href="#contact">VIEW FULL BACKGROUND <ArrowUpRight size={15}/></a></div><div className="timeline">{education.map(e=><article className="timeline-item" key={e.title}><div className="timeline-marker"><GraduationCap size={18}/></div><div><span className="timeline-date">{e.date}</span><h3>{e.title}</h3><b>{e.place}</b><p>{e.detail}</p></div></article>)}</div></div></section>

    <section className="skills-section section" id="skills"><div className="container skills-grid"><div>
      <div className="section-label">04 / PROFESSIONAL SKILLS</div><h2>Tools for turning data into <em>decisions.</em></h2>
      <p className="muted">
      Technical competencies across data analytics, business intelligence,
      machine learning, and workflow automation, supported by practical
      projects and hands-on experience.
      </p>
      <a className="text-button" href="#contact">DISCUSS A PROJECT <ArrowUpRight size={15}/></a></div>
      <div className="skills-panel">{skills.map(s=><div className="skill" key={s.name}><div><span>{s.name}</span><b>{s.level}%</b></div>
      <div className="bar"><i style={{width:`${s.level}%`}}/></div></div>)}
      <div className="skill-cloud">
        {[
          "Excel",
          "SQL",
          "Python",
          "Power BI",
          "Looker Studio",
          "Pandas",
          "NumPy",
          "Scikit-learn",
          "Streamlit",
          "n8n",
          "Git",
          "GitHub"
        ].map(s => <span key={s}>{s}</span>)}
      </div>
      </div>
      </div>
    </section>
    <section className="contact-section section" id="contact">
      <div className="container contact-grid"><div>
        <div className="section-label">05 / CONTACT</div>
        <h2>Have a project in mind?<br/><em>Let&apos;s connect.</em></h2>
        <p className="muted">I&apos;m open to remote opportunities, collaborations, and projects where data and automation can create value.</p>
        <div className="contact-links"><a href="mailto:molana.secret12@gmail.com"><Mail size={17}/> molana.secret12@gmail.com</a>
        <a href="https://www.linkedin.com/in/maulana-maulana-00b6308a/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn profile</a>
        <a href="https://github.com/mdacademy36" target="_blank" rel="noreferrer"><Github size={17}/> GitHub profile</a></div></div>
        <div className="contact-card"><div className="contact-card-icon"><Mail size={24}/></div>
        <h3>Let&apos;s build something useful.</h3><p>Have a question about a project or a role? Send me an email and I&apos;ll get back to you.</p>
        <a className="btn-primary" href="mailto:molana.secret12@gmail.com">SEND ME AN EMAIL <ArrowUpRight size={15}/></a></div></div>
      </section>
    <footer className="footer"><div className="container footer-top"><a className="brand" href="#home"><span className="brand-mark"><BarChart3 size={18}/></span>
    <span>MD<span className="orange">ACADEMY36</span><small>DATA · SCIENCE · AUTOMATION</small></span></a>
    <p>Building practical solutions with data, visualization, and automation.</p>
    <div className="footer-social"><a href="https://github.com/" aria-label="GitHub"><Github size={16}/></a>
    <a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={16}/></a><a href="mailto:molana.secret12@gmail.com" aria-label="Email"><Mail size={16}/></a></div></div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Maulana. All rights reserved.</span><div>
      <a href="#home">Back to top ↑</a></div></div></footer>
  </main>;
}