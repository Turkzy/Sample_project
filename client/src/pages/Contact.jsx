import React, { useState } from "react";

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "";

const initialFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus({
        type: "error",
        message:
          "Add VITE_WEB3FORMS_ACCESS_KEY to your local and Vercel environment before sending messages.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: "Turkzy Dev Portfolio",
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "New portfolio inquiry",
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to send message right now.");
      }

      setFormData(initialFormState);
      setStatus({
        type: "success",
        message: "Message sent successfully. I'll get back to you soon.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong while sending your message.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-4 py-20">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.10),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.08),transparent_32%),linear-gradient(180deg,rgba(5,10,20,0.1),rgba(5,10,20,0.35))]" />
        <div className="absolute left-[-10%] top-20 h-px w-[120%] rotate-[7deg] bg-gradient-to-r from-transparent via-cyan-400/18 to-transparent" />
        <div className="absolute right-[-8%] bottom-24 h-px w-[118%] rotate-[-9deg] bg-gradient-to-r from-transparent via-cyan-300/18 to-transparent" />
        <div className="absolute left-16 top-24 h-3 w-3 rounded-full bg-cyan-300/60 shadow-[0_0_18px_rgba(34,211,238,0.85)]" />
        <div className="absolute right-16 bottom-20 h-2.5 w-2.5 rounded-full bg-sky-300/60 shadow-[0_0_16px_rgba(56,189,248,0.8)]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-6 rounded-[28px] border border-cyan-400/15 bg-[linear-gradient(180deg,rgba(7,18,36,0.94)_0%,rgba(5,10,20,0.92)_100%)] p-7 shadow-[0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-xl md:p-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <div>
            <p
              data-aos="fade-up"
              className="mb-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs font-semibold tracking-[0.22em] text-cyan-200"
            >
              CONTACT CHANNEL
            </p>
            <h2
              data-aos="fade-up"
              className="font-oswald text-4xl font-bold text-slate-100 md:text-5xl"
            >
              LET&apos;S <span className="text-cyan-300">CONNECT</span>
            </h2>
            <p
              data-aos="fade-up"
              className="mt-3 max-w-xl font-montserrat text-slate-300"
            >
              Have a project, collaboration, or opportunity in mind? Send a message
              through the form and I&apos;ll respond as soon as possible.
            </p>
          </div>

          <div className="grid gap-4">
            <a
              href="mailto:sisonjohnalbert0422@gmail.com"
              data-aos="fade-up"
              className="group block rounded-2xl border border-slate-700/80 bg-slate-950/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-900/80 hover:shadow-[0_0_22px_rgba(34,211,238,0.12)]"
            >
              <div className="flex items-start gap-3 transition duration-300 group-hover:-translate-y-0.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-200 transition duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:border-cyan-300/35 group-hover:bg-cyan-400/15 group-hover:text-cyan-100">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current transition duration-300 group-hover:scale-110">
                    <path d="M2.25 6.75A2.25 2.25 0 0 1 4.5 4.5h15A2.25 2.25 0 0 1 21.75 6.75v10.5A2.25 2.25 0 0 1 19.5 19.5h-15a2.25 2.25 0 0 1-2.25-2.25V6.75Zm1.83-.426a.75.75 0 0 0-.08.326v.233l8 5.334 8-5.334V6.65a.75.75 0 0 0-.08-.326l-7.504 5.002a.75.75 0 0 1-.832 0L4.08 6.324ZM20.25 8.316l-7.834 5.223a1.5 1.5 0 0 1-1.664 0L2.918 8.316v8.934c0 .414.336.75.75.75h15.832a.75.75 0 0 0 .75-.75V8.316Z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200 transition duration-300 group-hover:text-cyan-100">
                    Gmail
                  </p>
                  <p className="mt-2 font-montserrat text-sm text-slate-200 transition duration-300 group-hover:text-cyan-100">
                    sisonjohnalbert0422@gmail.com
                  </p>
                </div>
              </div>
            </a>
            <a
              href="https://www.facebook.com/TurkzyDev/"
              target="_blank"
              rel="noreferrer"
              data-aos="fade-up"
              className="group block rounded-2xl border border-slate-700/80 bg-slate-950/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-900/80 hover:shadow-[0_0_22px_rgba(34,211,238,0.12)]"
            >
              <div className="flex items-start gap-3 transition duration-300 group-hover:-translate-y-0.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-200 transition duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:border-cyan-300/35 group-hover:bg-cyan-400/15 group-hover:text-cyan-100">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current transition duration-300 group-hover:scale-110">
                    <path d="M13.5 21v-7.125h2.39l.36-2.79H13.5V9.304c0-.808.224-1.36 1.384-1.36h1.478V5.448A19.67 19.67 0 0 0 14.207 5.3c-2.132 0-3.592 1.301-3.592 3.69v2.094H8.25v2.79h2.365V21h2.885Z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200 transition duration-300 group-hover:text-cyan-100">
                    Facebook
                  </p>
                  <span className="mt-2 inline-block font-montserrat text-sm text-slate-200 transition duration-300 group-hover:text-cyan-100">
                    TurkzyDev
                  </span>
                </div>
              </div>
            </a>
          </div>

        </div>

        <form
          data-aos="fade-up"
          onSubmit={handleSubmit}
          className="space-y-5 rounded-[24px] border border-slate-700/70 bg-slate-950/75 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
                Name
              </span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50"
                placeholder="Your name"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
                Email
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50"
                placeholder="you@example.com"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
              Subject
            </span>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50"
              placeholder="Project inquiry"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
              Message
            </span>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50"
              placeholder="Tell me about your project, role, or collaboration."
            />
          </label>

          {status.type === "error" && status.message && (
            <div
              className="rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100"
            >
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl border border-cyan-400/30 bg-cyan-400/15 px-5 py-3 text-sm font-semibold tracking-[0.14em] text-cyan-100 transition hover:bg-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
          </button>
        </form>
      </div>

      {status.type === "success" && status.message && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setStatus({ type: "idle", message: "" })}
          role="dialog"
          aria-modal="true"
          aria-label="Message sent successfully"
        >
          <div
            className="w-full max-w-md rounded-[24px] border border-emerald-400/20 bg-slate-950/95 p-6 text-center shadow-[0_0_40px_rgba(16,185,129,0.18)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-200">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-none stroke-current">
                <path d="M5 12.5 9.5 17 19 7.5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="font-oswald text-3xl font-bold text-slate-100">
              SENT SUCCESSFULLY
            </h3>
            <p className="mt-3 font-montserrat text-sm leading-6 text-slate-300">
              {status.message}
            </p>
            <button
              type="button"
              onClick={() => setStatus({ type: "idle", message: "" })}
              className="mt-6 w-full rounded-xl border border-cyan-400/30 bg-cyan-400/15 px-5 py-3 text-sm font-semibold tracking-[0.14em] text-cyan-100 transition hover:bg-cyan-400/20"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;
