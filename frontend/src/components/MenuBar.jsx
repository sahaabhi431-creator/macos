import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Search, Volume2 } from 'lucide-react';

const MenuBar = ({ name }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="fixed top-0 left-0 right-0 h-8 bg-zinc-900/80 backdrop-blur-xl border-b border-zinc-800/50 flex items-center justify-between px-4 z-50">
      {/* Left side - Apple logo and menu items */}
      <div className="flex items-center gap-6">
        <div className="text-white text-lg font-semibold"></div>
        <div className="flex items-center gap-4 text-sm text-zinc-300">
          <span className="font-semibold">{name}'s Portfolio</span>
          <span className="hover:bg-zinc-800/50 px-2 py-1 rounded cursor-pointer transition-colors">Projects</span>
          <span className="hover:bg-zinc-800/50 px-2 py-1 rounded cursor-pointer transition-colors">Experience</span>
          <span className="hover:bg-zinc-800/50 px-2 py-1 rounded cursor-pointer transition-colors">Contact</span>
          <span className="hover:bg-zinc-800/50 px-2 py-1 rounded cursor-pointer transition-colors">Resume</span>
        </div>
      </div>

      {/* Right side - system icons and time */}
      <div className="flex items-center gap-4 text-zinc-300">
        <Search className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
        <Volume2 className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
        <Wifi className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
        <Battery className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
        <span className="text-sm font-medium">{formatTime(currentTime)}</span>
      </div>
    </div>
  );
};

export default MenuBar;
