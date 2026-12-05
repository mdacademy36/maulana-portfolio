
"use client";

import { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  Send,
  Bot,
  User,
  Package,
  MessageCircle,
  Headset,
  RotateCcw,
  CheckCircle2
} from "lucide-react";

const initialMessages = [
  {
    role: "bot",
    text: "Hello! Welcome to ShopNova. 👋",
    time: "Just now"
  },
  {
    role: "bot",
    text: "I'm your AI customer service assistant. How can I help you today?",
    time: "Just now"
  }
];

const quickActions = [
  { label: "Shipping FAQ", icon: MessageCircle },
  { label: "Track My Order", icon: Package },
  { label: "Human Support", icon: Headset }
];

export default function ShopNovaDemo() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [ticketNumber, setTicketNumber] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const addMessage = (role, text) => {
    setMessages((prev) => [
      ...prev,
      { role, text, time: "Just now" }
    ]);
  };

  const getResponse = (message) => {
    const text = message.toLowerCase();

    if (
      text.includes("shipping") ||
      text.includes("delivery") ||
      text.includes("pengiriman")
    ) {
      return "Our standard delivery usually takes 2–5 business days. Delivery times may vary depending on your location. Is there anything else I can help you with?";
    }

    if (
      text.includes("sn-ord-10025") ||
      text.includes("10025")
    ) {
      return "Here is your order information:\n\n📦 Order ID: SN-ORD-10025\nProduct: Wireless Headphones\nCustomer: Sarah Johnson\nOrder Status: Shipped\nPayment: Paid\nCourier: JNE\nTracking Number: JNE123456789\nEstimated Delivery: December 6, 2026";
    }

    if (
      text.includes("sn-ord-10026") ||
      text.includes("10026")
    ) {
      return "Here is your order information:\n\n📦 Order ID: SN-ORD-10026\nProduct: Smart Watch\nCustomer: Michael Brown\nOrder Status: Processing\nPayment: Paid\nEstimated Delivery: December 8, 2026";
    }

    if (
      text.includes("sn-ord-10027") ||
      text.includes("10027")
    ) {
      return "Here is your order information:\n\n📦 Order ID: SN-ORD-10027\nProduct: Laptop Stand\nCustomer: Emily Davis\nOrder Status: Delivered\nPayment: Paid\nCourier: SiCepat\nTracking Number: SC987654321\nEstimated Delivery: December 2, 2026";
    }

    if (
      text.includes("sn-ord-10028") ||
      text.includes("10028")
    ) {
      return "Here is your order information:\n\n📦 Order ID: SN-ORD-10028\nProduct: Mechanical Keyboard\nCustomer: James Wilson\nOrder Status: Pending\nPayment: Unpaid\nThe order is awaiting payment confirmation.";
    }

    if (
      text.includes("sn-ord") ||
      text.includes("track") ||
      text.includes("order status")
    ) {
      return "I can help you track your order. Please provide your Order ID. For this demo, you can try SN-ORD-10025, SN-ORD-10026, SN-ORD-10027, or SN-ORD-10028.";
    }

    if (
      text.includes("human") ||
      text.includes("representative") ||
      text.includes("agent") ||
      text.includes("support")
    ) {
      return "I can help you create a support ticket for our human support team. Please provide your name, email address, and a brief description of your issue.";
    }

    if (
      text.includes("@") &&
      (text.includes("my name") || text.includes("issue"))
    ) {
      const id = `SN-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
      setTicketNumber(id);
      return `Your support ticket has been simulated successfully! 🎫\n\nTicket ID: ${id}\nStatus: Open\nPriority: Medium\n\nOur support team would follow up through your registered email.\n\nNote: This is a portfolio simulation. No actual ticket or email has been created.`;
    }

    if (
      text.includes("refund") ||
      text.includes("return")
    ) {
      return "For refund or return assistance, please contact our human support team. I can help you create a support ticket.";
    }

    if (
      text.includes("hello") ||
      text.includes("hi") ||
      text.includes("hey")
    ) {
      return "Hello! Welcome to ShopNova. You can ask about shipping, track an order, or request human support.";
    }

    return "Thank you for your message. I can assist with shipping FAQs, order tracking, and human support requests. Please select one of the available options or rephrase your question.";
  };

  const sendMessage = (value = input) => {
    const message = value.trim();
    if (!message || loading) return;

    addMessage("user", message);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const response = getResponse(message);
      addMessage("bot", response);
      setLoading(false);
    }, 900);
  };

  const resetChat = () => {
    setMessages(initialMessages);
    setTicketNumber(null);
    setInput("");
    setLoading(false);
  };

  return (
    <main className="demo-page">
      <header className="demo-header">
        <a href="/projects/shopnova" className="back-link">
          <ArrowLeft size={16} />
          Back to ShopNova
        </a>

        <div className="demo-brand">
          <div className="brand-icon">
            <Package size={20} />
          </div>
          <div>
            <strong>ShopNova</strong>
            <span>AI CUSTOMER SUPPORT</span>
          </div>
        </div>

        <button className="reset-btn" onClick={resetChat}>
          <RotateCcw size={15} />
          Reset
        </button>
      </header>

      <section className="demo-container">
        <div className="demo-heading">
          <span className="demo-label">INTERACTIVE PORTFOLIO DEMO</span>
          <h1>How can we help you?</h1>
          <p>
            Experience the ShopNova customer service workflow
            through this interactive demonstration.
          </p>
        </div>

        <div className="chat-card">
          <div className="chat-top">
            <div className="bot-avatar">
              <Bot size={23} />
            </div>
            <div className="chat-info">
              <strong>ShopNova Assistant</strong>
              <span><i /> Online · Demo Mode</span>
            </div>
            <span className="demo-badge">SIMULATION</span>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`message-row ${message.role}`}
              >
                <div className="message-avatar">
                  {message.role === "bot"
                    ? <Bot size={16} />
                    : <User size={16} />}
                </div>

                <div className="message-content">
                  <div className="message-bubble">
                    {message.text.split("\n").map((line, i) => (
                      <span key={i}>
                        {line}
                        {i !== message.text.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                  </div>
                  <small>{message.time}</small>
                </div>
              </div>
            ))}

            {loading && (
              <div className="message-row bot">
                <div className="message-avatar">
                  <Bot size={16} />
                </div>
                <div className="typing">ShopNova is typing...</div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="quick-actions">
            <span>TRY THESE OPTIONS</span>
            <div className="quick-buttons">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    onClick={() => sendMessage(
                      action.label === "Shipping FAQ"
                        ? "How long does shipping take?"
                        : action.label === "Track My Order"
                        ? "I want to track my order"
                        : "I want to speak with human support"
                    )}
                    disabled={loading}
                  >
                    <Icon size={15} />
                    {action.label}
                  </button>
                );
              })}
            </div>
          </div>

          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message here..."
              disabled={loading}
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>
        </div>

        <div className="demo-disclaimer">
          <CheckCircle2 size={16} />
          <span>
            Portfolio simulation. Responses use predefined sample
            scenarios and do not execute live n8n workflows.
          </span>
        </div>

        <div className="demo-footer">
          <span>POWERED BY SHOPNOVA DEMO</span>
          <span>BUILT WITH NEXT.JS</span>
        </div>
      </section>

      <style jsx>{`
        .demo-page {
          min-height: 100vh;
          background: #0b1120;
          color: #f8fafc;
          font-family: inherit;
        }
        .demo-header {
          height: 75px;
          padding: 0 5%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #263247;
          position: relative;
        }
        .back-link, .reset-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #cbd5e1;
          text-decoration: none;
          font-size: 12px;
        }
        .reset-btn {
          background: transparent;
          border: 1px solid #35445b;
          padding: 9px 13px;
          border-radius: 5px;
          cursor: pointer;
        }
        .demo-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }
        .brand-icon, .bot-avatar {
          display: grid;
          place-items: center;
          background: #f28a45;
          color: #111827;
          border-radius: 9px;
        }
        .brand-icon { width: 39px; height: 39px; }
        .demo-brand strong, .demo-brand span {
          display: block;
        }
        .demo-brand strong { font-size: 15px; }
        .demo-brand span {
          color: #94a3b8;
          font-size: 9px;
          letter-spacing: 1px;
          margin-top: 3px;
        }
        .demo-container {
          width: min(760px, 92%);
          margin: auto;
          padding: 65px 0 35px;
        }
        .demo-heading { text-align: center; margin-bottom: 32px; }
        .demo-label, .quick-actions > span {
          color: #f28a45;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
        }
        .demo-heading h1 {
          font-size: clamp(30px, 5vw, 43px);
          margin: 15px 0;
          letter-spacing: -1.5px;
        }
        .demo-heading p {
          color: #aab7c9;
          font-size: 13px;
          line-height: 1.8;
        }
        .chat-card {
          background: #121e31;
          border: 1px solid #34445c;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 20px 70px #0005;
        }
        .chat-top {
          height: 75px;
          padding: 0 22px;
          display: flex;
          align-items: center;
          gap: 13px;
          border-bottom: 1px solid #2b3b52;
        }
        .bot-avatar {
          width: 42px;
          height: 42px;
        }
        .chat-info { flex: 1; }
        .chat-info strong, .chat-info span {
          display: block;
          font-size: 13px;
        }
        .chat-info span {
          color: #94a3b8;
          font-size: 10px;
          margin-top: 5px;
        }
        .chat-info i {
          display: inline-block;
          width: 7px;
          height: 7px;
          background: #22c55e;
          border-radius: 50%;
          margin-right: 5px;
        }
        .demo-badge {
          font-size: 9px;
          color: #f28a45;
          background: #f28a451a;
          padding: 7px 9px;
          border-radius: 4px;
          letter-spacing: 1px;
        }
        .chat-messages {
          height: 370px;
          overflow-y: auto;
          padding: 23px;
          display: flex;
          flex-direction: column;
          gap: 19px;
        }
        .message-row {
          display: flex;
          gap: 10px;
          max-width: 90%;
        }
        .message-row.user { align-self: flex-end; flex-direction: row-reverse; }
        .message-avatar {
          width: 29px;
          height: 29px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #26364e;
          color: #f28a45;
        }
        .user .message-avatar { background: #f28a45; color: #111827; }
        .message-content { max-width: 100%; }
        .message-bubble {
          padding: 12px 15px;
          border-radius: 3px 12px 12px 12px;
          background: #23334b;
          color: #e2e8f0;
          font-size: 12px;
          line-height: 1.8;
          overflow-wrap: anywhere;
        }
        .user .message-bubble {
          background: #f28a45;
          color: #111827;
          border-radius: 12px 3px 12px 12px;
        }
        .message-content small {
          display: block;
          color: #718198;
          font-size: 9px;
          margin: 6px 3px 0;
        }
        .user .message-content small { text-align: right; }
        .typing {
          padding: 12px 15px;
          color: #aab7c9;
          background: #23334b;
          border-radius: 4px 12px 12px 12px;
          font-size: 12px;
        }
        .quick-actions {
          padding: 16px 22px;
          border-top: 1px solid #2b3b52;
        }
        .quick-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 12px;
        }
        .quick-buttons button {
          display: flex;
          align-items: center;
          gap: 7px;
          background: #1c2b41;
          border: 1px solid #40516a;
          color: #dbe4ef;
          border-radius: 5px;
          padding: 9px 11px;
          font-size: 10px;
          cursor: pointer;
        }
        .quick-buttons button:hover { border-color: #f28a45; }
        .chat-input {
          display: flex;
          gap: 10px;
          padding: 15px 20px;
          border-top: 1px solid #2b3b52;
        }
        .chat-input input {
          flex: 1;
          min-width: 0;
          background: #0b1424;
          border: 1px solid #35445b;
          color: white;
          padding: 13px;
          border-radius: 5px;
          outline: none;
          font-size: 12px;
        }
        .chat-input input:focus { border-color: #f28a45; }
        .chat-input button {
          width: 45px;
          border: none;
          border-radius: 5px;
          background: #f28a45;
          color: #111827;
          cursor: pointer;
        }
        .chat-input button:disabled {
          opacity: .4;
          cursor: not-allowed;
        }
        .demo-disclaimer {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          color: #94a3b8;
          font-size: 11px;
          line-height: 1.7;
          margin-top: 18px;
        }
        .demo-disclaimer svg {
          color: #22c55e;
          flex-shrink: 0;
        }
        .demo-footer {
          display: flex;
          justify-content: space-between;
          color: #64748b;
          font-size: 9px;
          letter-spacing: 1px;
          margin-top: 45px;
        }
        @media(max-width: 520px) {
          .demo-header { padding: 0 3%; }
          .back-link { font-size: 0; gap: 0; }
          .back-link svg { width: 20px; height: 20px; }
          .demo-brand { gap: 6px; }
          .demo-brand strong { font-size: 12px; }
          .demo-brand span { font-size: 7px; }
          .reset-btn { padding: 8px; font-size: 10px; }
          .chat-messages { height: 390px; padding: 15px; }
          .quick-actions { padding: 14px; }
          .quick-buttons button { font-size: 9px; padding: 8px; }
          .demo-container { padding-top: 45px; }
        }
      `}</style>
    </main>
  );
}
