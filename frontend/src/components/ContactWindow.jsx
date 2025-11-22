import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Send, CheckCircle2 } from 'lucide-react';
import { mockPortfolioData } from '../mock';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from '../hooks/use-toast';

const ContactWindow = () => {
  const { personal } = mockPortfolioData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    setSubmitted(true);
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: personal.phone,
      href: `tel:${personal.phone}`,
      color: 'text-green-400',
      bg: 'bg-green-500/10'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@' + personal.portfolio,
      href: 'https://github.com',
      color: 'text-purple-400',
      bg: 'bg-purple-500/10'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: personal.portfolio,
      href: 'https://linkedin.com',
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10'
    }
  ];

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-4xl mx-auto p-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold shadow-2xl shadow-blue-500/30 ring-4 ring-white/10">
            {personal.name.split(' ').map(n => n[0]).join('')}
          </div>
          <h2 className="text-4xl font-bold text-white mb-3 tracking-tight">Let's Connect</h2>
          <p className="text-white/60 text-lg">Got an idea? A bug to squash? Or just wanna talk tech? I'm in.</p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          {contactMethods.map((method, idx) => (
            <a
              key={idx}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:scale-105 hover:bg-white/10 transition-all duration-200 cursor-pointer group backdrop-blur-sm"
            >
              <div className="flex items-center gap-4">
                <div className={`${method.bg} p-3 rounded-xl shadow-lg`}>
                  <method.icon className={`w-6 h-6 ${method.color}`} strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-white/50 mb-1 font-semibold uppercase tracking-wide">{method.label}</div>
                  <div className="text-sm text-white font-medium group-hover:text-blue-400 transition-colors">
                    {method.value}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Contact Form */}
        <div className="bg-zinc-900/50 border border-zinc-700/50 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Send a Message</h3>
          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-white mb-2">Message Sent!</h4>
              <p className="text-zinc-400">Thanks for reaching out. I'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Your Name</label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  required
                  className="bg-zinc-800/50 border-zinc-700 text-white placeholder:text-zinc-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Your Email</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  required
                  className="bg-zinc-800/50 border-zinc-700 text-white placeholder:text-zinc-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Message</label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Your message here..."
                  required
                  rows={5}
                  className="bg-zinc-800/50 border-zinc-700 text-white placeholder:text-zinc-500 resize-none"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactWindow;
