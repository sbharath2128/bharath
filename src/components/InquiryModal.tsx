import React, { useState } from 'react';
import { X, Send, ShieldCheck, Mail, Phone, User, Landmark } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  interestType: 'General' | 'Land' | 'Building' | 'Project';
  interestItemName?: string;
  onSendInquiry: (data: { name: string; phone: string; email: string; message: string }) => void;
}

export default function InquiryModal({ isOpen, onClose, interestType, interestItemName, onSendInquiry }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(
    interestItemName 
      ? `I want to express express interest in: "${interestItemName}". Please provide structural blueprints, legal guidance, and plot layout options.`
      : "I am looking to buy or construct a property and would like to organize a physical layout site visit with Sri Amman Builders."
  );
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;

    onSendInquiry({ name, phone, email, message });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setPhone('');
      setEmail('');
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" onClick={onClose}></div>

      {/* Modal Container */}
      <div 
        className="bg-white rounded-2xl shadow-2xl relative w-full max-w-lg border border-brand-100 overflow-hidden z-10 animate-in fade-in-50 zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-stone-950 to-brand-900 p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-stone-300 hover:text-white p-1 rounded-full hover:bg-white/10 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2.5">
            <Landmark className="w-5 h-5 text-brand-500" />
            <h3 className="text-lg font-bold font-display text-brand-100">Property & Civil Inquiry</h3>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            {interestItemName ? `Inquiring about: ${interestItemName}` : 'Send message to Sri Amman Builders'}
          </p>
        </div>

        {submitted ? (
          <div className="p-8 text-center flex flex-col items-center justify-center space-y-3">
            <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
              <ShieldCheck className="w-12 h-12" />
            </div>
            <h4 className="text-lg font-bold text-stone-900 font-display">Inquiry Registered Successfully!</h4>
            <p className="text-xs text-stone-500 max-w-sm">
              Sri Amman Builders office is notified. A dedicated coordinator will call you back within 2-4 hours with legal clearances.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* Interest item tag (if exists) */}
            {interestItemName && (
              <div className="bg-stone-50 p-2.5 rounded-lg text-xs border border-stone-100 flex items-start gap-2">
                <span className="bg-brand-500/10 text-brand-800 font-bold px-2 py-0.5 rounded font-mono border border-brand-500/20 whitespace-nowrap uppercase text-[9px]">
                  {interestType} Interest
                </span>
                <span className="text-stone-700 font-medium truncate">{interestItemName}</span>
              </div>
            )}

            {/* Form Inputs */}
            <div className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-stone-600 block mb-1">Full Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g., Selvam Kumar"
                    className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-stone-200 bg-stone-50/50 text-stone-800 font-medium focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-stone-600 block mb-1">Mobile Phone *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="E.g., +91 98427 12345"
                      className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-stone-200 bg-stone-50/50 text-stone-800 font-medium focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-stone-600 block mb-1">Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="selvamqc@gmail.com"
                      className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-stone-200 bg-stone-50/50 text-stone-800 font-medium focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-600 block mb-1">Message or Queries</label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about site layout, legal documentation, approval plan status, or construction materials..."
                  className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50/50 text-stone-800 font-medium focus:bg-white transition-all resize-none"
                ></textarea>
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-1/3 bg-stone-100 hover:bg-stone-200 text-stone-700 py-2.5 rounded-xl text-xs font-bold transition-all duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-2/3 bg-stone-900 hover:bg-stone-800 text-brand-100 font-bold py-2.5 rounded-xl text-xs transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                Submit Secure Inquiry
              </button>
            </div>
            
            <div className="text-[10px] text-stone-400 text-center flex items-center justify-center gap-1">
              <span>🔒 256-bit secure dispatch to authorized Amman Civil Engineers only.</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
