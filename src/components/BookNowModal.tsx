import React, { useState } from 'react';
import { X, Calendar, Clock, Phone, Mail, User, Briefcase, FileText, CheckCircle, AlertTriangle, HelpCircle } from 'lucide-react';

interface BookNowModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookNowModal({ isOpen, onClose }: BookNowModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    serviceType: 'Commercial HVAC Installation',
    date: '',
    timeSlot: 'Morning (8:00 AM - 12:00 PM)',
    details: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<{ code: string; date: string; time: string } | null>(null);
  const [dateWarning, setDateWarning] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedDateStr = e.target.value;
    setFormData({ ...formData, date: selectedDateStr });

    if (!selectedDateStr) {
      setDateWarning(null);
      return;
    }

    const dateObj = new Date(selectedDateStr + 'T00:00:00');
    const dayOfWeek = dateObj.getDay(); // 0 is Sunday, 6 is Saturday

    if (dayOfWeek === 0 || dayOfWeek === 6) {
      setDateWarning('We are closed on weekends (Saturday & Sunday). Please choose a weekday!');
    } else if (dayOfWeek === 1) {
      // Check if it is Monday (special note in user prompt about Victoria Day)
      setDateWarning('Note: Mondays include Victoria Day. Holiday hours might differ, but active response teams remain on duty!');
    } else {
      setDateWarning(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate an API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      const confCode = 'LC-' + Math.floor(100000 + Math.random() * 900000);
      setSuccessData({
        code: confCode,
        date: formData.date || 'Pending callback',
        time: formData.timeSlot
      });
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      company: '',
      phone: '',
      email: '',
      serviceType: 'Commercial HVAC Installation',
      date: '',
      timeSlot: 'Morning (8:00 AM - 12:00 PM)',
      details: ''
    });
    setDateWarning(null);
    setSuccessData(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => { resetForm(); onClose(); }}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden transform transition-all duration-300 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-navy-deep text-white px-6 py-4 flex justify-between items-center shrink-0">
          <div>
            <h3 className="text-lg font-bold">Book Premier HVAC Service</h3>
            <p className="text-xs text-slate-300">Lake Country Heating & AC Solutions</p>
          </div>
          <button 
            onClick={() => { resetForm(); onClose(); }}
            className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close booking modal"
            id="close-booking-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body with scrolling if needed */}
        <div className="p-6 overflow-y-auto flex-1">
          {successData ? (
            /* Success View */
            <div className="text-center py-6 space-y-5">
              <div className="mx-auto w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 animate-bounce">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-bold text-slate-900">Appointment Requested!</h4>
                <p className="text-sm text-slate-500">
                  Thank you, <span className="font-semibold text-slate-800">{formData.name}</span>. Our Kelowna dispatchers have reserved your slot.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 text-left text-sm max-w-md mx-auto space-y-2.5">
                <div className="flex justify-between border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500">Confirmation Ticket:</span>
                  <span className="font-mono font-bold text-orange-accent">{successData.code}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500">Service Category:</span>
                  <span className="font-medium text-slate-800">{formData.serviceType}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500">Requested Date:</span>
                  <span className="font-medium text-slate-800">{successData.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Window timeframe:</span>
                  <span className="font-medium text-slate-800">{successData.time}</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                An confirmation email has been dispatched to <span className="text-slate-600 font-medium">{formData.email}</span>. A technician will call 30 minutes before arrival.
              </p>

              <button
                onClick={() => { resetForm(); onClose(); }}
                className="px-6 py-2.5 bg-navy-deep hover:bg-slate-800 text-white text-sm font-semibold rounded-lg shadow-md transition-all cursor-pointer"
                id="close-booking-success-btn"
              >
                Return to Site
              </button>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Row 1: Contact Details */}
              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-orange-accent" />
                    Full Representative Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Douglas Miller"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35 focus:bg-white"
                    id="booking-name"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-orange-accent" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (778) ___ - ____"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35 focus:bg-white"
                      id="booking-phone"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-orange-accent" />
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="office@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35 focus:bg-white"
                      id="booking-email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-orange-accent" />
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Okanagan Winery"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35 focus:bg-white"
                      id="booking-company"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-orange-accent" />
                      System Specialty
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35 focus:bg-white"
                      id="booking-service-type"
                    >
                      <option value="Commercial HVAC Installation">Commercial HVAC Installation</option>
                      <option value="Industrial Process Cooling">Industrial Process Cooling</option>
                      <option value="Custom Air Flow Filtration">Custom Air Flow Filtration</option>
                      <option value="Preventative Service Agreement">Preventative Service Agreement</option>
                      <option value="Emergency Heating/Cooling Fix">Emergency Heating/Cooling Fix</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 2: Date & Time selector */}
              <div className="p-4 bg-orange-50/40 rounded-xl border border-orange-100/50 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-navy-deep" />
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.date}
                      onChange={handleDateChange}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35"
                      id="booking-date"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-navy-deep" />
                      Time Window *
                    </label>
                    <select
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35"
                      id="booking-timeslot"
                    >
                      <option value="Morning (8:00 AM - 12:00 PM)">Morning (8:00 AM - 12:00 PM)</option>
                      <option value="Afternoon (12:00 PM - 5:00 PM)">Afternoon (12:00 PM - 5:00 PM)</option>
                      <option value="Priority Booking (Exact Time Pending Phone Call)">Priority Booking (Exact Time Pending Call)</option>
                    </select>
                  </div>
                </div>

                {/* Date constraints alerts */}
                {dateWarning && (
                  <div className={`flex gap-2 items-start p-2.5 rounded-lg text-[11px] leading-snug ${
                    dateWarning.includes('closed') 
                      ? 'bg-rose-50 border border-rose-100 text-rose-700' 
                      : 'bg-amber-50 border border-amber-100 text-amber-700'
                  }`}>
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{dateWarning}</span>
                  </div>
                )}
              </div>

              {/* Note Details */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-orange-accent" />
                  Describe Your Problem or System Specs
                </label>
                <textarea
                  placeholder="Tell us about the issue, square footage, building constraints, or age of current components..."
                  rows={2}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-accent/35 focus:bg-white resize-none"
                  id="booking-details"
                />
              </div>

              {/* Footer CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting || (dateWarning !== null && dateWarning.includes('closed'))}
                  className="w-full py-3 bg-orange-accent hover:bg-orange-accent-hover disabled:bg-slate-200 disabled:cursor-not-allowed text-white font-semibold rounded-lg shadow-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  id="submit-booking-form-btn"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Verifying Technician availability...
                    </>
                  ) : (
                    'Confirm Priority Dispatch Booking'
                  )}
                </button>
                <p className="text-[10px] text-slate-400 text-center mt-2 leading-relaxed">
                  By clicking submit, you request an HVAC reservation. Standard diagnostic fee applies upon service delivery. No charge for upfront project estimates.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
