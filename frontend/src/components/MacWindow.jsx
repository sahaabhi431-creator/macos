import React, { useState, useRef, useEffect } from 'react';
import { X, Minus, Maximize2, GripHorizontal } from 'lucide-react';
import { cn } from '../lib/utils';

const MacWindow = ({ 
  title, 
  children, 
  onClose, 
  onMinimize,
  onMaximize,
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
  const [isResizing, setIsResizing] = useState(false);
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
    setIsResizing(false);
  };

  useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragStart]);

  const handleMaximize = () => {
    if (!isMaximized) {
      setIsMaximized(true);
      setPosition({ x: 0, y: 40 });
      setSize({ width: window.innerWidth, height: window.innerHeight - 140 });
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
        "absolute bg-zinc-800/95 backdrop-blur-xl rounded-lg shadow-2xl overflow-hidden border border-zinc-700/50",
        "transition-shadow duration-200",
        className
      )}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        zIndex: zIndex,
        cursor: isDragging ? 'grabbing' : 'default'
      }}
      onClick={onFocus}
    >
      {/* Title Bar */}
      <div
        className="h-10 bg-zinc-900/90 border-b border-zinc-700/50 flex items-center justify-between px-4 cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2 window-controls">
          <button
            onClick={onClose}
            className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors group relative"
          >
            <X className="w-2 h-2 absolute inset-0 m-auto text-red-900 opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={3} />
          </button>
          <button
            onClick={onMinimize}
            className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors group relative"
          >
            <Minus className="w-2 h-2 absolute inset-0 m-auto text-yellow-900 opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={3} />
          </button>
          <button
            onClick={handleMaximize}
            className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors group relative"
          >
            <Maximize2 className="w-2 h-2 absolute inset-0 m-auto text-green-900 opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={3} />
          </button>
        </div>

        <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium absolute left-1/2 transform -translate-x-1/2">
          {icon && <span>{icon}</span>}
          <span>{title}</span>
        </div>

        <div className="w-20"></div>
      </div>

      {/* Window Content */}
      <div className="h-[calc(100%-2.5rem)] overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default MacWindow;
