import React, { useState } from 'react';
import { Image, Mail, FileText, Terminal, Github, Linkedin, FolderOpen } from 'lucide-react';
import { cn } from '../lib/utils';

const DockIcon = ({ icon: Icon, label, onClick, active }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative flex flex-col items-center">
      {isHovered && (
        <div className="absolute -top-12 bg-zinc-800/95 backdrop-blur-sm px-3 py-1.5 rounded-lg text-white text-xs whitespace-nowrap shadow-xl border border-zinc-700/50">
          {label}
        </div>
      )}
      <button
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-200 relative",
          "hover:scale-125 hover:-translate-y-2",
          active ? "bg-zinc-700/80" : "bg-zinc-800/80",
          "backdrop-blur-sm border border-zinc-700/50 shadow-lg"
        )}
      >
        <Icon className="w-7 h-7 text-zinc-300" />
        {active && (
          <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-zinc-400"></div>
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
      <div className="bg-zinc-900/60 backdrop-blur-2xl rounded-2xl px-3 py-2.5 border border-zinc-700/50 shadow-2xl">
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
