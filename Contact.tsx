import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { useRevealContainer } from '@/useReveal';

// Replace with your real email address before deploying.
const CONTACT_EMAIL = '';

const projectTypes = [
  'Brand Identity',
  'Logo Design',
  'Social Media Creatives',
  'Advertising Design',
  'Poster Design',
  'Product Advertising',
  'Other',
];

type FormState = { name: string; email: string; type: string; message: string };
type Errors    = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const e: Errors = {};
  if (!form.name.trim())    e.name    = 'Name is required.';
  if (!form.email.trim())   e.email   = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email.';
  if (!form.message.trim()) e.message = 'Message is required.';
  return e;
}

export default function Contact() {
  const [sent, setSent]   = useState(false);
  const [form, setForm]   = useState<FormState>({ name: '', email: '', type: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const ref = useRevealContainer();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    const subject = encodeURIComponent(form.type ? `Project Inquiry — ${form.type}` : 'Project Inquiry');
    const body    = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.type || 'Not specified'}\n\n${form.message}`);
    window.open(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`, '_blank');
    setSent(true);
  };

  const field = (key: keyof FormState) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm({ ...form, [key]: e.target.value }),
  });

  // shared glass input class
  const inputCls = (err?: string) =>
    `w-full glass-input text-[#F5F5F5] placeholder-[#2d2d2d] px-4 py-3.5 text-sm rounded-sm ${
      err ? 'border-red-800/60 !border-red-800/60' : ''
    }`;

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#080808] border-t border-[#111]"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 py-28 lg:py-36">

        {/* Large headline */}
        <div className="mb-20">
          <p className="reveal-item font-mono text-[#333] text-[0.6rem] tracking-[0.35em] uppercase mb-10" style={{ transitionDelay: '0ms' }}>
            Contact
          </p>
          <h2
            className="reveal-item text-[#F5F5F5] text-[clamp(2.5rem,8vw,8rem)] font-bold uppercase leading-[0.86] tracking-[-0.035em] max-w-4xl"
            style={{ transitionDelay: '60ms' }}
          >
            HAVE A<br />PROJECT<br />IN MIND?
          </h2>
          <div className="reveal-item mt-8 flex items-center gap-4" style={{ transitionDelay: '130ms' }}>
            <span className="h-px w-10 bg-[#1a1a1a]" />
            <p className="text-[#333] text-xs font-mono tracking-[0.22em] uppercase">
              Let&apos;s create something great.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left */}
          <div className="reveal-item" style={{ transitionDelay: '160ms' }}>
            <p className="text-[#555] text-base leading-[1.8] max-w-md mb-10">
              Whether it&apos;s a brand identity, advertising creative, poster or social media campaign — reach out and let&apos;s discuss your project.
            </p>
            <p className="text-[#333] text-sm leading-[1.8] max-w-sm">
              Fill in the form and hit send — it will open your mail client with the details pre-filled so you can send it directly.
            </p>

            <div className="mt-16">
              <button
                type="button"
                onClick={() => document.querySelector<HTMLInputElement>('#name')?.focus()}
                className="group inline-flex items-center gap-3 text-[#F5F5F5] text-lg font-bold uppercase tracking-wide hover:opacity-50 transition-opacity duration-200"
              >
                LET&apos;S WORK TOGETHER
                <ArrowUpRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </div>
          </div>

          {/* Right — form */}
          <div className="reveal-item" style={{ transitionDelay: '220ms' }}>
            {sent ? (
              <div className="flex min-h-[28rem] flex-col items-center justify-center glass-02 rounded-sm p-12 text-center">
                <span className="flex h-14 w-14 items-center justify-center border border-white/10 text-[#F5F5F5] rounded-sm">
                  <Check size={22} />
                </span>
                <h3 className="mt-8 text-[#F5F5F5] text-xl font-bold uppercase tracking-wider">
                  Message Ready
                </h3>
                <p className="mt-3 text-[#555] text-sm max-w-xs leading-relaxed">
                  Thanks, {form.name.split(' ')[0] || 'there'}. Your mail client should have opened — just hit send.
                </p>
                <button
                  type="button"
                  onClick={() => { setSent(false); setForm({ name: '', email: '', type: '', message: '' }); }}
                  className="mt-8 font-mono text-[#333] text-[0.58rem] tracking-[0.22em] uppercase hover:text-[#F5F5F5] transition-colors duration-200"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block font-mono text-[#333] text-[0.58rem] tracking-[0.22em] uppercase mb-2.5">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      {...field('name')}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-err' : undefined}
                      className={inputCls(errors.name)}
                      placeholder="Your name"
                    />
                    {errors.name && <p id="name-err" className="mt-1.5 text-red-500/80 font-mono text-[0.56rem] tracking-wide">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-mono text-[#333] text-[0.58rem] tracking-[0.22em] uppercase mb-2.5">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      {...field('email')}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-err' : undefined}
                      className={inputCls(errors.email)}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p id="email-err" className="mt-1.5 text-red-500/80 font-mono text-[0.56rem] tracking-wide">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="type" className="block font-mono text-[#333] text-[0.58rem] tracking-[0.22em] uppercase mb-2.5">
                    Project Type
                  </label>
                  <select
                    id="type"
                    {...field('type')}
                    className="w-full glass-input text-[#888] px-4 py-3.5 text-sm rounded-sm appearance-none"
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                  >
                    <option value="" style={{ background: '#111' }}>Select a type…</option>
                    {projectTypes.map((t) => (
                      <option key={t} value={t} style={{ background: '#111' }}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-mono text-[#333] text-[0.58rem] tracking-[0.22em] uppercase mb-2.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    {...field('message')}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'msg-err' : undefined}
                    className={`${inputCls(errors.message)} resize-none`}
                    placeholder="Tell me about your project…"
                  />
                  {errors.message && <p id="msg-err" className="mt-1.5 text-red-500/80 font-mono text-[0.56rem] tracking-wide">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-3 bg-[#F5F5F5] text-[#080808] text-[0.7rem] font-bold tracking-[0.16em] uppercase py-4 hover:bg-white transition-colors duration-200"
                >
                  Send Message
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
