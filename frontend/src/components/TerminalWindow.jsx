import React, { useState, useEffect, useRef } from 'react';
import { mockPortfolioData } from '../mock';

const TerminalWindow = () => {
  const [lines, setLines] = useState([]);
  const [currentLine, setCurrentLine] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  const commands = {
    help: () => [
      'Available commands:',
      '  help       - Show this help message',
      '  about      - About me',
      '  skills     - List technical skills',
      '  projects   - List projects',
      '  experience - Show work experience',
      '  contact    - Show contact information',
      '  clear      - Clear terminal',
      '  whoami     - Display current user'
    ],
    about: () => [mockPortfolioData.personal.bio],
    skills: () => {
      const { skills } = mockPortfolioData;
      return [
        'Technical Skills:',
        `Languages: ${skills.languages.join(', ')}`,
        `Frameworks: ${skills.frameworks.join(', ')}`,
        `Databases: ${skills.databases.slice(0, 5).join(', ')}`,
        `DevOps: ${skills.devops.slice(0, 5).join(', ')}`,
      ];
    },
    projects: () => {
      return [
        'Projects:',
        ...mockPortfolioData.projects.map((p, i) => `  ${i + 1}. ${p.name} - ${p.category}`)
      ];
    },
    experience: () => {
      return [
        'Work Experience:',
        ...mockPortfolioData.experience.map(exp => `  • ${exp.title} @ ${exp.company} (${exp.period})`)
      ];
    },
    contact: () => [
      'Contact Information:',
      `  Email: ${mockPortfolioData.personal.email}`,
      `  Phone: ${mockPortfolioData.personal.phone}`,
      `  Portfolio: ${mockPortfolioData.personal.portfolio}`
    ],
    whoami: () => [mockPortfolioData.personal.name],
    clear: () => 'CLEAR'
  };

  useEffect(() => {
    setLines([
      'Welcome to Portfolio Terminal v1.0.0',
      `Type 'help' for available commands.`,
      ''
    ]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleCommand = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    if (!trimmedCmd) return;

    setCommandHistory([...commandHistory, trimmedCmd]);
    setHistoryIndex(-1);

    const newLines = [...lines, `$ ${cmd}`];

    if (commands[trimmedCmd]) {
      const output = commands[trimmedCmd]();
      if (output === 'CLEAR') {
        setLines([]);
        return;
      }
      setLines([...newLines, ...output, '']);
    } else {
      setLines([...newLines, `Command not found: ${trimmedCmd}. Type 'help' for available commands.`, '']);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCommand(currentLine);
      setCurrentLine('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentLine(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCurrentLine('');
        } else {
          setHistoryIndex(newIndex);
          setCurrentLine(commandHistory[newIndex]);
        }
      }
    }
  };

  return (
    <div 
      className="h-full bg-black p-4 font-mono text-sm overflow-auto cursor-text"
      ref={scrollRef}
      onClick={() => inputRef.current?.focus()}
    >
      {lines.map((line, idx) => (
        <div key={idx} className="text-green-400">
          {line}
        </div>
      ))}
      <div className="flex items-center text-green-400">
        <span className="mr-2">$</span>
        <input
          ref={inputRef}
          type="text"
          value={currentLine}
          onChange={(e) => setCurrentLine(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none border-none text-green-400"
          autoFocus
        />
        <span className="animate-pulse">_</span>
      </div>
    </div>
  );
};

export default TerminalWindow;
