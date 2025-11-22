import React, { useState } from "react";
import "./App.css";
import MenuBar from "./components/MenuBar";
import Dock from "./components/Dock";
import MacWindow from "./components/MacWindow";
import ProjectsWindow from "./components/ProjectsWindow";
import ContactWindow from "./components/ContactWindow";
import ResumeWindow from "./components/ResumeWindow";
import TerminalWindow from "./components/TerminalWindow";
import { mockPortfolioData } from "./mock";
import { Image, Mail, FileText, Terminal } from "lucide-react";
import { Toaster } from "./components/ui/toaster";

function App() {
  const [windows, setWindows] = useState([]);
  const [focusedWindow, setFocusedWindow] = useState(null);

  const windowConfigs = {
    projects: {
      title: "Projects",
      icon: <Image className="w-4 h-4" />,
      component: ProjectsWindow,
      initialPosition: { x: 150, y: 100 },
      initialSize: { width: 1000, height: 650 }
    },
    contact: {
      title: "Contact Me",
      icon: <Mail className="w-4 h-4" />,
      component: ContactWindow,
      initialPosition: { x: 300, y: 150 },
      initialSize: { width: 600, height: 700 }
    },
    resume: {
      title: "Resume",
      icon: <FileText className="w-4 h-4" />,
      component: ResumeWindow,
      initialPosition: { x: 200, y: 120 },
      initialSize: { width: 900, height: 700 }
    },
    terminal: {
      title: "Terminal",
      icon: <Terminal className="w-4 h-4" />,
      component: TerminalWindow,
      initialPosition: { x: 250, y: 180 },
      initialSize: { width: 800, height: 500 }
    }
  };

  const handleDockIconClick = (windowId) => {
    if (windowId === 'github') {
      window.open('https://github.com', '_blank');
      return;
    }
    if (windowId === 'linkedin') {
      window.open('https://linkedin.com', '_blank');
      return;
    }

    const existingWindow = windows.find(w => w.id === windowId);
    if (existingWindow) {
      if (existingWindow.minimized) {
        setWindows(windows.map(w => 
          w.id === windowId ? { ...w, minimized: false } : w
        ));
      }
      setFocusedWindow(windowId);
    } else {
      const config = windowConfigs[windowId];
      if (config) {
        setWindows([...windows, { 
          id: windowId, 
          ...config,
          minimized: false 
        }]);
        setFocusedWindow(windowId);
      }
    }
  };

  const handleCloseWindow = (windowId) => {
    setWindows(windows.filter(w => w.id !== windowId));
    if (focusedWindow === windowId) {
      setFocusedWindow(windows.length > 1 ? windows[windows.length - 2].id : null);
    }
  };

  const handleMinimizeWindow = (windowId) => {
    setWindows(windows.map(w => 
      w.id === windowId ? { ...w, minimized: true } : w
    ));
  };

  const handleFocusWindow = (windowId) => {
    setFocusedWindow(windowId);
  };

  const getZIndex = (windowId) => {
    return focusedWindow === windowId ? 100 : 10;
  };

  return (
    <div className="App h-screen w-screen overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative">
      {/* macOS Wallpaper */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1920')] bg-cover bg-center opacity-40"></div>
      
      <MenuBar name={mockPortfolioData.personal.name} />
      
      {/* Desktop Area */}
      <div className="relative h-full pt-8 pb-24">
        {windows.map((window) => {
          if (window.minimized) return null;
          const WindowComponent = window.component;
          return (
            <MacWindow
              key={window.id}
              title={window.title}
              icon={window.icon}
              onClose={() => handleCloseWindow(window.id)}
              onMinimize={() => handleMinimizeWindow(window.id)}
              initialPosition={window.initialPosition}
              initialSize={window.initialSize}
              zIndex={getZIndex(window.id)}
              onFocus={() => handleFocusWindow(window.id)}
            >
              <WindowComponent />
            </MacWindow>
          );
        })}
      </div>

      <Dock 
        onIconClick={handleDockIconClick}
        activeWindows={windows.map(w => w.id)}
      />
      
      <Toaster />
    </div>
  );
}

export default App;
