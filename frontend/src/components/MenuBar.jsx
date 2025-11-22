import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Search, Volume2, Command } from 'lucide-react';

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
    <div 
      className="fixed top-0 left-0 right-0 h-8 flex items-center justify-between px-4 z-50 menu-bar-glass"
    >
      {/* Left side - Apple logo and menu items */}
      <div className="flex items-center gap-5">
        <div className="text-white text-xl font-semibold">
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
            <path d="M11.182 3.844c-.568 0-1.414.304-2.114.304-.718 0-1.529-.295-2.383-.295-1.194 0-2.438.685-3.242 1.861C2.3 7.483 2.765 10.5 4.582 13.123c.555.799 1.23 1.7 2.143 1.709.841.008 1.088-.535 2.251-.542 1.162-.007 1.386.55 2.225.542.912-.009 1.638-.99 2.193-1.789.643-.926.908-1.828.917-1.874-.02-.009-1.757-.665-1.775-2.635-.017-1.643 1.356-2.43 1.418-2.473-.772-1.11-1.976-1.235-2.403-1.26-.008-.001-.263-.04-.369-.058zm-1.068-2.71c.459-.544.768-1.3.683-2.053-.66.027-1.459.44-1.933.993-.425.494-.797 1.282-.698 2.04.738.057 1.491-.371 1.948-.98z"/>
          </svg>
        </div>
        <div className="flex items-center gap-4 text-sm text-white/90">
          <span className="font-semibold hover:bg-white/10 px-2 py-1 rounded cursor-pointer transition-colors">
            {name}
          </span>
          <span className="hover:bg-white/10 px-2 py-1 rounded cursor-pointer transition-colors">File</span>
          <span className="hover:bg-white/10 px-2 py-1 rounded cursor-pointer transition-colors">Edit</span>
          <span className="hover:bg-white/10 px-2 py-1 rounded cursor-pointer transition-colors">View</span>
          <span className="hover:bg-white/10 px-2 py-1 rounded cursor-pointer transition-colors">Window</span>
        </div>
      </div>

      {/* Right side - system icons and time */}
      <div className="flex items-center gap-4 text-white/90">
        <Search className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
        <Command className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
        <Volume2 className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
        <Wifi className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
        <Battery className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
        <span className="text-sm font-medium tracking-tight">{formatTime(currentTime)}</span>
      </div>
    </div>
  );
};

export default MenuBar;
