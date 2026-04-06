"use client";

import { useState } from "react";

const initialState = {
  name: "",
  email: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || "Something went wrong");
      }

      setForm(initialState);
      setStatus("success");
      setFeedback("Message sent successfully. I will get back to you soon.");
    } catch (error) {
      setStatus("error");
      setFeedback(error.message || "Unable to send message right now.");
    }
  };

  return (
    <form onSubmit={onSubmit} className="glass-card p-6 space-y-4">
      <h3 className="title text-xl">Send Message</h3>
      <input
        name="name"
        value={form.name}
        onChange={onChange}
        required
        placeholder="Your Name"
        className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 outline-none focus:border-cyan-300"
      />
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={onChange}
        required
        placeholder="Your Email"
        className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 outline-none focus:border-cyan-300"
      />
      <textarea
        name="message"
        value={form.message}
        onChange={onChange}
        required
        rows={5}
        placeholder="Tell me about your project..."
        className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 outline-none focus:border-cyan-300"
      />
      <button type="submit" className="glow-btn" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Submit"}
      </button>
      {feedback ? <p className={`text-sm ${status === "error" ? "text-red-300" : "text-emerald-300"}`}>{feedback}</p> : null}
    </form>
  );
}
