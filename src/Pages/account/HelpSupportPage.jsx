import React, { useState } from "react";
import AccountLayout from "../../components/common/AccountLayout";

const FAQS = [
  {
    q: "How do I update my profile information?",
    a: "Go to Update Profile from the menu, edit any field, and click Save Changes. Your profile updates instantly across Career Portal.",
  },
  {
    q: "How do I apply to a project?",
    a: "Open your dashboard, browse the available projects, and click Apply on any project card. Fill in the short application form and submit.",
  },
  {
    q: "How can I improve my profile completion?",
    a: "Add a headline, your key skills, experience, and education details. A complete profile gets more visibility from hiring managers.",
  },
  {
    q: "How do I change my password?",
    a: "Visit Account Settings → Change Password, enter your current password and a new one of at least 8 characters.",
  },
  {
    q: "Who can see my contact information?",
    a: "You control this from Privacy & Security. Turn off 'Show contact information' to keep your phone and email private.",
  },
];

const HelpSupportPage = () => {
  const [open, setOpen] = useState(0);
  const [form, setForm] = useState({ subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.subject.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ subject: "", message: "" });
  };

  return (
    <AccountLayout
      title="Help & Support"
      subtitle="Find answers fast or reach out to our support team."
    >
      {/* Quick contact cards */}
      <div className="acc-help-cards">
        <div className="acc-help-card">
          <span className="acc-help-ic">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
          </span>
          <strong>Email Us</strong>
          <span>support@careerportal.com</span>
        </div>
        <div className="acc-help-card">
          <span className="acc-help-ic">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
          </span>
          <strong>Call Us</strong>
          <span>1800-200-3000 (Mon–Fri)</span>
        </div>
        <div className="acc-help-card">
          <span className="acc-help-ic">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
          </span>
          <strong>Live Chat</strong>
          <span>Available 9 AM – 9 PM</span>
        </div>
      </div>

      {/* FAQs */}
      <div className="acc-card">
        <h4 className="acc-card-title">Frequently Asked Questions</h4>
        <p className="acc-card-sub">Quick answers to common questions.</p>
        {FAQS.map((item, i) => (
          <div className="acc-faq" key={i}>
            <button
              className="acc-faq-q"
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              {item.q}
              <span>{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <div className="acc-faq-a">{item.a}</div>}
          </div>
        ))}
      </div>

      {/* Contact form */}
      <div className="acc-card">
        <h4 className="acc-card-title">Contact Support</h4>
        <p className="acc-card-sub">Can't find an answer? Send us a message.</p>
        {sent && (
          <div className="acc-saved">
            <span>✓</span> Your message has been sent. Our team will get back to you shortly.
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="acc-form-grid">
            <div className="acc-field acc-field-full">
              <label>Subject</label>
              <input
                className="acc-input"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="What do you need help with?"
              />
            </div>
            <div className="acc-field acc-field-full">
              <label>Message</label>
              <textarea
                className="acc-textarea"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Describe your issue in detail..."
              />
            </div>
          </div>
          <div className="acc-actions">
            <button type="submit" className="acc-btn acc-btn-primary">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </AccountLayout>
  );
};

export default HelpSupportPage;
