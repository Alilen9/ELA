
import React, { useState } from 'react';
import { X, CheckCircle, Send, Users } from 'lucide-react';

interface AmbassadorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AmbassadorModal: React.FC<AmbassadorModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    social: '',
    reason: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        {!submitted ? (
          <div className="p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center p-3 bg-gold/10 rounded-full mb-4">
                <Users className="w-8 h-8 text-gold" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Start your Fashion journey </h2>
              <p className="text-gray-500 text-sm font-serif italic">Share your style, earn rewards, and inspire our community.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-gold transition-colors"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-gold transition-colors"
                  placeholder="jane@example.com"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Instagram/Social Handle</label>
                <input 
                  required
                  type="text" 
                  value={formData.social}
                  onChange={(e) => setFormData({...formData, social: e.target.value})}
                  className="w-full border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-gold transition-colors"
                  placeholder="@yourhandle"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Why do you want to join?</label>
                <textarea 
                  required
                  value={formData.reason}
                  onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  className="w-full border border-gray-100 rounded-lg p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold min-h-[80px]"
                  placeholder="Tell us about your style journey..."
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-black text-white py-4 rounded-sm text-xs font-bold uppercase tracking-[0.2em] hover:bg-gold transition-all flex items-center justify-center space-x-2"
              >
                <span>Submit Application</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="p-12 text-center flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="p-4 bg-green-50 rounded-full mb-6">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Application Received!</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Thank you for your interest, {formData.name.split(' ')[0]}! Our community team will review your profile and reach out within 3-5 business days.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
