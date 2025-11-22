import React, { useState } from 'react';
import { Image, Mail, FileText, Terminal, Github, Linkedin } from 'lucide-react';
import { cn } from '../lib/utils';

const DockIcon = ({ icon: Icon, label, onClick, active }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative flex flex-col items-center">
      {isHovered && (
        <div className="absolute -top-14 bg-black/80 backdrop-blur-xl px-3 py-2 rounded-lg text-white text-xs whitespace-nowrap shadow-2xl border border-white/10 animate-in fade-in zoom-in-95 duration-200">
          {label}
        </div>
      )}
      <button
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center relative group",
          "transition-all duration-300 ease-out",
          "hover:scale-[1.3] hover:-translate-y-3",
          active ? "bg-white/15" : "bg-white/10"
        )}
        style={{
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: '0.5px solid rgba(255, 255, 255, 0.2)',
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 8px 16px -4px rgba(0, 0, 0, 0.3)'
        }}
      >
        <Icon className="w-8 h-8 text-white/90 group-hover:text-white transition-colors" strokeWidth={1.5} />
        {active && (
          <div className="absolute -bottom-2 w-1.5 h-1.5 rounded-full bg-white/60"></div>
        )}
      </button>
    </div>
  );
};

const Dock = ({ onIconClick, activeWindows }) => {
  const dockItems = [
    { id: 'projects', icon: Image, label: 'Projects' },
    { id: 'contact', icon: Mail, label: 'Contact' },
    { id: 'resume', icon: FileText, label: 'Resume' },
    { id: 'terminal', icon: Terminal, label: 'Terminal' },
    { id: 'github', icon: Github, label: 'GitHub', external: true },
    { id: 'linkedin', icon: Linkedin, label: 'LinkedIn', external: true },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
      <div 
        className="rounded-2xl px-4 py-3 dock-glow"
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(40px) saturate(200%)',
          WebkitBackdropFilter: 'blur(40px) saturate(200%)',
          border: '0.5px solid rgba(255, 255, 255, 0.18)'
        }}
      >
        <div className="flex items-end gap-2">
          {dockItems.map((item) => (
            <DockIcon
              key={item.id}
              icon={item.icon}
              label={item.label}
              onClick={() => onIconClick(item.id)}
              active={activeWindows.includes(item.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dock;
