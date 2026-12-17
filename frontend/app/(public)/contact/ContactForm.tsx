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
        <label htmlFor="name" className="overline text-text-secondary">
          Your name
        </label>
        <input
          id="name"
          type="text"
          placeholder="Jane Doe"
          className="block w-full rounded-[2px] border border-border bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 transition-colors focus:outline-none focus:border-border-strong focus:ring-1 focus:ring-border-strong"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="overline text-text-secondary">
          Email address
        </label>
        <input
          id="email"
          type="email"
          required
          placeholder="you@example.com"
          className="block w-full rounded-[2px] border border-border bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 transition-colors focus:outline-none focus:border-border-strong focus:ring-1 focus:ring-border-strong"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="subject" className="overline text-text-secondary">
          Subject
        </label>
        <input
          id="subject"
          type="text"
          placeholder="How can we help?"
          className="block w-full rounded-[2px] border border-border bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 transition-colors focus:outline-none focus:border-border-strong focus:ring-1 focus:ring-border-strong"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="overline text-text-secondary">
          Message
        </label>
        <textarea
          id="message"
          rows={6}
          required
          placeholder="Tell us what's on your mind…"
          className="block w-full rounded-[2px] border border-border bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 transition-colors focus:outline-none focus:border-border-strong focus:ring-1 focus:ring-border-strong resize-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-[2px] border border-border-strong bg-primary px-6 py-3 text-white font-semibold shadow-sharp-sm hover:bg-primary-hover transition-colors cursor-pointer"
      >
        Send message
      </button>
    </form>
  );
}
