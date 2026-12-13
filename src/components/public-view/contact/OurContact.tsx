'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Facebook, Instagram, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const labelClass = 'block text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400';
const fieldClass =
  'rounded-none border-0 border-b border-slate-200 bg-transparent px-0 text-[15px] shadow-none focus-visible:border-[#c9a63a] focus-visible:ring-0 dark:border-slate-700 dark:bg-transparent transition-colors';

// Type definitions
interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

const contactInfo = [
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '+880 1805-999422',
    href: 'https://api.whatsapp.com/send?phone=8801805999422',
  },
  {
    icon: MessageCircle,
    label: 'Messenger',
    value: 'Chat with us',
    href: 'https://m.me/farinfusion',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'farinfusion@gmail.com',
    href: 'mailto:farinfusion@gmail.com',
  },
];

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.5 2c.3 2.1 1.6 3.9 3.5 4.8v2.4c-1.4-.1-2.7-.6-3.9-1.4v5.6c0 3-2.4 5.4-5.4 5.4S1.3 16.4 1.3 13.4 3.7 8 6.7 8c.5 0 1 .1 1.5.2v2.6c-.5-.2-1-.3-1.5-.3-1.6 0-2.9 1.3-2.9 2.9S5.1 16.3 6.7 16.3s2.9-1.3 2.9-2.9V2h2.9z" />
  </svg>
);

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/farinfusion' },
  { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/farin_fusion' },
  { name: 'TikTok', icon: TikTokIcon, href: 'https://www.tiktok.com/@farinfusion' },
];

export default function Contacts() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });

  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormData, boolean>>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const validateForm = (): boolean => {
    if (!formData.firstName.trim()) {
      toast.error('First name is required');
      return false;
    }
    if (!formData.lastName.trim()) {
      toast.error('Last name is required');
      return false;
    }
    if (formData.email.trim() && !formData.email.trim().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      toast.error('Invalid email address');
      return false;
    }
    if (!formData.message.trim()) {
      toast.error('Message cannot be empty');
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    const { firstName, lastName, email, message } = formData;
    const emailLine = email.trim() ? `\nEmail: ${email.trim()}` : '';
    const text = `Name: ${firstName.trim()} ${lastName.trim()}${emailLine}\n\n${message.trim()}`;

    // There is no contact endpoint on the server, so the customer sends it from WhatsApp.
    // The form keeps its text in case WhatsApp does not open.
    window.open(
      `https://api.whatsapp.com/send?phone=8801805999422&text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    toast.info('Press send in WhatsApp to deliver your message.');
  };

  return (
    <div className="bg-[#faf7ef] dark:bg-slate-950">
      <div className="container mx-auto max-w-6xl px-4 py-10 md:py-16">
        {/* Heading */}
        <header className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
          <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.4em] text-[#a8862a]">
            <span className="h-px w-8 bg-[#c9a63a]" />
            Contact
            <span className="h-px w-8 bg-[#c9a63a]" />
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-[#1e2a38] dark:text-white md:text-6xl">
            Let&apos;s <em className="text-[#a8862a]">talk</em> beauty &amp; care
          </h1>
          <p className="mt-4 text-[15px] text-slate-600 dark:text-slate-400 md:text-lg">
            Questions about a product or your order? We are one message away.
          </p>
        </header>

        {/* Details and form in one card */}
        <div className="grid overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-30px_rgba(30,42,56,0.35)] ring-1 ring-[#1e2a38]/5 dark:bg-slate-900 lg:grid-cols-[2fr_3fr]">
          <div className="relative overflow-hidden bg-linear-to-br from-[#26364a] via-[#1e2a38] to-[#141d28] p-6 text-white md:p-10">
            {/* Decorative rings */}
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-[#e1c55c]/25" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 rounded-full border border-[#e1c55c]/20" />

            <div className="relative flex h-full flex-col">
              <h2 className="font-serif text-2xl md:text-3xl">Reach us directly</h2>
              <p className="mt-2 text-sm text-slate-300">Pick whatever is easiest for you.</p>

              <div className="mt-6 divide-y divide-white/10 md:mt-8">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-4 md:py-5"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#e1c55c]/40 text-[#e1c55c] transition-colors group-hover:bg-[#e1c55c] group-hover:text-[#1e2a38]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-[0.25em] text-slate-400">{label}</span>
                      <span className="mt-1 block break-all font-medium">{value}</span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-slate-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#e1c55c]" />
                  </a>
                ))}
              </div>

              <div className="mt-auto pt-6 md:pt-10">
                <p className="text-[11px] uppercase tracking-[0.25em] text-slate-400">Follow us</p>
                <div className="mt-3 flex gap-3">
                  {socialLinks.map(({ name, icon: Icon, href }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      title={name}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-all hover:-translate-y-1 hover:bg-[#e1c55c] hover:text-[#1e2a38]"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-12">
            <h2 className="font-serif text-2xl text-[#1e2a38] dark:text-white md:text-3xl">Send us a message</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Your message opens in WhatsApp, ready to send.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className={labelClass}>First name</label>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="Your first name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className={`h-11 ${fieldClass}`}
                  />
                  {touched.firstName && !formData.firstName && (
                    <p className="mt-1 text-xs text-red-500">First name is required</p>
                  )}
                </div>
                <div>
                  <label htmlFor="lastName" className={labelClass}>Last name</label>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Your last name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className={`h-11 ${fieldClass}`}
                  />
                  {touched.lastName && !formData.lastName && (
                    <p className="mt-1 text-xs text-red-500">Last name is required</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email <span className="normal-case tracking-normal text-slate-400">(optional)</span>
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`h-11 ${fieldClass}`}
                />
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>Message</label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="How can we help?"
                  value={formData.message}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  rows={4}
                  className={`min-h-28 resize-none py-3 ${fieldClass}`}
                />
                {touched.message && !formData.message && (
                  <p className="mt-1 text-xs text-red-500">Message cannot be empty</p>
                )}
              </div>

              <Button
                type="submit"
                className="group h-13 w-full rounded-full bg-[#1e2a38] px-10 text-base font-semibold text-white transition-colors hover:cursor-pointer hover:bg-[#a8862a] sm:w-auto"
              >
                Send via WhatsApp
                <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 md:mt-20">
          <h2 className="mb-6 text-center font-serif text-3xl text-[#1e2a38] dark:text-white md:text-4xl">Find us</h2>
          <div className="rounded-[28px] bg-white p-2 shadow-[0_30px_80px_-40px_rgba(30,42,56,0.35)] ring-1 ring-[#1e2a38]/5 dark:bg-slate-900 md:p-3">
            <iframe
              title="Farin Fusion Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.7519260376417!2d90.36477631531686!3d23.81089629384195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7215c0a0001%3A0x0!2sFarin%20Fusion!5e0!3m2!1sen!2sbd!4v1234567890"
              className="block h-72 w-full rounded-[22px] border-0 md:h-104"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
