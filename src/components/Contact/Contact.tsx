import React, { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, X } from 'lucide-react';
import { PROFILE, SOCIAL_PLATFORMS, SocialPlatform } from '../../data/profile';
import { gsap, useGSAP, prefersReducedMotion } from '../../animations/gsapConfig';
import { FloatingCard } from '../FloatingCard/FloatingCard';
import { MagneticButton } from '../MagneticButton/MagneticButton';

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [messageCopied, setMessageCopied] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [socialNotice, setSocialNotice] = useState<SocialPlatform | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.contact-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  const copyDirectEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setFormError('Please fill in your name, email, subject, and message.');
      return;
    }
    setFormError(null);

    const bodyText = `Hi Aman,\n\n${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim(),
    )}&body=${encodeURIComponent(bodyText)}`;

    // Honest mail client dispatch without faking server-side delivery
    window.location.href = mailtoHref;
    setDraftPrepared(true);
  };

  const copyFormattedMessage = async () => {
    const formatted = `To: ${PROFILE.email}\nSubject: ${subject}\nFrom: ${name} (${email})\n\n${message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setMessageCopied(true);
      setTimeout(() => setMessageCopied(false), 2400);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const handleSocialClick = (platform: SocialPlatform) => {
    if (platform.url) {
      window.open(platform.url, '_blank', 'noopener,noreferrer');
      return;
    }
    setSocialNotice(platform);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-10 bg-[#07070b] overflow-hidden border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(200,255,46,0.08),transparent_68%)]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <div className="contact-reveal flex items-center gap-3 text-xs text-[#a1a1b0] mb-5">
          <span className="font-mono-tabular text-[#C8FF2E]">08.</span>
          <span>Contact</span>
          <span aria-hidden="true">·</span>
          <span>Email &amp; Social Channels</span>
        </div>

        <h2 className="contact-reveal font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#F5F5F7] max-w-4xl leading-[1.03] [text-wrap:balance] mb-14">
          {PROFILE.contactHeadline}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Direct Email & Social Platforms */}
          <div className="lg:col-span-5 space-y-6 contact-reveal">
            <FloatingCard
              variant="glass"
              floatAmplitude={7}
              floatDuration={4.8}
              floatDelay={0}
              idleRotateZ={0.35}
              className="p-6 sm:p-7"
            >
              <div className="space-y-4">
                <div className="text-xs text-[#C8FF2E] font-medium">Direct Email</div>
                <div className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F7] break-all">
                  {PROFILE.email}
                </div>
                <p className="text-xs sm:text-sm text-[#a1a1b0] leading-relaxed">
                  Open to software engineering internships, full-stack collaborations, and interactive web builds.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <MagneticButton
                    variant="primary"
                    href={`mailto:${PROFILE.email}`}
                    className="px-4 py-2 text-xs"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Mail App</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={copyDirectEmail}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-white/[0.05] border border-white/10 text-[#F5F5F7] hover:border-[#C8FF2E]/50 transition-colors cursor-pointer"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#C8FF2E]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </FloatingCard>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SOCIAL_PLATFORMS.map((platform, idx) => (
                <FloatingCard
                  key={platform.id}
                  variant="tech"
                  floatAmplitude={5 + (idx % 2) * 3}
                  floatDuration={4.3 + idx * 0.4}
                  floatDelay={idx * 0.25}
                  idleRotateZ={idx % 2 === 0 ? 0.5 : -0.5}
                  onClick={() => handleSocialClick(platform)}
                  cursorLabel="Open"
                  className="p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-display text-base font-semibold text-[#F5F5F7]">
                        {platform.name}
                      </div>
                      <div className="text-xs text-[#a1a1b0] mt-1">
                        {platform.label}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#C8FF2E]" aria-hidden="true" />
                  </div>
                </FloatingCard>
              ))}
            </div>
          </div>

          {/* Floating Contact Form */}
          <div className="lg:col-span-7 contact-reveal">
            <FloatingCard
              variant="glass"
              floatAmplitude={6}
              floatDuration={5.4}
              floatDelay={0.3}
              idleRotateZ={-0.3}
              tiltStrength={3.5}
              className="p-6 sm:p-8 md:p-10"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#d4d4de] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-white/[0.1] text-sm text-[#F5F5F7] placeholder:text-[#a1a1b0]/50 focus:outline-none focus:border-[#C8FF2E] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#d4d4de] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-white/[0.1] text-sm text-[#F5F5F7] placeholder:text-[#a1a1b0]/50 focus:outline-none focus:border-[#C8FF2E] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#d4d4de] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project collaboration, internship, or inquiry"
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-white/[0.1] text-sm text-[#F5F5F7] placeholder:text-[#a1a1b0]/50 focus:outline-none focus:border-[#C8FF2E] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#d4d4de] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about what you're building..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-white/[0.1] text-sm text-[#F5F5F7] placeholder:text-[#a1a1b0]/50 focus:outline-none focus:border-[#C8FF2E] transition-colors resize-y"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-red-400">
                    {formError}
                  </p>
                )}

                {draftPrepared && (
                  <div className="p-4 rounded-xl bg-[#141812] border border-[#C8FF2E]/30 space-y-2.5">
                    <p className="text-xs sm:text-sm text-[#F5F5F7]">
                      Your email draft has been handed off to your default mail client addressed to{' '}
                      <span className="text-[#C8FF2E] font-medium">{PROFILE.email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={copyFormattedMessage}
                      className="inline-flex items-center gap-1.5 text-xs text-[#C8FF2E] hover:underline cursor-pointer"
                    >
                      {messageCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Message copied to clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy formatted message as backup</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#a1a1b0]">
                    Opens directly in your email client · No server storage
                  </span>

                  <MagneticButton type="submit" variant="primary" cursorLabel="Send">
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Compose Email</span>
                  </MagneticButton>
                </div>
              </form>
            </FloatingCard>
          </div>
        </div>
      </div>

      {/* Social Platform Link Notice Modal (avoids invented handles) */}
      {socialNotice && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/75"
          onClick={() => setSocialNotice(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-[#101016] border border-white/15 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                {socialNotice.name} · {PROFILE.name}
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSocialNotice(null)}
                className="p-1.5 rounded-lg bg-white/[0.06] text-[#F5F5F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#a1a1b0] leading-relaxed">
              {socialNotice.note}. The direct profile URL can be set in{' '}
              <code className="font-mono-tabular text-xs text-[#F5F5F7]">
                src/data/profile.ts
              </code>
              , or you can message Aman directly at{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[#C8FF2E] underline underline-offset-4"
              >
                {PROFILE.email}
              </a>
              .
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSocialNotice(null)}
                className="px-4 py-2 rounded-lg bg-[#C8FF2E] text-[#050507] text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
