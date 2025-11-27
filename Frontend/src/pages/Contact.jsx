import React, { useState } from "react";

const Contact = () => {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = { fullname, email, message };

    try {
      setSubmitting(true);
      setStatus("");
      const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:8081";
      const res = await fetch(`${baseUrl}/api/contacts/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        const json = await res.json().catch(() => null);
        setStatus(json?.message || "Message sent successfully!");
        setFullname("");
        setEmail("");
        setMessage("");
      } else {
        const text = await res.text();
        setStatus("Failed to send message");
        console.error("Server error:", text);
      }
    } catch (err) {
      console.error(err);
      setStatus("Network error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <h1 className="contact">Contact Us</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" value={fullname} onChange={(e) => setFullname(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <textarea placeholder="Your Message" value={message} onChange={(e) => setMessage(e.target.value)} required></textarea>
        <button type="submit" disabled={submitting}>{submitting ? "Sending..." : "Send"}</button>
        {status && <p>{status}</p>}
      </form>
    </main>
  );
};

export default Contact;
