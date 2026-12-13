'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';


interface TerminalProps {
  onCommand: (command: string) => { content: string; error?: boolean };
  isVisible: boolean;
}

export default function Terminal({ onCommand, isVisible }: TerminalProps) {
  const { currentTheme } = useTheme();
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [output, setOutput] = useState<Array<{ content: string; error?: boolean; isCommand?: boolean }>>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);


  useEffect(() => {
    // Focus on mount
    if (inputRef.current) {
      inputRef.current.focus();
      setOutput([
        { content: 'Welcome to the Portfolio Terminal', error: false },
        { content: 'Type "help" to explore available commands', error: false },
        { content: '', error: false }
      ]);
    }
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      const el = terminalRef.current;
      requestAnimationFrame(() => {
        el.scrollTop = el.scrollHeight;
      });
    }
  }, [output]);

  const handleCommand = (command: string) => {
    if (!command.trim()) return;

    if (command.toLowerCase().trim() === 'clear') {
      setOutput([]);
      setCommandHistory(prev => [...prev, command]);
      setHistoryIndex(-1);
      setCurrentInput('');
      return;
    }

    setOutput(prev => [...prev, { content: `$ ${command}`, isCommand: true }]);
    const result = onCommand(command);
    setOutput(prev => [...prev, result]);

    setCommandHistory(prev => [...prev, command]);
    setHistoryIndex(-1);
    setCurrentInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(currentInput);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCurrentInput('');
        } else {
          setHistoryIndex(newIndex);
          setCurrentInput(commandHistory[newIndex]);
        }
      }
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 z-50 transition-all duration-300"
      onClick={() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }}
    >
      <div
        className="w-full max-w-4xl h-[80vh] rounded-2xl overflow-hidden border border-white/10 relative shadow-2xl"
        style={{
          background: currentTheme.colors.glass,
          backdropFilter: 'blur(20px)',
          borderColor: currentTheme.colors.glassBorder
        }}
      >

        <div
          ref={terminalRef}
          className="h-full overflow-y-auto p-6 font-mono text-sm"
          style={{ color: currentTheme.colors.accent }}
          onClick={() => inputRef.current?.focus()}
        >
          {output.map((line, index) => (
            <div
              key={index}
              className="mb-1"
              style={{
                color: line.error
                  ? '#ef4444'
                  : line.isCommand
                    ? currentTheme.colors.accent
                    : currentTheme.colors.bodyText
              }}
              dangerouslySetInnerHTML={{
                __html: line.content
                  .replace(/\x1b\[(\d+)m/g, (match, code) => {
                    const colors: { [key: string]: string } = {
                      '0': '</span>',
                      '31': '<span style="color: #ef4444">',
                      '32': `<span style="color: ${currentTheme.colors.accent}">`,
                      '33': `<span style="color: ${currentTheme.colors.accentLight}">`,
                      '34': `<span style="color: ${currentTheme.colors.accent}">`,
                      '35': `<span style="color: ${currentTheme.colors.accentDark}">`,
                      '36': `<span style="color: ${currentTheme.colors.accentLight}">`,
                      '37': `<span style="color: ${currentTheme.colors.foreground}">`,
                    };
                    return colors[code] || '';
                  })
                  .replace(/\n/g, '<br>')
              }}
            />
          ))}

          <div className="flex items-center mt-2">
            <span className="mr-2 select-none" style={{ color: currentTheme.colors.accent }}>$</span>
            <input
              ref={inputRef}
              type="text"
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-0 outline-0 font-mono"
              style={{ color: currentTheme.colors.accent, caretColor: currentTheme.colors.accent, border: 'none', outline: 'none', boxShadow: 'none' }}
              autoComplete="off"
              spellCheck={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}