"use client";

import { useState } from "react";

import { SendIcon } from "@/components/sites/innovix/icons";

type Status = "idle" | "sending" | "sent";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });

  const update =
    (field: keyof typeof values) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
    };

  return (
    <form
      className="form"
      onSubmit={(event) => {
        event.preventDefault();
        if (status === "sending") return;
        setStatus("sending");
        window.setTimeout(() => setStatus("sent"), 900);
      }}
    >
      <h2 className="form__title">Send a message</h2>
      <p className="form__sub">
        Fill in the form and a coordinator will get back to you. For event-specific questions,
        mention the event in your message.
      </p>

      <div className="form__row">
        <label className="field">
          <span>Name *</span>
          <input
            required
            value={values.name}
            onChange={update("name")}
            placeholder="Full name"
            autoComplete="name"
          />
        </label>
        <label className="field">
          <span>Email *</span>
          <input
            required
            type="email"
            value={values.email}
            onChange={update("email")}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>
      </div>

      <label className="field">
        <span>Phone (optional)</span>
        <input
          value={values.phone}
          onChange={update("phone")}
          placeholder="+91 00000 00000"
          autoComplete="tel"
        />
      </label>

      <label className="field">
        <span>Message *</span>
        <textarea
          required
          rows={5}
          value={values.message}
          onChange={update("message")}
          placeholder="What would you like to ask?"
        />
      </label>

      <div className="form__foot">
        <button type="submit" className="btn btn--fill" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : status === "sent" ? "Message sent" : "Send message"}
          <SendIcon size={14} />
        </button>
        <span className="label">Replies within two working days</span>
      </div>

      {status === "sent" && (
        <p className="form__note" role="status">
          Thanks — your message is in the queue. A coordinator will get back to you shortly.
        </p>
      )}
    </form>
  );
}
