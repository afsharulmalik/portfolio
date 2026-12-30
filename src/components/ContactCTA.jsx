import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const ContactCTA = () => {
  const [senderEmail, setSenderEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!senderEmail.trim()) return;

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderEmail}`
    );
    const body = encodeURIComponent(
      `Hi Afsharul,\n\nI visited your developer portfolio website and would like to connect with you.\n\nSender Email: ${senderEmail}\nSource: Portfolio Website — "Let's Bring Your Ideas to Life" Section\n\nBest regards,`
    );

    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
    setStatus('Opening your email app with a pre-filled message...');
    setSenderEmail('');
  };

  return (
    <section id="contact" className="border-b border-white/10 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-[#F97316]">
          Get in Touch
        </p>
        <h2 className="font-display mt-3 text-4xl font-bold text-[#E7E7E7] sm:text-5xl">
          Let&apos;s Bring Your Ideas to Life
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-[#A9AAAB] md:text-base">
          Enter your email below and hit submit. 
          {/* to send a direct message to{' '} */}
          {/* <span className="text-[#E7E7E7]">{profileData.email}</span>. */}
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-[#E7E7E7] placeholder-[#A9AAAB] outline-none transition focus:border-[#0EA5E9]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FA1F04] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#BF2709]"
          >
            Submit Now <Send className="h-4 w-4" />
          </button>
        </form>

        {status && (
          <p className="mt-4 text-xs text-[#0EA5E9]">{status}</p>
        )}
      </div>
    </section>
  );
};

export default ContactCTA;