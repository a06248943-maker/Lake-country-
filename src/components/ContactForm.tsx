import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Request Engineering Estimate',
    message: ''
  });

  const [isSent, setIsSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setIsSent(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Request Engineering Estimate',
        message: ''
      });
      // automatically dismiss after 4 seconds
      setTimeout(() => setIsSent(false), 4500);
    }, 1000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Contact Quick Info Column */}
      <div className="lg:col-span-5 bg-navy-deep text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden">
        
        <div className="space-y-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-orange-400 font-bold">Contact Hub</span>
            <h3 className="text-2xl font-bold text-white mt-1">Get in Touch Directly</h3>
            <p className="text-xs text-slate-300 mt-2 font-inter leading-relaxed">
              Serving the entire Okanagan Valley with commercial and industrial heating, ventilation, air conditioning, and process chilling expertise.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="p-2.5 bg-white/5 rounded-lg text-orange-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-xs sm:text-sm">
                <p className="font-bold text-white">Central Operations Address</p>
                <p className="text-slate-300 font-inter mt-0.5">720 Commonwealth Rd #73</p>
                <p className="text-slate-300 font-inter">Kelowna, BC V4V 1R7, Canada</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-2.5 bg-white/5 rounded-lg text-orange-400 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-xs sm:text-sm">
                <p className="font-bold text-white">Okanagan Dispatch Hotline</p>
                <a 
                  href="tel:+17784804328" 
                  className="font-mono text-orange-400 font-bold hover:underline block mt-0.5"
                  id="contact-phone-link"
                >
                  +1 (778) 480-4328
                </a>
                <p className="text-xs text-slate-400 mt-0.5 font-inter">Emergency dispatch available for active contracts.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-2.5 bg-white/5 rounded-lg text-orange-400 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-xs sm:text-sm">
                <p className="font-bold text-white">Operational Enquiries</p>
                <a 
                  href="mailto:info@lakecountryhvac.com" 
                  className="text-slate-300 font-inter hover:text-white hover:underline block mt-0.5"
                  id="contact-email-link"
                >
                  info@lakecountryhvac.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white/5 rounded-xl border border-white/5">
          <p className="text-xs text-slate-300 font-bold flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-orange-400" />
            Standard Business Hours
          </p>
          <div className="text-[11px] text-slate-400 space-y-1 font-inter">
            <div className="flex justify-between">
              <span>Monday - Friday:</span>
              <span className="text-white">8:00 AM – 5:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span>Saturday - Sunday:</span>
              <span className="text-rose-400 font-semibold uppercase">Closed</span>
            </div>
          </div>
        </div>

      </div>

      {/* Main message intake form */}
      <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-2">Request an Upfront Consultation</h3>
        <p className="text-xs text-slate-500 mb-6 leading-relaxed">Fill out the brief scope below. A regional estimator will respond within 4 business hours to request files or book site visits.</p>

        {isSent && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-xl flex gap-3.5 items-center animate-fade-in-down" id="contact-success-toast">
            <CheckCircle className="w-5 h-5 shrink-0 text-emerald-500" />
            <div className="text-xs">
              <p className="font-bold">Consultation Message Dispatched!</p>
              <p className="text-emerald-700/90 font-inter">Thank you. We have saved your estimate inquiry under catalog reference.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Representative Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Liam Thompson"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35"
                id="contact-name"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Business Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="liam@yourcompany.ca"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35"
                id="contact-email"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Callback Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (250) ___-____"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35"
                id="contact-phone"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Inquiry Purpose *</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35"
                id="contact-subject"
              >
                <option value="Request Engineering Estimate">Request Engineering Estimate</option>
                <option value="Preventative Program Inquiries">Preventative Program Inquiries</option>
                <option value="Equipment Repair Appointment">Equipment Repair Appointment</option>
                <option value="General Mechanical Discussion">General Mechanical Discussion</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Outline of Building Scope / Components Needed *</label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Provide building square footage, current systems failing, specific timeline requirements, or standard goals..."
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35 resize-none"
              id="contact-message"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-orange-accent hover:bg-orange-accent-hover disabled:bg-slate-300 text-white font-semibold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            id="contact-submit-btn"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Transmitting Scope Details...
              </>
            ) : (
              <>
                Submit Consultation Request
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
