import React, { useState } from 'react';
import { FAQS } from '../data';
import { ChevronDown, HelpCircle, ShieldAlert } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      <div className="text-center max-w-xl mx-auto mb-8">
        <span className="text-xs text-orange-accent uppercase tracking-widest font-bold font-inter">FAQS & Expert Guidance</span>
        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mt-1.5">Common HVAC Engineering Questions</h3>
        <p className="text-sm text-slate-500 mt-2">Get quick insights into regional efficiency Step Codes, preventive repairs, and thermal system lifespans in Kelowna.</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3.5">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx}
              className="faq-item accordion-item faq-card bg-white border border-slate-200/60 shadow-sm"
              style={{ backgroundColor: '#ffffff' }}
            >
              <button
                onClick={() => toggleFAQ(idx)}
                className="faq-question accordion-header faq-title w-full text-left flex justify-between items-center gap-4 hover:bg-slate-50/50 cursor-pointer text-slate-800 focus:outline-none"
                id={`faq-btn-${idx}`}
                aria-expanded={isOpen}
              >
                <div className="flex gap-3 items-center">
                  <HelpCircle className="w-5 h-5 text-orange-accent shrink-0" />
                  <span className="font-bold text-slate-800 leading-snug">
                    {faq.question}
                  </span>
                </div>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-orange-accent' : ''}`} />
              </button>

              <div 
                className="faq-answer accordion-body faq-content text-slate-600 font-inter bg-slate-50/30 border-t border-slate-100"
                style={{ 
                  display: isOpen ? 'block' : 'none'
                }}
              >
                {faq.answer}
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 bg-orange-50/40 rounded-xl border border-orange-100/50 max-w-3xl mx-auto flex gap-3.5 items-start">
        <ShieldAlert className="w-5 h-5 text-orange-accent shrink-0 mt-0.5 animate-pulse" />
        <div className="text-xs text-slate-600 leading-relaxed">
          <strong>Need immediate high-priority air restoration or system diagnostics?</strong> If you have an active server room overheated or critical stock cooling collapse, call us directly at <a href="tel:+17784804328" className="text-navy-deep font-bold hover:underline">+1 (778) 480-4328</a> for priority contract dispatching.
        </div>
      </div>
    </div>
  );
}
