"use client";

export function ContactForm() {
  return (
    <form
      className="space-y-5"
      aria-label="Contact form"
      onSubmit={(e) => {
        e.preventDefault();
        // In a real app, this would POST to an API route
        alert("Thanks for your message! We'll be in touch within one business day.");
      }}
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="overline text-ink-soft">
          Your name
        </label>
        <input
          id="name"
          type="text"
          placeholder="Jane Doe"
          className="block w-full rounded-[2px] border-2 border-line bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 transition-colors focus:outline-none focus:border-ink focus:shadow-print-sm"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="overline text-ink-soft">
          Email address
        </label>
        <input
          id="email"
          type="email"
          required
          placeholder="you@example.com"
          className="block w-full rounded-[2px] border-2 border-line bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 transition-colors focus:outline-none focus:border-ink focus:shadow-print-sm"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="subject" className="overline text-ink-soft">
          Subject
        </label>
        <input
          id="subject"
          type="text"
          placeholder="How can we help?"
          className="block w-full rounded-[2px] border-2 border-line bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 transition-colors focus:outline-none focus:border-ink focus:shadow-print-sm"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="overline text-ink-soft">
          Message
        </label>
        <textarea
          id="message"
          rows={6}
          required
          placeholder="Tell us what's on your mind…"
          className="block w-full rounded-[2px] border-2 border-line bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 transition-colors focus:outline-none focus:border-ink focus:shadow-print-sm resize-none"
        />
      </div>

      <button
        type="submit"
        className="press inline-flex items-center justify-center rounded-[2px] border-2 border-ink bg-forest px-6 py-3 text-cream font-semibold shadow-print-sm hover:shadow-print transition-all"
      >
        Send message
      </button>
    </form>
  );
}
