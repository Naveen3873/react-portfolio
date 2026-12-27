import { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { links } from '../data/portfolio';

const FORMSPREE_ID = 'mldwydng';
const linkClass =
  'inline-flex min-h-[44px] items-center gap-2 font-semibold underline underline-offset-4';

export default function Contact() {
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`Formspree returned ${res.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="bg-accent text-[#141110]">
      <div className="section grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-5xl leading-none md:text-6xl">Let’s talk</h2>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed">
            Have a role or a project in mind? Send a message, or find me on LinkedIn and GitHub.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-7">
            <a href={links.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
            <a href={links.github} target="_blank" rel="noreferrer" className={linkClass}>
              <FaGithub aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 bg-ground p-6 text-ink sm:p-8">
          <label className="font-semibold">
            Name
            <input name="name" autoComplete="name" required className="field font-normal" />
          </label>
          <label className="font-semibold">
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className="field font-normal"
            />
          </label>
          <label className="font-semibold">
            Message
            <textarea name="message" rows="5" required className="field font-normal" />
          </label>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-solid disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p role="status" className="min-h-[1.5rem] font-medium">
            {status === 'sent' && 'Message sent. Thank you, I’ll reply by email.'}
            {status === 'error' &&
              'Your message was not sent. Please try again, or contact me on LinkedIn.'}
          </p>
        </form>
      </div>
    </section>
  );
}
