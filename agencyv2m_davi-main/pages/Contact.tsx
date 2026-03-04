import React, { useState, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import TypeWriter from '../components/TypeWriter';

// ⚠️  CONFIGURE THESE VALUES:
// 1. Create a free account at https://www.emailjs.com/
// 2. Add an Email Service (Gmail, Outlook, etc.)
// 3. Create an Email Template with variables: {{from_name}}, {{from_email}}, {{service}}, {{message}}
// 4. Replace the values below with your IDs
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';    // e.g. 'AbCdEfGhIjK'

const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          service: formData.service,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus('success');
      setFormData({ name: '', email: '', service: '', message: '' });
      setTimeout(() => setStatus('idle'), 6000);
    } catch (err: any) {
      console.error('EmailJS Error:', err);
      setStatus('error');
      setErrorMsg(
        err?.text || 'Falha ao enviar mensagem. Verifique se os IDs do EmailJS estão configurados.'
      );
      setTimeout(() => setStatus('idle'), 8000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen pt-12 bg-black relative overflow-hidden">
      {/* Background Map Dots */}
      <div className="absolute inset-0 bg-tech-dots bg-tech-dots-size opacity-30 pointer-events-none mask-gradient-radial"></div>

      <section className="py-20 text-center relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          <span className="text-teal font-mono text-sm tracking-widest uppercase mb-4 block"><TypeWriter text="Status: Online" speed={60} /></span>
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 text-white">Initiate Sequence</h1>
          <p className="text-xl text-white/60">Schedule a discovery call to begin the transformation.</p>
        </div>
      </section>

      <section className="pb-24 relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24">

            {/* Contact Info */}
            <div className="flex flex-col justify-center">
              <div className="border-l-2 border-teal pl-8 mb-12">
                <h3 className="text-3xl font-bold mb-2 font-heading text-white">Signal Coordinates</h3>
                <p className="text-white/50">Reach us through the following channels.</p>
              </div>

              <div className="space-y-8">
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center text-teal group-hover:bg-teal group-hover:text-black transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 mb-1 uppercase tracking-wider font-mono">Electronic Mail</p>
                    <a href="mailto:contato@v2m.studio" className="text-2xl font-medium text-white group-hover:text-teal transition-colors">contato@v2m.studio</a>
                  </div>
                </div>

                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center text-teal group-hover:bg-teal group-hover:text-black transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 mb-1 uppercase tracking-wider font-mono">Secure Line</p>
                    <a href="tel:+550000000000" className="text-2xl font-medium text-white group-hover:text-teal transition-colors">+55 (XX) XXXXX-XXXX</a>
                  </div>
                </div>

                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center text-teal group-hover:bg-teal group-hover:text-black transition-all duration-300">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 mb-1 uppercase tracking-wider font-mono">Base of Operations</p>
                    <p className="text-2xl font-medium text-white">Toledo, PR — Brazil</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="glass-premium p-8 md:p-12 border-t-4 border-t-teal relative">
              <div className="absolute top-4 right-4 text-xs font-mono text-teal">SECURE FORM V2.0</div>

              {status === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-24 h-24 bg-teal/10 text-teal rounded-full flex items-center justify-center mb-6 border border-teal animate-pulse">
                    <Send size={40} />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Transmission Sent</h3>
                  <p className="text-white/60">Our team will decode your message shortly.</p>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 relative z-10">

                  {/* Error Banner */}
                  {status === 'error' && (
                    <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-mono">
                      <AlertCircle size={18} />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-xs font-mono text-teal mb-2 uppercase tracking-wider">Identification</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        disabled={status === 'sending'}
                        className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-teal outline-none transition-colors placeholder-white/10 text-lg disabled:opacity-50"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-teal mb-2 uppercase tracking-wider">Contact Frequency</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={status === 'sending'}
                        className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-teal outline-none transition-colors placeholder-white/10 text-lg disabled:opacity-50"
                        placeholder="john@doe.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-teal mb-2 uppercase tracking-wider">Mission Objective</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      disabled={status === 'sending'}
                      className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-teal outline-none transition-colors appearance-none text-lg disabled:opacity-50"
                    >
                      <option value="" className="bg-black text-white/50">Select Directive</option>
                      <option value="ux" className="bg-black">UX Strategy</option>
                      <option value="ui" className="bg-black">UI Design</option>
                      <option value="dev" className="bg-black">Development</option>
                      <option value="full" className="bg-black">Full Ecosystem</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-teal mb-2 uppercase tracking-wider">Briefing Data</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      disabled={status === 'sending'}
                      rows={3}
                      className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-teal outline-none transition-colors resize-none placeholder-white/10 text-lg disabled:opacity-50"
                      placeholder="Project details..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full bg-white hover:bg-teal text-black font-bold py-5 uppercase tracking-[0.2em] transition-all hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] mt-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        TRANSMITTING...
                      </>
                    ) : (
                      'Transmit Data'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;