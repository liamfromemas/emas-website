import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, ChevronRight, Menu, X, CheckCircle2, ArrowRight, ShieldCheck, Clock, UserCheck, TrendingUp, FileText, Briefcase, Users, Search, ChevronDown, Plus, Minus, MessageSquare, Globe } from 'lucide-react';
import { cn } from '../../lib/utils';

// --- Types ---
type Page = 'home' | 'services' | 'about' | 'faq' | 'contact';
interface NavLink {
  label: string;
  page: Page;
}
interface ServiceCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}
interface FAQItem {
  question: string;
  answer: string;
}

// --- Constants & Data ---
const NAV_LINKS: NavLink[] = [{
  label: 'Home',
  page: 'home'
}, {
  label: 'Services',
  page: 'services'
}, {
  label: 'About',
  page: 'about'
}, {
  label: 'FAQ',
  page: 'faq'
}, {
  label: 'Contact',
  page: 'contact'
}];
const SERVICES: ServiceCard[] = [{
  title: 'Personal Accounting',
  description: 'Support with personal tax returns, CRA-related paperwork, slips, deductions, and year-round guidance.',
  icon: <UserCheck className="w-6 h-6" />
}, {
  title: 'Corporate Accounting',
  description: 'Reliable support for incorporated businesses, ongoing compliance, bookkeeping coordination, and financial organization.',
  icon: <Briefcase className="w-6 h-6" />
}, {
  title: 'Trust & Estate Services',
  description: 'Guidance for estates, trust-related accounting matters, and family financial transitions handled with care and accuracy.',
  icon: <ShieldCheck className="w-6 h-6" />
}, {
  title: 'Consulting Services',
  description: 'Practical accounting insight for financial decisions, business structure questions, reporting needs, and planning support.',
  icon: <MessageSquare className="w-6 h-6" />
}, {
  title: 'Business Financing',
  description: 'Support preparing financial information and documentation for lending, financing discussions, and growth opportunities.',
  icon: <TrendingUp className="w-6 h-6" />
}, {
  title: 'Cryptocurrency Services',
  description: 'Help navigating crypto-related accounting and tax reporting with careful documentation and practical financial clarity.',
  icon: <Globe className="w-6 h-6" />
}];
const FAQS: FAQItem[] = [{
  question: "When is the tax filing deadline in Canada?",
  answer: "For most individuals, the deadline is April 30th. For self-employed individuals, the deadline is June 15th, though any taxes owed must still be paid by April 30th."
}, {
  question: "What happens if I file late?",
  answer: "CRA applies a late-filing penalty of 5% of your balance owing, plus 1% for each full month your return is late, to a maximum of 12 months."
}, {
  question: "Can you help with CRA correspondence?",
  answer: "Yes, we represent clients in dealings with the CRA, including responding to inquiries, audits, and processing requests to ensure accurate representation."
}, {
  question: "Do you work with incorporated businesses?",
  answer: "Absolutely. We specialize in corporate accounting, financial statement preparation, and tax compliance for small to medium-sized incorporated entities."
}, {
  question: "Can you help with bookkeeping?",
  answer: "We offer bookkeeping coordination and support to ensure your records are maintained accurately for both operational management and tax compliance."
}, {
  question: "Do you offer support for trusts and estates?",
  answer: "Yes, we provide specialized accounting services for trust reporting and estate settlements, helping executors navigate complex financial requirements."
}, {
  question: "Can you assist with business financing documents?",
  answer: "We help prepare the necessary financial statements and documentation required by banks and lenders to support your business financing applications."
}, {
  question: "Do you work with cryptocurrency reporting?",
  answer: "Yes, we stay current with CRA guidelines on digital assets and assist clients in accurately reporting their cryptocurrency transactions and holdings."
}];

// --- Sub-components ---

const SectionTitle = ({
  children,
  subtitle,
  light = false
}: {
  children: React.ReactNode;
  subtitle?: string;
  light?: boolean;
}) => <div className="mb-12">
    {subtitle && <span className={cn("text-sm font-semibold uppercase tracking-wider mb-2 block", light ? "text-slate-400" : "text-[#3B6B52]")}>
        {subtitle}
      </span>}
    <h2 className={cn("text-3xl md:text-4xl font-bold leading-tight", light ? "text-white" : "text-[#0F1720]")}>
      {children}
    </h2>
  </div>;

const Button = ({
  children,
  variant = 'primary',
  className,
  onClick
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
}) => {
  const baseStyles = "px-6 py-3 font-semibold rounded-sm transition-all duration-200 text-sm md:text-base inline-flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-[#3B6B52] text-white hover:bg-[#4C7D62] shadow-lg",
    secondary: "bg-white text-[#0F1720] hover:bg-slate-50 border border-slate-200 shadow-sm",
    outline: "border border-white/20 text-white hover:bg-white/10"
  };
  return <button onClick={onClick} className={cn(baseStyles, variants[variant], className)}>
      {children}
    </button>;
};

// @component: EmasWebsite
export const EmasWebsite = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderHome = () => <>
      {/* Hero Section */}
      <section className="bg-[#1F3E2F] text-white pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,107,82,0.15),transparent_50%)]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="w-full md:w-1/2">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Accounting clarity for individuals, families, and growing businesses.
              </h1>
              {/* FIX 3: raised from text-slate-400 to text-[#D8DED2] for legibility on dark green */}
              <p className="text-[#D8DED2] text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
                EMAS Management Accountants provides trusted tax, bookkeeping, compliance, and financial guidance built on precision, practical advice, and long-term client relationships in Vaughan.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => setCurrentPage('contact')}>Book a Consultation</Button>
                <Button variant="outline" onClick={() => window.open('tel:905-555-0123')}>Call Now</Button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="w-full md:w-1/2">
              {/* FIX 1: replaced repeating checkerboard pattern with intentional SVG line-chart graphic */}
              {/* TODO: replace with real photography when available */}
              <div className="relative bg-[#1F3E2F] rounded-sm overflow-hidden border border-white/10 shadow-2xl min-h-[360px] md:min-h-[440px] flex flex-col justify-end">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 440" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  {/* Grid lines */}
                  <line x1="0" y1="380" x2="400" y2="380" stroke="#C2C785" strokeWidth="0.5" opacity="0.12"/>
                  <line x1="0" y1="305" x2="400" y2="305" stroke="#C2C785" strokeWidth="0.5" opacity="0.12"/>
                  <line x1="0" y1="230" x2="400" y2="230" stroke="#C2C785" strokeWidth="0.5" opacity="0.12"/>
                  <line x1="0" y1="155" x2="400" y2="155" stroke="#C2C785" strokeWidth="0.5" opacity="0.12"/>
                  <line x1="0" y1="80" x2="400" y2="80" stroke="#C2C785" strokeWidth="0.5" opacity="0.12"/>
                  {/* Primary trend line */}
                  <path d="M 30 360 L 100 310 L 170 328 L 240 250 L 300 195 L 360 130 L 400 100" stroke="#C2C785" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.22"/>
                  {/* Secondary shadow line */}
                  <path d="M 30 390 L 100 350 L 170 365 L 240 295 L 300 240 L 360 178 L 400 150" stroke="#C2C785" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.1"/>
                  {/* Data points */}
                  <circle cx="240" cy="250" r="4" fill="none" stroke="#C2C785" strokeWidth="1.5" opacity="0.35"/>
                  <circle cx="300" cy="195" r="4" fill="none" stroke="#C2C785" strokeWidth="1.5" opacity="0.35"/>
                  <circle cx="360" cy="130" r="5" fill="#C2C785" opacity="0.28"/>
                </svg>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F3E2F]/95 via-[#1F3E2F]/40 to-transparent" />
                <div className="relative z-10 p-8 md:p-10">
                  <div className="p-6 bg-white/5 backdrop-blur-md border border-white/10 border-l-2 border-l-[#C2C785] rounded-sm">
                    <p className="text-slate-300 italic">"Precision is the foundation of financial clarity."</p>
                    <p className="text-sm font-semibold mt-2 text-[#D8DED2]">— The EMAS Commitment</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <SectionTitle subtitle="About the Firm">
              A firm built on trust, precision, and practical advice
            </SectionTitle>
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <p className="text-[#0F1720] text-lg leading-relaxed mb-6">
                  At EMAS, we understand that accounting is more than just numbers on a balance sheet. It's about providing the clarity you need to move forward with confidence.
                </p>
                {/* FIX 3: raised from text-slate-500 to text-[#4A5A50] — matches weight of first paragraph */}
                <p className="text-[#4A5A50] leading-relaxed mb-8">
                  Whether you are an individual navigating personal tax seasons or a growing business in Vaughan seeking strategic financial coordination, our approach remains the same: personal, dependable, and meticulously detailed.
                </p>
                <button onClick={() => setCurrentPage('about')} className="group inline-flex items-center text-[#3B6B52] font-semibold hover:gap-3 gap-2 transition-all">
                  Learn more about our approach <ArrowRight size={18} />
                </button>
              </div>
              <div className="bg-[#F5F6F0] p-10 border border-slate-100 relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#3B6B52]/10 rounded-full flex items-center justify-center text-[#3B6B52]">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4">Why Vaughan chooses EMAS</h3>
                <ul className="space-y-4">
                  <li className="flex gap-3 items-start text-sm">
                    <CheckCircle2 className="text-[#3B6B52] shrink-0 mt-0.5" size={16} />
                    <span>Dedicated local expertise for Ontario residents</span>
                  </li>
                  <li className="flex gap-3 items-start text-sm">
                    <CheckCircle2 className="text-[#3B6B52] shrink-0 mt-0.5" size={16} />
                    <span>Direct partner communication, no hand-offs</span>
                  </li>
                  <li className="flex gap-3 items-start text-sm">
                    <CheckCircle2 className="text-[#3B6B52] shrink-0 mt-0.5" size={16} />
                    <span>Comprehensive coverage from bookkeeping to CRA support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-[#F5F6F0]">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <SectionTitle subtitle="Our Expertise">Comprehensive Accounting Solutions</SectionTitle>
            <Button variant="secondary" onClick={() => setCurrentPage('services')} className="hidden md:flex">View All Services</Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => <motion.div key={idx} whileHover={{ y: -5 }} className="bg-white p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                <div className="w-14 h-14 bg-[#3B6B52]/5 flex items-center justify-center text-[#3B6B52] mb-6 group-hover:bg-[#3B6B52] group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-500 mb-6 text-sm leading-relaxed">{service.description}</p>
                <button onClick={() => setCurrentPage('services')} className="text-xs font-bold uppercase tracking-widest text-[#3B6B52] hover:text-[#0F1720] transition-colors">
                  Learn More
                </button>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Why Clients Choose — two-column list + pull-quote */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
            <div>
              <SectionTitle subtitle="Why EMAS">What our clients count on</SectionTitle>
              <ul className="space-y-8">
                {[{
                  title: "Precise and Dependable",
                  desc: "Meticulous attention to detail in every calculation and filing."
                }, {
                  title: "Clear Communication",
                  desc: "Complex financial matters explained in plain, actionable language."
                }, {
                  title: "Long-term Relationships",
                  desc: "A firm that grows with you, understanding your history and goals."
                }, {
                  title: "Practical Guidance",
                  desc: "Beyond data entry — providing insights for real-world decisions."
                }].map((pillar, idx) => <li key={idx} className="flex gap-5 items-start">
                    <div className="w-1 self-stretch bg-[#3B6B52] rounded-full shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-[#0F1720] mb-1">{pillar.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{pillar.desc}</p>
                    </div>
                  </li>)}
              </ul>
            </div>
            <div className="bg-[#1F3E2F] text-white p-12 rounded-sm relative">
              <div className="absolute top-8 left-8 text-[#C2C785] text-6xl leading-none font-serif opacity-40 select-none">"</div>
              <blockquote className="relative z-10 text-lg leading-relaxed text-slate-200 italic mb-8">
                High-quality accounting should be accessible, transparent, and built on a genuine understanding of each client's situation — not a one-size-fits-all checklist.
              </blockquote>
              <div className="border-t border-white/10 pt-6">
                <p className="text-sm font-semibold text-white">EMAS Management Accountants</p>
                <p className="text-xs text-slate-400 mt-1">Vaughan, Ontario</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 max-w-4xl">
          <SectionTitle subtitle="Information">Frequently asked questions</SectionTitle>
          <div className="space-y-4">
            {FAQS.slice(0, 4).map((faq, idx) => <div key={idx} className="border-b border-slate-100 pb-4">
                <button onClick={() => setActiveFaq(activeFaq === idx ? null : idx)} className="w-full flex justify-between items-center text-left py-4 hover:text-[#3B6B52] transition-colors">
                  <span className="font-semibold text-lg">{faq.question}</span>
                  {activeFaq === idx
                    ? <Minus size={20} className="text-[#C2C785]" />
                    : <Plus size={20} />}
                </button>
                <AnimatePresence>
                  {activeFaq === idx && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="text-slate-500 py-2 leading-relaxed">{faq.answer}</p>
                    </motion.div>}
                </AnimatePresence>
              </div>)}
          </div>
          <div className="mt-12 text-center">
            <Button variant="secondary" onClick={() => setCurrentPage('faq')}>See All FAQs</Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-[#1F3E2F] text-white">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to simplify your accounting?</h2>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
            Book a consultation to discuss your needs, ask questions, and get clear next steps from our experienced team in Vaughan.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button onClick={() => setCurrentPage('contact')}>Book a Consultation</Button>
            <Button variant="outline" onClick={() => window.open('tel:905-555-0123')}>Call Now</Button>
          </div>
        </div>
      </section>
    </>;

  const renderServices = () => <section className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        {/* FIX 6: tightened intro-to-cards gap from mb-20 to mb-10 */}
        <div className="max-w-3xl mb-10">
          <SectionTitle subtitle="Our Capabilities">Accounting services built around clarity, compliance, and growth</SectionTitle>
          <p className="text-slate-500 text-lg leading-relaxed">
            Whether you need personal tax support, business accounting, bookkeeping, or financial guidance, EMAS offers practical services designed to keep you organized and confident.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
          {SERVICES.map((service, idx) => <div key={idx} className="border-l-4 border-[#3B6B52] pl-8 py-4 hover:bg-slate-50 transition-colors">
              <div className="text-[#3B6B52] mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-6">{service.description}</p>
              <Button variant="secondary" onClick={() => setCurrentPage('contact')} className="text-sm px-4 py-2">Book a Consultation</Button>
            </div>)}
        </div>

        <div className="mt-32 p-12 bg-[#2A4A38] text-white text-center rounded-sm">
          <h3 className="text-2xl font-bold mb-4">Not sure which service fits your needs?</h3>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">Our initial consultation is designed to understand your unique situation and recommend the right path forward.</p>
          <Button onClick={() => setCurrentPage('contact')}>Contact Our Firm</Button>
        </div>
      </div>
    </section>;

  const renderAbout = () => <section className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-16">
          <SectionTitle subtitle="About EMAS">Trusted accounting support built on relationships, detail, and experience</SectionTitle>
          <p className="text-slate-500 text-xl leading-relaxed">
            EMAS Management Accountants serves clients who value clarity, dependability, and practical financial guidance. We focus on building long-term relationships and helping clients make informed decisions with confidence.
          </p>
        </div>

        {/* FIX 7: reduced mb-32→mb-16 and items-center→items-start so stat card doesn't stretch */}
        <div className="grid md:grid-cols-2 gap-16 mb-16 items-start">
          <div>
            <h3 className="text-3xl font-bold mb-8">Our Story</h3>
            <div className="space-y-6 text-slate-600 leading-relaxed">
              <p>
                Founded as an established firm in Vaughan, EMAS has always operated with a simple principle: high-quality accounting should be accessible and transparent.
              </p>
              <p>
                Our approach is deeply personal. We don't just see a spreadsheet; we see the family estate being managed, the small business owner looking for a clear path to growth, or the professional navigating complex tax laws.
              </p>
              <p>
                The goal is not just filing paperwork, but creating lasting financial clarity that allows our clients to focus on what they do best.
              </p>
            </div>
          </div>
          {/* FIX 1: replaced aspect-square + repeating pattern with compact content card */}
          {/* TODO: replace with real photography when available */}
          <div className="bg-[#1F3E2F] border border-[#2A4A38] overflow-hidden p-10">
            <div className="text-8xl font-bold text-[#C2C785] mb-3 leading-none">15+</div>
            <p className="text-slate-300 text-lg mb-6">Years of dedicated service in Ontario</p>
            <div className="pt-6 border-t border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <CheckCircle2 size={14} className="text-[#C2C785] shrink-0" />
                <span>Personal &amp; corporate accounting</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <CheckCircle2 size={14} className="text-[#C2C785] shrink-0" />
                <span>Trusted by Vaughan families and businesses</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <CheckCircle2 size={14} className="text-[#C2C785] shrink-0" />
                <span>CRA compliance and estate support</span>
              </div>
            </div>
          </div>
        </div>

        {/* FIX 7: reduced mb-32→mb-16 and removed text-center to match left-aligned page convention */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold mb-10">What sets EMAS apart</h3>
          <div className="grid md:grid-cols-4 gap-8">
            {[{
            title: "Personal Service",
            desc: "You are never just a file number. We know our clients by name."
          }, {
            title: "Practical Advice",
            desc: "No jargon. Just clear, actionable guidance you can actually use."
          }, {
            title: "Consistent Accuracy",
            desc: "A commitment to precision that ensures peace of mind with the CRA."
          }, {
            title: "Long-term Trust",
            desc: "Many of our clients have been with us since our very first year."
          }].map((pillar, idx) => <div key={idx} className="p-8 border border-slate-100 bg-white shadow-sm">
                <div className="w-10 h-1 bg-[#C2C785] mb-6" />
                <h4 className="font-bold mb-4">{pillar.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{pillar.desc}</p>
              </div>)}
          </div>
        </div>

        <div className="text-center bg-[#F5F6F0] py-20 px-6">
          <h3 className="text-3xl font-bold mb-6">Why clients stay</h3>
          <p className="text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Our clients appreciate our responsiveness and the calm guidance we provide during high-stakes financial moments. We believe in building professional relationships that continue year after year.
          </p>
          <Button onClick={() => setCurrentPage('contact')}>Book a Consultation</Button>
        </div>
      </div>
    </section>;

  const renderFAQ = () => <section className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <SectionTitle subtitle="Support Center">Frequently Asked Questions</SectionTitle>
          <p className="text-slate-500 max-w-xl mx-auto">Find answers to common questions about tax deadlines, CRA compliance, and our professional accounting services.</p>
        </div>

        {/* FIX 3: row bg raised from #F5F6F0 to #F0F1E8 for more contrast against white page */}
        <div className="space-y-6">
          {FAQS.map((faq, idx) => <div key={idx} className="bg-[#F0F1E8] rounded-sm overflow-hidden">
              <button onClick={() => setActiveFaq(activeFaq === idx ? null : idx)} className="w-full flex justify-between items-center text-left p-6 transition-colors">
                <span className="font-bold text-lg md:text-xl text-[#0F1720]">{faq.question}</span>
                <div className={cn("transition-transform duration-200", activeFaq === idx ? "rotate-180" : "")}>
                  {/* FIX 3: chevron darkened from slate-400 to slate-600 for clarity against #F0F1E8 */}
                  <ChevronDown size={24} className={activeFaq === idx ? "text-[#C2C785]" : "text-slate-600"} />
                </div>
              </button>
              <AnimatePresence>
                {activeFaq === idx && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <div className="px-6 pb-8 text-slate-600 leading-relaxed border-t border-slate-200 pt-4 mt-2 mx-6">
                      {faq.answer}
                    </div>
                  </motion.div>}
              </AnimatePresence>
            </div>)}
        </div>

        <div className="mt-20 p-12 border-2 border-dashed border-slate-200 text-center">
          <h4 className="text-xl font-bold mb-2">Still have questions?</h4>
          <p className="text-slate-500 mb-6">Our team is ready to provide specific answers for your unique situation.</p>
          <Button variant="secondary" onClick={() => setCurrentPage('contact')}>Get in Touch</Button>
        </div>
      </div>
    </section>;

  const renderContact = () => <section className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <SectionTitle subtitle="Get in Touch">How can we help you?</SectionTitle>
          <p className="text-slate-500 text-lg">Whether you are ready to book a consultation or simply have a question, EMAS is here to help. Our firm is dedicated to prompt, professional responses.</p>
        </div>

        {/* FIX 5: map moved to full-width strip below; mb-12 added to grid so map has breathing room */}
        <div className="grid md:grid-cols-5 gap-16 mb-12">
          <div className="md:col-span-2">
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-[#3B6B52]/5 flex items-center justify-center text-[#3B6B52] shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone</h4>
                  {/* MANUAL TODO: replace (905) 555-0123 with real phone number */}
                  <p className="text-slate-500">(905) 555-0123</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-[#3B6B52]/5 flex items-center justify-center text-[#3B6B52] shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email</h4>
                  {/* MANUAL TODO: replace info@emasaccountants.ca with real email */}
                  <p className="text-slate-500">info@emasaccountants.ca</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-[#3B6B52]/5 flex items-center justify-center text-[#3B6B52] shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Office</h4>
                  {/* MANUAL TODO: replace postal code L4K 4M3 with real postal code */}
                  <p className="text-slate-500">Vaughan, Ontario<br />L4K 4M3</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-[#3B6B52]/5 flex items-center justify-center text-[#3B6B52] shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Hours</h4>
                  <p className="text-slate-500">Monday – Friday<br />9:00 AM – 5:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-[#F5F6F0] border border-slate-100">
              <p className="text-sm font-medium text-slate-500">Response Guarantee</p>
              <p className="text-slate-700 mt-2 italic">"We aim to respond to all inquiries within one business day. Your financial clarity is our priority."</p>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="bg-white p-8 md:p-12 border border-slate-200 shadow-xl">
              <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0F1720]">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-[#F5F6F0] border border-slate-200 rounded-sm focus:border-[#3B6B52] focus:ring-1 focus:ring-[#3B6B52] outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0F1720]">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 bg-[#F5F6F0] border border-slate-200 rounded-sm focus:border-[#3B6B52] focus:ring-1 focus:ring-[#3B6B52] outline-none transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#0F1720]">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 bg-[#F5F6F0] border border-slate-200 rounded-sm focus:border-[#3B6B52] focus:ring-1 focus:ring-[#3B6B52] outline-none transition-all" placeholder="(905) 555-0000" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#0F1720]">Message</label>
                  <textarea className="w-full px-4 py-3 bg-[#F5F6F0] border border-slate-200 rounded-sm focus:border-[#3B6B52] focus:ring-1 focus:ring-[#3B6B52] outline-none transition-all min-h-[150px]" placeholder="How can we help you today?"></textarea>
                </div>
                <Button className="w-full">Book a Consultation</Button>
              </form>
            </div>
          </div>
        </div>

        {/* FIX 4 + FIX 5: map as full-width strip, height raised to 320px so map content dominates chrome */}
        <div className="overflow-hidden rounded-sm border border-slate-200 shadow-sm">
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
    </section>;

  // @return
  return <div className="min-h-screen bg-white font-sans text-[#0F1720] selection:bg-[#3B6B52]/20">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#1F3E2F]/95 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setCurrentPage('home')}>
            <img src="/emas_logo.png" alt="EMAS logo" className="h-10 w-auto" />
            <div>
              <span className="text-white font-bold text-xl tracking-tight block leading-none">EMAS</span>
              <span className="text-slate-400 text-[10px] uppercase tracking-widest font-semibold">Management Accountants</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-10">
            {/* FIX 2: active state changed from text-[#3B6B52] (invisible on dark green) to text-[#C2C785] with underline */}
            {NAV_LINKS.map(link => <button key={link.page} onClick={() => setCurrentPage(link.page)} className={cn(
                "text-sm font-semibold uppercase tracking-wider transition-colors pb-0.5",
                currentPage === link.page
                  ? "text-[#C2C785] border-b border-[#C2C785]"
                  : "text-white/80 hover:text-white"
              )}>
                {link.label}
              </button>)}
          </nav>

          <div className="hidden md:flex items-center gap-8">
            {/* MANUAL TODO: replace (905) 555-0123 with real phone number */}
            <a href="tel:905-555-0123" className="text-white font-bold flex items-center gap-2 hover:text-[#C2C785] transition-colors">
              <Phone size={18} /> (905) 555-0123
            </a>
            <Button className="py-2.5 px-5" onClick={() => setCurrentPage('contact')}>Book Consultation</Button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="fixed inset-0 z-[60] bg-[#1F3E2F] p-8">
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-3">
                <img src="/emas_logo.png" alt="EMAS logo" className="h-8 w-auto" />
                <span className="text-white font-bold text-lg tracking-tight">EMAS</span>
              </div>
              <button className="text-white" onClick={() => setIsMenuOpen(false)}>
                <X size={28} />
              </button>
            </div>
            <nav className="flex flex-col gap-8">
              {/* FIX 2: mobile active state also updated to text-[#C2C785] */}
              {NAV_LINKS.map(link => <button key={link.page} onClick={() => {
            setCurrentPage(link.page);
            setIsMenuOpen(false);
          }} className={cn("text-2xl font-bold transition-colors text-left", currentPage === link.page ? "text-[#C2C785]" : "text-white")}>
                  {link.label}
                </button>)}
            </nav>
            <div className="mt-16 space-y-6">
              {/* MANUAL TODO: replace (905) 555-0123 with real phone number */}
              <a href="tel:905-555-0123" className="text-white text-xl font-bold flex items-center gap-3">
                <Phone size={24} /> (905) 555-0123
              </a>
              <Button className="w-full" onClick={() => {
            setCurrentPage('contact');
            setIsMenuOpen(false);
          }}>Book a Consultation</Button>
            </div>
          </motion.div>}
      </AnimatePresence>

      {/* Page Content */}
      <main className="min-h-screen">
        {currentPage === 'home' && renderHome()}
        {currentPage === 'services' && renderServices()}
        {currentPage === 'about' && renderAbout()}
        {currentPage === 'faq' && renderFAQ()}
        {currentPage === 'contact' && renderContact()}
      </main>

      {/* Footer */}
      {/* FIX 3: column headers raised to text-[#C2C785]; copyright row raised to text-slate-300 */}
      <footer className="bg-[#1F3E2F] text-white pt-20 pb-10 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <img src="/emas_logo.png" alt="EMAS logo" className="h-10 w-auto" />
                <span className="text-white font-bold text-xl tracking-tight">EMAS</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                A boutique accounting firm providing precision, dependability, and practical financial guidance for clients in Vaughan and throughout Ontario.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-8 h-8 bg-white/5 flex items-center justify-center hover:bg-[#3B6B52] transition-colors"><Globe size={16} /></a>
                <a href="#" className="w-8 h-8 bg-white/5 flex items-center justify-center hover:bg-[#3B6B52] transition-colors"><MessageSquare size={16} /></a>
              </div>
            </div>

            <div>
              <h5 className="font-bold mb-6 uppercase tracking-wider text-xs text-[#C2C785]">Navigation</h5>
              <ul className="space-y-4">
                {NAV_LINKS.map(link => <li key={link.page}>
                    <button onClick={() => setCurrentPage(link.page)} className="text-slate-400 text-sm hover:text-white transition-colors">
                      {link.label}
                    </button>
                  </li>)}
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-6 uppercase tracking-wider text-xs text-[#C2C785]">Services</h5>
              <ul className="space-y-4">
                {SERVICES.slice(0, 5).map((service, idx) => <li key={idx}>
                    <button onClick={() => setCurrentPage('services')} className="text-slate-400 text-sm hover:text-white transition-colors text-left">
                      {service.title}
                    </button>
                  </li>)}
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-6 uppercase tracking-wider text-xs text-[#C2C785]">Contact</h5>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-400 text-sm">
                  <MapPin size={16} className="shrink-0 mt-1" />
                  <span>Vaughan, Ontario, Canada</span>
                </li>
                <li className="flex items-start gap-3 text-slate-400 text-sm">
                  <Phone size={16} className="shrink-0 mt-1" />
                  {/* MANUAL TODO: replace (905) 555-0123 with real phone number */}
                  <span>(905) 555-0123</span>
                </li>
                <li className="flex items-start gap-3 text-slate-400 text-sm">
                  <Mail size={16} className="shrink-0 mt-1" />
                  {/* MANUAL TODO: replace info@emasaccountants.ca with real email */}
                  <span>info@emasaccountants.ca</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-300 text-xs">
              © {new Date().getFullYear()} EMAS Management Accountants Inc. All Rights Reserved.
            </p>
            <div className="flex gap-8 text-slate-300 text-xs uppercase tracking-widest font-semibold">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>;
};
