'use client';

import { useState, FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';
import { useLang } from './LanguageProvider';
import { contact } from '@/content/data';

const CONTACT_API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'https://portfolio-api.tanmainguyenbinh.workers.dev';

export function Contact() {
  const { lang } = useLang();
  const reducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch(`${CONTACT_API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(
          data.error ||
            (lang === 'en' ? 'Unable to send message. Please use email below.' : 'Không gửi được tin nhắn. Vui lòng dùng email bên dưới.')
        );
        return;
      }
      setStatus('success');
      setFeedback(
        lang === 'en'
          ? 'Message validated via Cloudflare Edge API.'
          : 'Tin nhắn đã được xác thực qua Cloudflare Edge API.'
      );
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        lang === 'en'
          ? 'Network error. Please use the direct email link.'
          : 'Lỗi kết nối. Vui lòng dùng liên kết email trực tiếp.'
      );
    }
  }

  return (
    <section id="contact" className="section contact-editorial">
      <div className="container-custom">
        <div className="contact-top">
          <p className="eyebrow">09 / {lang === 'en' ? 'LET’S TALK' : 'LIÊN HỆ'}</p>
          <p>{contact.location[lang]}</p>
        </div>
        <motion.h2
          initial={reducedMotion ? false : { opacity: 0, y: 54 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {lang === 'en' ? (
            <>
              LET’S MAKE
              <br />
              <em>IT WORK.</em>
            </>
          ) : (
            <>
              CÙNG TẠO
              <br />
              <em>GIẢI PHÁP.</em>
            </>
          )}
        </motion.h2>
        <motion.div
          className="contact-bottom"
          initial={reducedMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <div>
            <p>{contact.subtitle[lang]}</p>
            <a href={`mailto:${contact.email}`} className="contact-email">
              <Mail size={22} />
              {contact.email}
              <ArrowUpRight size={22} />
            </a>
            <form onSubmit={handleSubmit} className="mt-6 space-y-3 max-w-md" aria-label={lang === 'en' ? 'Contact form' : 'Biểu mẫu liên hệ'}>
              <input
                type="text"
                name="name"
                required
                minLength={2}
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'en' ? 'Your name' : 'Tên của bạn'}
                aria-label={lang === 'en' ? 'Your name' : 'Tên của bạn'}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground"
              />
              <input
                type="email"
                name="email"
                required
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={lang === 'en' ? 'Your email' : 'Email của bạn'}
                aria-label={lang === 'en' ? 'Your email' : 'Email của bạn'}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground"
              />
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={2000}
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={lang === 'en' ? 'Your message (min 10 chars)' : 'Nội dung (tối thiểu 10 ký tự)'}
                aria-label={lang === 'en' ? 'Your message' : 'Nội dung tin nhắn'}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-60"
              >
                <Send size={15} />
                {status === 'submitting'
                  ? lang === 'en'
                    ? 'Sending...'
                    : 'Đang gửi...'
                  : lang === 'en'
                  ? 'Send via Edge API'
                  : 'Gửi qua Edge API'}
              </button>
              {feedback && (
                <p
                  role="status"
                  className={`text-xs ${status === 'error' ? 'text-red-500' : 'text-emerald-500'}`}
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
          <div className="contact-links">
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              <Github size={18} /> GitHub <ArrowUpRight size={17} />
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} /> LinkedIn <ArrowUpRight size={17} />
            </a>
            <a href="#projects">
              {lang === 'en' ? 'Selected work' : 'Xem dự án'} <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
