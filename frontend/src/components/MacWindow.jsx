import React, { useState, useRef, useEffect } from 'react';
import { X, Minus, Maximize2 } from 'lucide-react';
import { cn } from '../lib/utils';

const MacWindow = ({ 
  title, 
  children, 
  onClose, 
  onMinimize,
  initialPosition = { x: 100, y: 100 },
  initialSize = { width: 800, height: 600 },
  icon,
  className,
  zIndex = 10,
  onFocus
}) => {
  const [position, setPosition] = useState(initialPosition);
  const [size, setSize] = useState(initialSize);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isMaximized, setIsMaximized] = useState(false);
  const windowRef = useRef(null);

  const handleMouseDown = (e) => {
    if (e.target.closest('.window-controls')) return;
    onFocus?.();
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragStart]);

  const handleMaximize = () => {
    if (!isMaximized) {
      setIsMaximized(true);
      setPosition({ x: 0, y: 32 });
      setSize({ width: window.innerWidth, height: window.innerHeight - 132 });
    } else {
      setIsMaximized(false);
      setPosition(initialPosition);
      setSize(initialSize);
    }
  };

  return (
    <div
      ref={windowRef}
      className={cn(
        "absolute rounded-xl overflow-hidden window-shadow",
        "transition-all duration-300 ease-out",
        className
      )}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        zIndex: zIndex,
        cursor: isDragging ? 'grabbing' : 'default',
        background: 'rgba(30, 30, 40, 0.85)',
        backdropFilter: 'blur(60px) saturate(180%)',
        WebkitBackdropFilter: 'blur(60px) saturate(180%)',
        border: '0.5px solid rgba(255, 255, 255, 0.15)'
      }}
      onClick={onFocus}
    >
      {/* Title Bar */}
      <div
        className="h-12 flex items-center justify-between px-4 cursor-grab active:cursor-grabbing relative"
        onMouseDown={handleMouseDown}
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 100%)',
          borderBottom: '0.5px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        <div className="flex items-center gap-2 window-controls z-10">
          <button
            onClick={onClose}
            className="w-3 h-3 rounded-full bg-[#FF5F57] hover:bg-[#FF3B30] transition-all group relative ring-1 ring-black/10"
          >
            <X className="w-2 h-2 absolute inset-0 m-auto text-[#930007] opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={2.5} />
          </button>
          <button
            onClick={onMinimize}
            className="w-3 h-3 rounded-full bg-[#FFBD2E] hover:bg-[#FFA500] transition-all group relative ring-1 ring-black/10"
          >
            <Minus className="w-2 h-2 absolute inset-0 m-auto text-[#995700] opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={2.5} />
          </button>
          <button
            onClick={handleMaximize}
            className="w-3 h-3 rounded-full bg-[#28C840] hover:bg-[#1FB135] transition-all group relative ring-1 ring-black/10"
          >
            <Maximize2 className="w-2 h-2 absolute inset-0 m-auto text-[#006400] opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex items-center gap-2 text-white/80 text-sm font-medium absolute left-1/2 transform -translate-x-1/2 select-none">
          {icon && <span className="opacity-80">{icon}</span>}
          <span className="tracking-tight">{title}</span>
        </div>

        <div className="w-20"></div>
      </div>

      {/* Window Content */}
      <div className="h-[calc(100%-3rem)] overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default MacWindow;
