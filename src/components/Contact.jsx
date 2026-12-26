import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { personal } from "../data/content.js";
import SectionTitle from "./SectionTitle.jsx";
import Reveal from "./Reveal.jsx";

const initialForm = { name: "", email: "", subject: "", message: "" };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your full name.";
  if (!form.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Please enter a valid email address.";
  if (!form.subject.trim()) errors.subject = "Please add a subject.";
  if (!form.message.trim()) errors.message = "Please write a message.";
  else if (form.message.trim().length < 10)
    errors.message = "Message should be at least 10 characters.";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setStatus("idle");
      return;
    }
    setErrors({});
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personal.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          _subject: `Portfolio Message: ${form.subject}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await response.json().catch(() => null);
      console.log("FormSubmit response:", response.status, data);

      const sent = response.ok && (data?.success === "true" || data?.success === true);
      if (!sent) {
        throw new Error(data?.message || `Failed to send message (status ${response.status}).`);
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      console.error("Contact Form Error:", err);
      setStatus("error");
      setErrorMessage(err.message || "Failed to send message. Please email me directly.");
    }
  };

  const mailtoHref = `mailto:${personal.email}?subject=${encodeURIComponent(
      form.subject || "Portfolio enquiry"
  )}&body=${encodeURIComponent(
      `Hi Pasindu,\n\n${form.message}\n\n— ${form.name} (${form.email})`
  )}`;

  const inputCls = (hasError) =>
      `w-full rounded-xl border bg-surface px-4 py-3 text-sm text-ink placeholder:text-faint transition-all duration-200 focus:outline-none focus:ring-2 ${
          hasError
              ? "border-red-400/70 focus:border-red-500 focus:ring-red-400/20"
              : "border-line focus:border-accent focus:bg-surface-3 focus:ring-accent/20"
      }`;

  const fieldError = (msg) =>
      msg && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500 dark:text-red-300" role="alert">
            <span className="material-symbols-rounded text-[14px]">error</span>
            {msg}
          </p>
      );

  return (
      <section
          id="contact"
          className="relative scroll-mt-24 overflow-hidden border-t border-line bg-surface-2/35 py-20 sm:py-24"
          aria-label="Contact"
      >
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <SectionTitle
              eyebrow="Contact"
              title="Let's build"
              highlight="something reliable"
              description="Have an opportunity, a project idea, or just want to talk DevOps and frontend? Send a message below and it will be delivered directly to my inbox."
          />

          {/* ---- Clean Centered Contact Form Card ---- */}
          <Reveal delay={0.08} className="mt-12">
            <form
                onSubmit={handleSubmit}
                noValidate
                className="relative overflow-hidden rounded-3xl border border-line bg-surface-3 shadow-[0_14px_45px_-16px_rgba(15,23,42,0.1)] dark:shadow-none"
                aria-label="Contact form"
            >
              <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
                  aria-hidden="true"
              />
              {/* Compact inline email/location strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-2/60 px-6 py-4 sm:px-8">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
                  <a
                      href={`mailto:${personal.email}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-ink transition-colors hover:text-accent"
                  >
                    <span className="material-symbols-rounded text-[16px] text-accent">mail</span>
                    {personal.email}
                  </a>
                  <span className="hidden h-3.5 w-px bg-line sm:inline-block" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1">
                  <span className="material-symbols-rounded text-[16px] text-accent">
                    location_on
                  </span>
                    {personal.location}
                </span>
                </div>

                <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-3 px-3 py-1.5 text-xs font-semibold text-ink-soft transition-colors hover:border-ink/20 hover:text-ink"
                >
                <span className="material-symbols-rounded text-[14px]">
                  {copied ? "check" : "content_copy"}
                </span>
                  {copied ? "Copied" : "Copy email"}
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink-soft">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={update("name")}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={inputCls(errors.name)}
                    />
                    <span id="name-error">{fieldError(errors.name)}</span>
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink-soft">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={update("email")}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={inputCls(errors.email)}
                    />
                    <span id="email-error">{fieldError(errors.email)}</span>
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="subject" className="mb-2 block text-sm font-medium text-ink-soft">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Internship opportunity, collaboration, ..."
                      value={form.subject}
                      onChange={update("subject")}
                      aria-invalid={!!errors.subject}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                      className={inputCls(errors.subject)}
                  />
                  <span id="subject-error">{fieldError(errors.subject)}</span>
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink-soft">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      value={form.message}
                      onChange={update("message")}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={`${inputCls(errors.message)} resize-y`}
                  />
                  <span id="message-error">{fieldError(errors.message)}</span>
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-faint sm:max-w-md">
                  <span className="material-symbols-rounded mt-0.5 text-[15px] text-accent">
                    mark_email_read
                  </span>
                    <span>
                    Direct inbox delivery connected. Your message is delivered straight to{" "}
                      <strong>{personal.email}</strong>.
                  </span>
                  </p>

                  <button
                      type="submit"
                      disabled={status === "sending"}
                      className="bg-blue-gradient inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.45)] transition-all duration-200 hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {status === "sending" ? (
                        <>
                      <span className="material-symbols-rounded animate-spin text-[18px]">
                        progress_activity
                      </span>
                          Sending Message...
                        </>
                    ) : (
                        <>
                          <span className="material-symbols-rounded text-[18px]">send</span>
                          Send Message
                        </>
                    )}
                  </button>
                </div>

                {/* Success Notification */}
                <AnimatePresence>
                  {status === "success" && (
                      <motion.div
                          initial={reduce ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mt-5 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 p-4.5 shadow-sm"
                          role="status"
                      >
                        <div className="flex items-start gap-3">
                      <span className="material-symbols-rounded mt-0.5 text-[22px] text-emerald-700 dark:text-emerald-400">
                        check_circle
                      </span>
                          <div>
                            <p className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                              Thank you! Your message has been sent.
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-emerald-900 dark:text-emerald-200">
                              It was dispatched directly to <strong>{personal.email}</strong>. I will get back to you as soon as possible.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                  )}
                </AnimatePresence>

                {/* Error Notification with fallback mailto */}
                <AnimatePresence>
                  {status === "error" && (
                      <motion.div
                          initial={reduce ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mt-5 rounded-2xl border border-red-500/25 bg-red-500/10 p-4"
                          role="status"
                      >
                        <div className="flex items-start gap-2.5">
                      <span className="material-symbols-rounded mt-0.5 text-[20px] text-red-600 dark:text-red-300">
                        error
                      </span>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-red-800 dark:text-red-200">
                              Message could not be sent automatically.
                            </p>
                            <p className="mt-1 text-xs text-red-700/90 dark:text-red-300/80">
                              {errorMessage || "An unexpected error occurred."} You can send your draft immediately via your email client:
                            </p>
                            <a
                                href={mailtoHref}
                                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-red-500/20 px-3.5 py-1.5 text-xs font-semibold text-red-800 transition-colors hover:bg-red-500/30 dark:text-red-100"
                            >
                              <span className="material-symbols-rounded text-[15px]">mail</span>
                              Send via Email Client
                            </a>
                          </div>
                        </div>
                      </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
  );
}