"use client";
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  Workflow,
  Database,
  Mail,
  ShoppingCart,
  MessageSquare,
  Ticket,
  Package,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Github,
  Play
} from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "AI Customer Service",
    description:
      "Handles customer inquiries using Google Gemini AI and provides contextual responses."
  },
  {
    icon: Database,
    title: "FAQ Knowledge Base",
    description:
      "Retrieves relevant information from a structured FAQ knowledge base."
  },
  {
    icon: Ticket,
    title: "Support Ticket Automation",
    description:
      "Automatically creates support tickets, assigns priority, stores records, and sends email notifications."
  },
  {
    icon: Package,
    title: "Order Tracking",
    description:
      "Retrieves order details, payment status, shipping information, and estimated delivery."
  },
  {
    icon: Bot,
    title: "Human Support Escalation",
    description:
      "Collects customer details and creates a support ticket when human assistance is required."
  }
];

const workflow = [
  {
    number: "01",
    title: "Customer Interaction",
    description: "Customer submits a question through the AI chatbot."
  },
  {
    number: "02",
    title: "AI Processing",
    description: "Google Gemini processes the inquiry and determines the appropriate action."
  },
  {
    number: "03",
    title: "Workflow Execution",
    description: "n8n routes the request to the relevant automation workflow."
  },
  {
    number: "04",
    title: "Data Processing",
    description: "The system retrieves information or creates and stores support tickets."
  },
  {
    number: "05",
    title: "Automated Response",
    description: "The customer receives an appropriate response or support confirmation."
  }
];

const technologies = [
  "n8n",
  "Google Gemini AI",
  "PostgreSQL",
  "Gmail API",
  "Workflow Automation"
];

export default function ShopNovaPage() {
  return (
    <main className="shopnova-page">
      <nav className="topbar">
        <a href="/" className="brand">
          MD<span>ACADEMY36</span>
        </a>
        <a href="/#projects" className="back-link">
          <ArrowLeft size={16} /> Back to Portfolio
        </a>
      </nav>

      <section className="hero">
        <div className="container">
          <div className="eyebrow">
            <span /> AI & WORKFLOW AUTOMATION
          </div>

          <h1>
            ShopNova
            <br />
            <em>AI-Powered Customer Service Automation</em>
          </h1>

          <p className="hero-description">
            An intelligent customer service automation system designed
            to streamline e-commerce support operations using AI and
            workflow automation.
          </p>

          <div className="hero-actions">
            <a href="#architecture" className="primary-btn">
              EXPLORE ARCHITECTURE <ArrowUpRight size={16} />
            </a>
            <a href="#demo" className="secondary-btn">
              <Play size={15} /> WATCH DEMO
            </a>
          </div>

          <div className="hero-meta">
            <span>PROJECT / 04</span>
            <span>AI AUTOMATION</span>
            <span>2026</span>
          </div>
        </div>
      </section>

      <section className="overview section">
        <div className="container overview-grid">
          <div>
            <div className="section-label">01 / PROJECT OVERVIEW</div>
            <h2>
              Automating customer support.
              <br />
              <em>Improving efficiency.</em>
            </h2>
          </div>

          <div className="overview-content">
            <p>
              ShopNova is an AI-powered e-commerce customer service
              automation project built with n8n and Google Gemini AI.
            </p>
            <p>
              The system integrates multiple workflows to handle
              customer inquiries, retrieve FAQ information, create
              support tickets, track orders, and escalate complex
              issues to human support.
            </p>
            <p>
              The objective is to reduce repetitive manual tasks,
              improve response consistency, and streamline customer
              support operations.
            </p>
          </div>
        </div>
      </section>

      <section className="features section">
        <div className="container">
          <div className="section-label">02 / KEY FEATURES</div>
          <h2>
            Core automation <em>capabilities.</em>
          </h2>

          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article className="feature-card" key={feature.title}>
                  <div className="feature-icon">
                    <Icon size={23} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="architecture section" id="architecture">
        <div className="container">
          <div className="section-label">03 / SYSTEM ARCHITECTURE</div>
          <h2>
            How the system <em>works.</em>
          </h2>

          <div className="architecture-flow">
            <div className="architecture-node">
              <ShoppingCart size={25} />
              <strong>Customer</strong>
              <small>Inquiry</small>
            </div>
            <div className="flow-arrow">→</div>
            <div className="architecture-node highlight">
              <Bot size={25} />
              <strong>AI Agent</strong>
              <small>Google Gemini</small>
            </div>
            <div className="flow-arrow">→</div>
            <div className="architecture-node">
              <Workflow size={25} />
              <strong>n8n</strong>
              <small>Workflow Router</small>
            </div>
          </div>

          <div className="workflow-grid">
            {workflow.map((item) => (
              <article className="workflow-card" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="architecture-note">
            <Database size={20} />
            <div>
              <strong>Data & Integrations</strong>
              <p>
                PostgreSQL Data Tables for order and ticket records,
                with Gmail integration for support notifications.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="demo-section section" id="demo">
        <div className="container">
          <div className="section-label">04 / PROJECT DEMONSTRATION</div>
          <h2>
            See ShopNova <em>in action.</em>
          </h2>
          <div className="demo-video">
            <iframe
              src="https://www.youtube.com/embed/UElzOH4Mih8"
              title="ShopNova Workflow Demonstration"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <p className="demo-caption">
            Explore how ShopNova combines AI and workflow automation
            to streamline e-commerce customer service operations.
          </p>
        </div>
      </section>
      <section className="technology section">
        <div className="container technology-grid">
          <div>
            <div className="section-label">05 / TECHNOLOGY STACK</div>
            <h2>
              Built with <em>modern tools.</em>
            </h2>
          </div>
          <div className="technology-tags">
            {technologies.map((tech) => (
              <span key={tech}>
                <CheckCircle2 size={15} />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="closing section">
        <div className="container">
          <Zap size={28} />
          <h2>
            Turning repetitive processes
            <br />
            into <em>intelligent workflows.</em>
          </h2>
          <p>
            ShopNova demonstrates how AI and workflow automation
            can be combined to build practical business solutions.
          </p>
          <a href="/#projects" className="primary-btn">
            BACK TO ALL PROJECTS <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <footer className="shopnova-footer">
        © 2026 MDACADEMY36 · DATA · SCIENCE · AUTOMATION
      </footer>
      <style jsx>{`
        .shopnova-page {
          --orange: #f28a45;
          --dark: #111827;
          --muted: #9ca3af;
          background: #0b1120;
          color: #f8fafc;
          min-height: 100vh;
          font-family: inherit;
        }
        .container {
          width: min(1120px, 90%);
          margin: auto;
        }
        .topbar {
          height: 76px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 5%;
          border-bottom: 1px solid #263247;
        }
        .brand {
          font-weight: 800;
          color: white;
          text-decoration: none;
          letter-spacing: 1px;
        }
        .brand span { color: var(--orange); }
        .back-link {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #cbd5e1;
          text-decoration: none;
          font-size: 13px;
        }
        .hero {
          padding: 110px 0 85px;
          background: radial-gradient(ellipse at 80% 30%, #253b5c 0%, #0b1120 65%);
        }
        .eyebrow, .section-label {
          color: var(--orange);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
        }
        .eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .eyebrow span {
          width: 8px;
          height: 8px;
          background: var(--orange);
          border-radius: 50%;
        }
        h1 {
          font-size: clamp(42px, 7vw, 76px);
          line-height: 1.08;
          letter-spacing: -3px;
          margin: 28px 0;
          max-width: 900px;
        }
        h1 em, h2 em {
          color: var(--orange);
          font-style: normal;
        }
        .hero-description {
          max-width: 680px;
          line-height: 1.9;
          color: #cbd5e1;
          font-size: 16px;
        }
        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 35px;
        }
        .primary-btn, .secondary-btn {
          min-height: 46px;
          padding: 0 19px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-decoration: none;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          border-radius: 4px;
        }
        .primary-btn {
          background: var(--orange);
          color: #111827;
        }
        .secondary-btn {
          color: white;
          border: 1px solid #526078;
        }
        .hero-meta {
          display: flex;
          gap: 30px;
          margin-top: 75px;
          color: #94a3b8;
          font-size: 10px;
          letter-spacing: 1.5px;
        }
        .section { padding: 95px 0; }
        h2 {
          font-size: clamp(30px, 4vw, 45px);
          line-height: 1.2;
          letter-spacing: -1.5px;
          margin: 20px 0 35px;
        }
        .overview-grid, .technology-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
        }
        .overview-content p {
          color: #b6c1d1;
          line-height: 1.9;
          margin: 0 0 18px;
          font-size: 14px;
        }
        .features { background: #101a2c; }
        .feature-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .feature-card {
          background: #16243a;
          border: 1px solid #293951;
          padding: 27px;
          border-radius: 7px;
        }
        .feature-icon { color: var(--orange); }
        .feature-card h3 { font-size: 16px; margin: 20px 0 10px; }
        .feature-card p, .workflow-card p {
          font-size: 13px;
          line-height: 1.8;
          color: #aab7c9;
        }
        .architecture-flow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          margin: 50px 0;
          flex-wrap: wrap;
        }
        .architecture-node {
          width: 175px;
          min-height: 125px;
          border: 1px solid #35445b;
          background: #16243a;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 9px;
          color: #dce6f3;
        }
        .architecture-node svg { color: var(--orange); }
        .architecture-node small { color: #94a3b8; }
        .architecture-node.highlight {
          border-color: var(--orange);
          background: #263248;
        }
        .flow-arrow { color: var(--orange); font-size: 25px; }
        .workflow-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 13px;
        }
        .workflow-card {
          background: #16243a;
          padding: 19px;
          border-radius: 6px;
          border: 1px solid #293951;
        }
        .workflow-card > span {
          color: var(--orange);
          font-weight: 800;
          font-size: 12px;
        }
        .workflow-card h3 { font-size: 14px; margin: 15px 0 8px; }
        .architecture-note {
          margin-top: 25px;
          padding: 22px;
          display: flex;
          gap: 15px;
          background: #16243a;
          border-radius: 7px;
          color: var(--orange);
        }
        .architecture-note p {
          color: #aab7c9;
          font-size: 13px;
          line-height: 1.7;
          margin-bottom: 0;
        }
        .demo-section { background: #101a2c; }
        .demo-placeholder {
          min-height: 350px;
          background: linear-gradient(135deg, #1b2a40, #111827);
          border: 1px solid #35445b;
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 30px;
        }
        .demo-play {
          width: 72px;
          height: 72px;
          display: grid;
          place-items: center;
          background: var(--orange);
          color: #111827;
          border-radius: 50%;
          margin-bottom: 20px;
        }
        .demo-placeholder p {
          max-width: 520px;
          color: #aab7c9;
          font-size: 13px;
          line-height: 1.8;
        }
        .demo-placeholder span {
          color: var(--orange);
          font-size: 10px;
          letter-spacing: 2px;
          margin-top: 15px;
        }
        .technology-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          align-content: center;
        }
        .technology-tags span {
          padding: 13px 17px;
          background: #16243a;
          border: 1px solid #35445b;
          border-radius: 5px;
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 12px;
        }
        .technology-tags svg { color: var(--orange); }
        .closing {
          text-align: center;
          background: radial-gradient(ellipse at center, #263b57, #0b1120 75%);
        }
        .closing > .container > svg { color: var(--orange); }
        .closing p {
          max-width: 570px;
          margin: 0 auto 30px;
          color: #b6c1d1;
          line-height: 1.8;
        }
        .shopnova-footer {
          padding: 28px 5%;
          border-top: 1px solid #263247;
          text-align: center;
          font-size: 10px;
          letter-spacing: 1.5px;
          color: #8492a6;
        }
        @media (max-width: 760px) {
          .hero { padding: 75px 0; }
          .section { padding: 65px 0; }
          .overview-grid, .technology-grid { grid-template-columns: 1fr; gap: 20px; }
          .feature-grid { grid-template-columns: 1fr 1fr; }
          .workflow-grid { grid-template-columns: 1fr 1fr; }
          .architecture-flow { gap: 10px; }
          .architecture-node { width: 135px; }
          .flow-arrow { font-size: 18px; }
          h1 { letter-spacing: -1.5px; }
        }
        @media (max-width: 480px) {
          .feature-grid, .workflow-grid { grid-template-columns: 1fr; }
          .hero-meta { gap: 14px; font-size: 9px; }
          .architecture-node { width: 105px; font-size: 12px; }
          .back-link { font-size: 11px; }
        }
        .demo-video {
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #080d18;
        }
        .demo-video iframe {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
        }
        .demo-caption {
          margin-top: 18px;
          text-align: center;
          color: #a0a8b8;
          font-size: 14px;
          line-height: 1.7;
        }
      `}</style>
    </main>
  );
}
