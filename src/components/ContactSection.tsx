import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LinkedInIcon } from './Icons';
import { SectionHeader } from './SectionHeader';

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string };

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  topic: 'SEO Collaboration',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const validateForm = (): string | null => {
    if (form.name.trim().length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      return 'Please provide a valid email address so Ali can reply to you.';
    }
    if (form.message.trim().length < 10) {
      return 'Please include a short message (at least 10 characters).';
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setStatus({ type: 'error', text: validationError });
      return;
    }

    const isLocalPreview =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    if (isLocalPreview) {
      setStatus({
        type: 'error',
        text: 'Form delivery activates automatically via Netlify Forms once deployed. In local preview, please connect directly via LinkedIn.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle' });

    try {
      const encoded = new URLSearchParams({
        'form-name': 'contact',
        name: form.name.trim(),
        email: form.email.trim(),
        topic: form.topic,
        message: form.message.trim(),
      }).toString();

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded,
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus({
        type: 'success',
        text: 'Thank you for reaching out! Your message has been submitted.',
      });
      setForm(INITIAL_FORM);
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to submit the form right now. Please connect directly with Ali on LinkedIn.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-slate-800/60 bg-[#05070D]/85 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="08"
          eyebrow="Contact & Collaboration"
          title="Let's Grow Your Search Visibility"
          subtitle="Interested in SEO collaboration or professional opportunities? Connect with Ali through LinkedIn."
          icon={<MessageSquare className="h-3.5 w-3.5" />}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Verified Channels (LinkedIn + Location, no invented email/phone) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 space-y-4 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                Primary Channel
              </p>
              <h3 className="font-display mt-2 text-xl font-bold text-white">
                Connect on LinkedIn
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Reach out directly on LinkedIn for link building collaborations, organic search strategy discussions, or professional opportunities.
              </p>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:brightness-110 focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:outline-none"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>Message Ali on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      Current Organization
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {PROFILE.company}
                    </p>
                    <p className="text-xs text-slate-400">
                      {PROFILE.professionalTitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-slate-800/80 pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {PROFILE.locationFull}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Netlify-Ready Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-panel min-w-0 rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-white">
                Send an Inquiry
              </h3>
              <span className="rounded-full border border-slate-800 bg-slate-900/90 px-3 py-1 font-mono text-[10px] text-slate-400">
                Netlify Forms Ready
              </span>
            </div>

            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-5"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don’t fill this out if you’re human: <input name="bot-field" />
                </label>
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Email <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-medium text-slate-300"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={form.topic}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, topic: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                >
                  <option value="SEO Collaboration">SEO Collaboration</option>
                  <option value="Link Building">Link Building</option>
                  <option value="Keyword Research">Keyword Research</option>
                  <option value="Professional Opportunity">
                    Professional Opportunity
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share details about your SEO goals or inquiry..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="alert"
                  className={`flex items-start gap-2.5 rounded-2xl border p-4 text-xs leading-relaxed sm:text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                      : 'border-amber-400/30 bg-amber-500/10 text-amber-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-cyan-400/30 bg-cyan-400/15 px-6 py-3.5 text-sm font-semibold text-cyan-100 transition-all hover:bg-cyan-400/25 focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
