import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Menu, X, ArrowRight, CheckCircle2, ChevronDown, Plus, Minus, Clock, Globe, MessageSquare } from 'lucide-react';
import { cn } from '../../lib/utils';

// --- Types ---
type Page = 'home' | 'services' | 'about' | 'faq' | 'contact';
interface NavLink { label: string; page: Page; }
interface ServiceCard { title: string; description: string; }
interface FAQItem { question: string; answer: string; }

// --- Data ---
const NAV_LINKS: NavLink[] = [
  { label: 'Home', page: 'home' },
  { label: 'Services', page: 'services' },
  { label: 'About', page: 'about' },
  { label: 'FAQ', page: 'faq' },
  { label: 'Contact', page: 'contact' },
];

const SERVICES: ServiceCard[] = [
  {
    title: 'Personal Accounting',
    description: 'Tax returns, CRA slips, and deduction planning — handled correctly the first time, with a real person to call when something\'s unclear.',
  },
  {
    title: 'Corporate Accounting',
    description: 'Ongoing compliance and bookkeeping coordination for incorporated businesses that need their books to actually reflect what\'s happening.',
  },
  {
    title: 'Trust & Estate Services',
    description: 'Estate settlements and trust accounting handled with the care a family situation actually requires — not treated as a routine file.',
  },
  {
    title: 'Consulting Services',
    description: 'A second opinion on financial decisions, business structure, or reporting — before you commit, not after.',
  },
  {
    title: 'Business Financing',
    description: 'The financial documentation lenders actually ask for, prepared so your financing conversation starts from a position of strength.',
  },
  {
    title: 'Cryptocurrency Services',
    description: 'Crypto transactions reported the way CRA expects them to be — accurately documented, not guessed at.',
  },
];

const FAQS: FAQItem[] = [
  { question: "When is the tax filing deadline in Canada?", answer: "For most individuals, the deadline is April 30th. For self-employed individuals, the deadline is June 15th, though any taxes owed must still be paid by April 30th." },
  { question: "What happens if I file late?", answer: "CRA applies a late-filing penalty of 5% of your balance owing, plus 1% for each full month your return is late, to a maximum of 12 months." },
  { question: "Can you help with CRA correspondence?", answer: "Yes, we represent clients in dealings with the CRA, including responding to inquiries, audits, and processing requests to ensure accurate representation." },
  { question: "Do you work with incorporated businesses?", answer: "Absolutely. We specialize in corporate accounting, financial statement preparation, and tax compliance for small to medium-sized incorporated entities." },
  { question: "Can you help with bookkeeping?", answer: "We offer bookkeeping coordination and support to ensure your records are maintained accurately for both operational management and tax compliance." },
  { question: "Do you offer support for trusts and estates?", answer: "Yes, we provide specialized accounting services for trust reporting and estate settlements, helping executors navigate complex financial requirements." },
  { question: "Can you assist with business financing documents?", answer: "We help prepare the necessary financial statements and documentation required by banks and lenders to support your business financing applications." },
  { question: "Do you work with cryptocurrency reporting?", answer: "Yes, we stay current with CRA guidelines on digital assets and assist clients in accurately reporting their cryptocurrency transactions and holdings." },
];

// --- Shared primitives ---
const Rule = ({ className }: { className?: string }) => (
  <div className={cn('h-px bg-current opacity-10', className)} />
);

const Label = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <span className={cn(
    'text-[11px] font-semibold uppercase tracking-[0.15em]',
    light ? 'text-[#C2C785]' : 'text-[#3B6B52]'
  )}>
    {children}
  </span>
);

const PrimaryButton = ({ children, onClick, className }: { children: React.ReactNode; onClick?: () => void; className?: string }) => (
  <button
    onClick={onClick}
    className={cn(
      'inline-flex items-center gap-2 px-6 py-3 bg-[#3B6B52] text-white text-sm font-semibold',
      'hover:bg-[#4C7D62] transition-colors duration-150',
      className
    )}
  >
    {children}
  </button>
);

const OutlineButton = ({ children, onClick, className }: { children: React.ReactNode; onClick?: () => void; className?: string }) => (
  <button
    onClick={onClick}
    className={cn(
      'inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white text-sm font-semibold',
      'hover:bg-white/8 transition-colors duration-150',
      className
    )}
  >
    {children}
  </button>
);

// @component: EmasWebsite
export const EmasWebsite = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveFaq(null);
  }, [currentPage]);

  // ─── HOME ──────────────────────────────────────────────────────────────────
  const renderHome = () => (
    <>
      {/* HERO — asymmetric, left-anchored, no centered pill/button row */}
      <section className="bg-[#1F3E2F] text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row min-h-[90vh] items-stretch">
            {/* Left: headline column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center py-32 lg:py-0 lg:w-[52%] lg:pr-16"
            >
              <div className="mb-8">
                <div className="w-8 h-px bg-[#C2C785] mb-6" />
                <Label light>EMAS Management Accountants · Vaughan, ON</Label>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] mb-8 text-white">
                The numbers,<br />handled properly.
              </h1>
              <p className="text-[#D8DED2] text-lg leading-relaxed mb-10 max-w-lg">
                EMAS Management Accountants handles tax, bookkeeping, and financial reporting for individuals and businesses across Vaughan — with direct access to the person doing the work, not a call center.
              </p>
              <div className="flex flex-wrap gap-3">
                <PrimaryButton onClick={() => setCurrentPage('contact')}>
                  Book a Consultation
                </PrimaryButton>
                <OutlineButton onClick={() => window.open('tel:905-555-0123')}>
                  {/* MANUAL TODO: replace (905) 555-0123 with real phone number */}
                  Call Now
                </OutlineButton>
              </div>
            </motion.div>

            {/* Right: ledger graphic — bleeds to the edge */}
            <div className="hidden lg:block lg:w-[48%] relative overflow-hidden">
              {/* TODO: replace with real Higgsfield-generated ledger image once URL confirmed */}
              <img
                src="/hero-ledger.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-left"
              />
              {/* Subtle left-edge fade so image blends into the green background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#1F3E2F] via-transparent to-transparent w-1/3" />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW ───────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-[1fr_420px] gap-16 items-start">
            <div>
              <Label>About the Firm</Label>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-3 mb-8 text-[#0F1720]">
                Straight answers, not paperwork theater.
              </h2>
              <p className="text-[#0F1720] text-lg leading-relaxed mb-5">
                Most accounting relationships break down the same way — a spreadsheet becomes a stranger, and paperwork replaces conversation.
              </p>
              <p className="text-[#4A5A50] leading-relaxed mb-8">
                EMAS runs differently: one point of contact, plain-language explanations, and financial decisions you actually understand before you make them.
              </p>
              <button
                onClick={() => setCurrentPage('about')}
                className="inline-flex items-center gap-2 text-[#3B6B52] text-sm font-semibold hover:gap-3 transition-all"
              >
                About our approach <ArrowRight size={16} />
              </button>
            </div>

            {/* Callout card — flat, hairline border, precision-ruled look */}
            <div className="border border-slate-200 p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#3B6B52] mb-6">
                Why Vaughan chooses EMAS
              </p>
              <ul className="space-y-5">
                {[
                  'One accountant, start to finish — no hand-offs to whoever picks up next',
                  'Plain-language explanations before every filing, not just a signature line',
                  'Full-service coverage: bookkeeping through CRA correspondence, under one roof',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start text-sm text-[#0F1720] leading-relaxed">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C2C785] shrink-0 mt-1.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW — ledger-row format, not icon cards ─────────────── */}
      <section className="py-24 bg-[#F5F6F0]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex justify-between items-end mb-12">
            <div>
              <Label>Our Expertise</Label>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-3 text-[#0F1720]">
                Comprehensive Accounting Solutions
              </h2>
            </div>
            <button
              onClick={() => setCurrentPage('services')}
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[#3B6B52] hover:gap-3 transition-all"
            >
              All services <ArrowRight size={15} />
            </button>
          </div>

          {/* Ledger-row grid — thin top rules, no icon circles */}
          <div className="grid md:grid-cols-2 gap-x-12">
            {SERVICES.map((service, idx) => (
              <div key={idx} className="py-7 border-t border-slate-200">
                <h3 className="text-[15px] font-semibold text-[#0F1720] mb-2">{service.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CLIENTS CHOOSE — list left, pull-quote right ─────────────────── */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Label>Why EMAS</Label>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-3 mb-10 text-[#0F1720]">
                What our clients count on
              </h2>
              <ul className="space-y-6">
                {[
                  { title: 'Precise and Dependable', desc: 'Meticulous attention to detail in every calculation and filing.' },
                  { title: 'Clear Communication', desc: 'Complex financial matters explained in plain, actionable language.' },
                  { title: 'Long-term Relationships', desc: 'A firm that grows with you, understanding your history and goals.' },
                  { title: 'Practical Guidance', desc: 'Beyond data entry — providing insights for real-world decisions.' },
                ].map((pillar, idx) => (
                  <li key={idx} className="flex gap-4 items-start">
                    <div className="w-px h-12 bg-[#C2C785] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-[#0F1720] text-sm mb-1">{pillar.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">{pillar.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pull-quote — dark panel */}
            <div className="bg-[#1F3E2F] text-white p-12 relative">
              <div className="text-[#C2C785] text-5xl leading-none font-semibold opacity-30 select-none mb-6">"</div>
              <blockquote className="text-lg leading-relaxed text-slate-200 mb-8">
                High-quality accounting should be accessible, transparent, and built on a genuine understanding of each client's situation — not a one-size-fits-all checklist.
              </blockquote>
              <div className="border-t border-white/10 pt-5">
                <p className="text-sm font-semibold text-white">EMAS Management Accountants</p>
                <p className="text-xs text-slate-400 mt-1">Vaughan, Ontario</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW ─────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#F5F6F0] border-t border-slate-100">
        <div className="container mx-auto px-6 max-w-4xl">
          <Label>Information</Label>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-3 mb-10 text-[#0F1720]">
            Frequently asked questions
          </h2>
          <div>
            {FAQS.slice(0, 4).map((faq, idx) => (
              <div key={idx} className="border-b border-slate-200">
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center text-left py-5 gap-4 hover:text-[#3B6B52] transition-colors"
                >
                  <span className="font-semibold text-[#0F1720] text-[15px]">{faq.question}</span>
                  {activeFaq === idx
                    ? <Minus size={16} className="text-[#C2C785] shrink-0" />
                    : <Plus size={16} className="text-slate-400 shrink-0" />}
                </button>
                {activeFaq === idx && (
                  <p className="text-sm text-slate-600 leading-relaxed pb-5 pr-8">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8">
            <button
              onClick={() => setCurrentPage('faq')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B6B52] hover:gap-3 transition-all"
            >
              See all FAQs <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* FINAL CTA ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#1F3E2F] text-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="max-w-2xl">
            <Label light>Get in touch</Label>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mt-3 mb-6 text-white">
              Ready for accounting that doesn't feel like a black box?
            </h2>
            <p className="text-[#D8DED2] text-lg mb-10 leading-relaxed">
              Book a consultation and get a clear answer on what your situation actually needs — no sales pitch, no jargon.
            </p>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton onClick={() => setCurrentPage('contact')}>
                Book a Consultation
              </PrimaryButton>
              <OutlineButton onClick={() => window.open('tel:905-555-0123')}>
                {/* MANUAL TODO: replace (905) 555-0123 with real phone number */}
                Call Now
              </OutlineButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  // ─── SERVICES ──────────────────────────────────────────────────────────────
  const renderServices = () => (
    <section className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="max-w-2xl mb-16">
          <Label>Our Capabilities</Label>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mt-3 mb-6 text-[#0F1720]">
            Accounting services built around clarity, compliance, and growth
          </h1>
          <p className="text-[#4A5A50] text-lg leading-relaxed">
            Whether you need personal tax support, business accounting, bookkeeping, or financial guidance, EMAS offers practical services designed to keep you organized and confident.
          </p>
        </div>

        {/* Services — two-column ledger rows */}
        <div className="grid md:grid-cols-2 gap-x-16 border-t border-slate-200">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="py-10 border-b border-slate-100">
              {/* Olive tick mark instead of icon circle */}
              <div className="w-6 h-px bg-[#C2C785] mb-4" />
              <h3 className="text-xl font-semibold text-[#0F1720] mb-3 tracking-tight">{service.title}</h3>
              <p className="text-[#4A5A50] leading-relaxed mb-6 text-[15px]">{service.description}</p>
              <button
                onClick={() => setCurrentPage('contact')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#3B6B52] hover:gap-3 transition-all"
              >
                Book a Consultation <ArrowRight size={12} />
              </button>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div className="mt-16 p-10 bg-[#1F3E2F] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-lg font-semibold mb-1">Not sure which service fits your needs?</p>
            <p className="text-slate-400 text-sm">Our initial consultation is designed to understand your unique situation.</p>
          </div>
          <PrimaryButton onClick={() => setCurrentPage('contact')} className="shrink-0">
            Contact Our Firm
          </PrimaryButton>
        </div>
      </div>
    </section>
  );

  // ─── ABOUT ─────────────────────────────────────────────────────────────────
  const renderAbout = () => (
    <section className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Intro */}
        <div className="max-w-3xl mb-20">
          <Label>About EMAS</Label>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mt-3 mb-6 text-[#0F1720]">
            An accountant who actually knows your file.
          </h1>
          <p className="text-[#4A5A50] text-lg leading-relaxed">
            EMAS serves clients who are tired of being a case number. We keep client rosters small enough that the person who filed your return last year is the same person you'll talk to this year.
          </p>
        </div>

        {/* Our Story + visual — items-start so image card doesn't stretch */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20 items-start">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight mb-6 text-[#0F1720]">Our Story</h2>
            <div className="space-y-5 text-[#4A5A50] leading-relaxed">
              <p>
                EMAS was founded in Vaughan on a simple frustration with how accounting usually works: too many firms treat clients as files to process rather than people to serve. We built EMAS to work the other way around.
              </p>
              <p>
                Our approach is deeply personal. We don't just see a spreadsheet; we see the family estate being managed, the small business owner looking for a clear path to growth, or the professional navigating complex tax laws.
              </p>
              <p>
                The goal is not just filing paperwork, but creating lasting financial clarity that allows our clients to focus on what they do best.
              </p>
            </div>
          </div>

          {/* About visual — compact content card, no repeating texture */}
          {/* TODO: replace with Higgsfield-generated ledger image once URL confirmed */}
          <div className="relative overflow-hidden bg-[#1F3E2F]">
            <img
              src="/about-ledger.jpg"
              alt=""
              aria-hidden="true"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1F3E2F]/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="text-6xl font-semibold text-[#C2C785] leading-none mb-2">15+</div>
              <p className="text-slate-300 text-sm">Years of dedicated service in Ontario</p>
            </div>
          </div>
        </div>

        {/* What sets EMAS apart — left-aligned, reduced gap */}
        <div className="mb-20">
          <h2 className="text-2xl font-semibold tracking-tight mb-10 text-[#0F1720]">What sets EMAS apart</h2>
          <div className="grid md:grid-cols-4 gap-0 border-t border-slate-200">
            {[
              { title: 'Personal Service', desc: 'You are never just a file number. We know our clients by name.' },
              { title: 'Practical Advice', desc: 'No jargon. Just clear, actionable guidance you can actually use.' },
              { title: 'Consistent Accuracy', desc: 'A commitment to precision that ensures peace of mind with the CRA.' },
              { title: 'Long-term Trust', desc: 'Many of our clients have been with us since our very first year.' },
            ].map((pillar, idx) => (
              <div key={idx} className="p-8 border-b md:border-b-0 md:border-r border-slate-200 last:border-r-0">
                <div className="w-6 h-px bg-[#C2C785] mb-5" />
                <h4 className="font-semibold text-[#0F1720] text-sm mb-3">{pillar.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why clients stay */}
        <div className="bg-[#F5F6F0] p-12 flex flex-col md:flex-row md:items-center gap-10">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold tracking-tight mb-4 text-[#0F1720]">Why clients stay</h2>
            <p className="text-[#4A5A50] leading-relaxed">
              Our clients appreciate our responsiveness and the calm guidance we provide during high-stakes financial moments. We believe in building professional relationships that continue year after year.
            </p>
          </div>
          <PrimaryButton onClick={() => setCurrentPage('contact')} className="shrink-0">
            Book a Consultation
          </PrimaryButton>
        </div>
      </div>
    </section>
  );

  // ─── FAQ ───────────────────────────────────────────────────────────────────
  const renderFAQ = () => (
    <section className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <Label>Support Center</Label>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mt-3 mb-4 text-[#0F1720]">
          Frequently Asked Questions
        </h1>
        <p className="text-[#4A5A50] text-lg mb-12">
          Common questions about tax deadlines, CRA compliance, and our accounting services.
        </p>

        <div>
          {FAQS.map((faq, idx) => (
            <div key={idx} className="border-t border-slate-200">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex justify-between items-center text-left py-5 gap-6"
              >
                <span className={cn(
                  'font-semibold text-[15px] transition-colors',
                  activeFaq === idx ? 'text-[#1F3E2F]' : 'text-[#0F1720]'
                )}>
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className={cn(
                    'shrink-0 transition-all duration-200',
                    activeFaq === idx ? 'rotate-180 text-[#C2C785]' : 'text-slate-400'
                  )}
                />
              </button>
              {activeFaq === idx && (
                <div className="pb-6 pr-10">
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
          <div className="border-t border-slate-200" />
        </div>

        <div className="mt-12 p-8 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-[#0F1720] text-sm mb-1">Still have questions?</p>
            <p className="text-slate-500 text-sm">Our team is ready to provide specific answers for your situation.</p>
          </div>
          <button
            onClick={() => setCurrentPage('contact')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B6B52] shrink-0 hover:gap-3 transition-all"
          >
            Get in Touch <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );

  // ─── CONTACT ───────────────────────────────────────────────────────────────
  const renderContact = () => (
    <section className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="max-w-2xl mb-16">
          <Label>Get in Touch</Label>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mt-3 mb-4 text-[#0F1720]">
            How can we help you?
          </h1>
          <p className="text-[#4A5A50] text-lg leading-relaxed">
            Whether you are ready to book a consultation or simply have a question, EMAS is here to help. Our firm is dedicated to prompt, professional responses.
          </p>
        </div>

        {/* Two-column grid: info + form */}
        <div className="grid md:grid-cols-5 gap-16 mb-12">
          {/* Contact info */}
          <div className="md:col-span-2">
            <div className="space-y-8">
              {[
                {
                  icon: <Phone size={18} />,
                  label: 'Phone',
                  /* MANUAL TODO: replace (905) 555-0123 with real phone number */
                  value: '(905) 555-0123',
                },
                {
                  icon: <Mail size={18} />,
                  label: 'Email',
                  /* MANUAL TODO: replace info@emasaccountants.ca with real email */
                  value: 'info@emasaccountants.ca',
                },
                {
                  icon: <MapPin size={18} />,
                  label: 'Office',
                  /* MANUAL TODO: replace postal code L4K 4M3 with real postal code */
                  value: 'Vaughan, Ontario\nL4K 4M3',
                },
                {
                  icon: <Clock size={18} />,
                  label: 'Hours',
                  value: 'Monday – Friday\n9:00 AM – 5:00 PM',
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-9 h-9 border border-slate-200 flex items-center justify-center text-[#3B6B52] shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-0.5">{item.label}</p>
                    <p className="text-sm text-[#0F1720] leading-relaxed whitespace-pre-line">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-slate-100">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Response Guarantee</p>
              <p className="text-sm text-slate-600 leading-relaxed italic">
                "We aim to respond to all inquiries within one business day."
              </p>
            </div>
          </div>

          {/* Contact form — flat, no heavy shadow */}
          <div className="md:col-span-3">
            <div className="border border-slate-200 p-8 md:p-10">
              <form className="space-y-5" onSubmit={e => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 block mb-2">Full Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-[#F5F6F0] border border-transparent text-sm focus:border-[#3B6B52] focus:bg-white outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 block mb-2">Email Address</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-[#F5F6F0] border border-transparent text-sm focus:border-[#3B6B52] focus:bg-white outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 block mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-[#F5F6F0] border border-transparent text-sm focus:border-[#3B6B52] focus:bg-white outline-none transition-all"
                    placeholder="(905) 555-0000"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 block mb-2">Message</label>
                  <textarea
                    className="w-full px-4 py-3 bg-[#F5F6F0] border border-transparent text-sm focus:border-[#3B6B52] focus:bg-white outline-none transition-all min-h-[140px]"
                    placeholder="How can we help you today?"
                  />
                </div>
                <PrimaryButton className="w-full justify-center">
                  Book a Consultation
                </PrimaryButton>
              </form>
            </div>
          </div>
        </div>

        {/* Map — full width, properly contained */}
        <div className="border border-slate-200 overflow-hidden">
          <iframe
            title="EMAS Office Location — Vaughan, Ontario"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d46075.87268822946!2d-79.56200715!3d43.83711985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b2a1d7eba3b8b%3A0x4ba77c25e8a19c1!2sVaughan%2C%20ON!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
            width="100%"
            height="320"
            style={{ border: 0, display: 'block' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );

  // ─── SHELL ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-white text-[#0F1720]" style={{ fontFamily: 'var(--font-body)' }}>
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#1F3E2F]/95 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo — use mark crop on dark bg; the green square blends, olive E + white MAS remain visible */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => setCurrentPage('home')}
          >
            <img src="/emas_mark.png" alt="EMAS" className="h-9 w-auto" />
            <div>
              <span className="text-white font-semibold text-base tracking-tight block leading-none">EMAS</span>
              <span className="text-white/40 text-[9px] uppercase tracking-[0.15em]">Management Accountants</span>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <button
                key={link.page}
                onClick={() => setCurrentPage(link.page)}
                className={cn(
                  'text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors pb-0.5',
                  currentPage === link.page
                    ? 'text-[#C2C785] border-b border-[#C2C785]'
                    : 'text-white/70 hover:text-white'
                )}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-6">
            {/* MANUAL TODO: replace (905) 555-0123 with real phone number */}
            <a href="tel:905-555-0123" className="text-white/80 text-sm font-medium hover:text-white transition-colors flex items-center gap-2">
              <Phone size={14} /> (905) 555-0123
            </a>
            <PrimaryButton onClick={() => setCurrentPage('contact')} className="py-2 px-5 text-[11px] uppercase tracking-widest">
              Book Consultation
            </PrimaryButton>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#1F3E2F] flex flex-col p-8">
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-3">
              <img src="/emas_mark.png" alt="EMAS" className="h-8 w-auto" />
              <span className="text-white font-semibold text-base tracking-tight">EMAS</span>
            </div>
            <button className="text-white" onClick={() => setIsMenuOpen(false)}>
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-col gap-6 flex-1">
            {NAV_LINKS.map(link => (
              <button
                key={link.page}
                onClick={() => { setCurrentPage(link.page); setIsMenuOpen(false); }}
                className={cn(
                  'text-2xl font-semibold tracking-tight text-left transition-colors',
                  currentPage === link.page ? 'text-[#C2C785]' : 'text-white'
                )}
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="space-y-4 mt-auto">
            {/* MANUAL TODO: replace (905) 555-0123 with real phone number */}
            <a href="tel:905-555-0123" className="text-white font-semibold flex items-center gap-3">
              <Phone size={18} /> (905) 555-0123
            </a>
            <PrimaryButton className="w-full justify-center" onClick={() => { setCurrentPage('contact'); setIsMenuOpen(false); }}>
              Book a Consultation
            </PrimaryButton>
          </div>
        </div>
      )}

      {/* PAGE CONTENT */}
      <main className="min-h-screen">
        {currentPage === 'home' && renderHome()}
        {currentPage === 'services' && renderServices()}
        {currentPage === 'about' && renderAbout()}
        {currentPage === 'faq' && renderFAQ()}
        {currentPage === 'contact' && renderContact()}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#1F3E2F] text-white pt-16 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-12 pb-12 border-b border-white/10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <img src="/emas_mark.png" alt="EMAS" className="h-8 w-auto" />
                <span className="text-white font-semibold text-base tracking-tight">EMAS</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Accounting for people who want a straight answer — based in Vaughan, working across Ontario.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <p className="text-[#C2C785] text-[10px] font-semibold uppercase tracking-[0.15em] mb-5">Navigation</p>
              <ul className="space-y-3">
                {NAV_LINKS.map(link => (
                  <li key={link.page}>
                    <button onClick={() => setCurrentPage(link.page)} className="text-slate-400 text-sm hover:text-white transition-colors">
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <p className="text-[#C2C785] text-[10px] font-semibold uppercase tracking-[0.15em] mb-5">Services</p>
              <ul className="space-y-3">
                {SERVICES.slice(0, 5).map((service, idx) => (
                  <li key={idx}>
                    <button onClick={() => setCurrentPage('services')} className="text-slate-400 text-sm hover:text-white transition-colors text-left">
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[#C2C785] text-[10px] font-semibold uppercase tracking-[0.15em] mb-5">Contact</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-slate-400 text-sm">
                  <MapPin size={13} className="shrink-0 mt-0.5" /> Vaughan, Ontario, Canada
                </li>
                <li className="flex items-start gap-2 text-slate-400 text-sm">
                  <Phone size={13} className="shrink-0 mt-0.5" />
                  {/* MANUAL TODO: replace (905) 555-0123 with real phone number */}
                  (905) 555-0123
                </li>
                <li className="flex items-start gap-2 text-slate-400 text-sm">
                  <Mail size={13} className="shrink-0 mt-0.5" />
                  {/* MANUAL TODO: replace info@emasaccountants.ca with real email */}
                  info@emasaccountants.ca
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-300 text-xs">
              © {new Date().getFullYear()} EMAS Management Accountants Inc. All Rights Reserved.
            </p>
            <div className="flex gap-6 text-slate-300 text-xs">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
