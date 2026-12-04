import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Bot,
  Briefcase,
  Cpu,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HARSH_PROFILE } from '../data/portfolioData';

export type ChatRoleMode = 'portfolio' | 'recruiter' | 'architect';
export type ChatSpeedMode = 'balanced' | 'fast';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  modelTag?: string;
}

const ROLE_OPTIONS: Array<{
  id: ChatRoleMode;
  label: string;
  icon: React.ReactNode;
  welcome: string;
}> = [
  {
    id: 'portfolio',
    label: 'General',
    icon: <Bot className="w-3.5 h-3.5" />,
    welcome: `Ask anything about Harsh Pramod Patil's projects, 9.2/10 CGPA & 9.7 SGPA academic record at Savitribai Phule Pune University, verified internships, or certificates.`,
  },
  {
    id: 'recruiter',
    label: 'Recruiter Mode',
    icon: <Briefcase className="w-3.5 h-3.5" />,
    welcome:
      'Recruiter Mode active. Ask for an executive candidate fit summary, verified Full-Stack & C++ skills, live project demos, or internship deliverables.',
  },
  {
    id: 'architect',
    label: 'Tech Architect',
    icon: <Cpu className="w-3.5 h-3.5" />,
    welcome:
      'Architecture Mode active. Ask about the Flask/FastAPI APIs, SQLite modeling, React + TypeScript state design, or Three.js WebGL architecture.',
  },
];

const QUICK_PROMPTS: Record<ChatRoleMode, string[]> = {
  portfolio: [
    "Summarize Harsh's top projects & live links",
    'What is his SPPU CGPA & SGPA?',
    'List his internships & certificates',
  ],
  recruiter: [
    'Give a 60-second recruiter summary for Full-Stack Intern',
    'What verified industry internships has Harsh completed?',
    'Share his GitHub, LinkedIn & Resume details',
  ],
  architect: [
    'Explain Personal Finance Advisor Bot architecture',
    'How is AI Crop Disease Detection structured?',
    'Which backend & frontend stacks does he use?',
  ],
};

export const GeminiChatDrawer: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const [roleMode, setRoleMode] = useState<ChatRoleMode>('portfolio');
  const [speedMode, setSpeedMode] = useState<ChatSpeedMode>('balanced');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-0',
      role: 'model',
      text: ROLE_OPTIONS[0].welcome,
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const threadEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 140);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const handleRoleSwitch = (nextRole: ChatRoleMode) => {
    setRoleMode(nextRole);
    setErrorMsg(null);
    const roleMeta = ROLE_OPTIONS.find((r) => r.id === nextRole);
    setMessages((prev) => [
      ...prev,
      {
        id: `role-${Date.now()}`,
        role: 'model',
        text: roleMeta?.welcome || 'Mode switched.',
      },
    ]);
  };

  const handleReset = () => {
    const roleMeta = ROLE_OPTIONS.find((r) => r.id === roleMode);
    setMessages([
      {
        id: `reset-${Date.now()}`,
        role: 'model',
        text: roleMeta?.welcome || ROLE_OPTIONS[0].welcome,
      },
    ]);
    setErrorMsg(null);
  };

  const sendMessage = async (textOverride?: string, skipAppend?: boolean) => {
    const text = (textOverride ?? input).trim();
    if (!text || sending) return;

    const nextHistory = skipAppend
      ? messages
      : [
          ...messages,
          {
            id: `user-${Date.now()}`,
            role: 'user' as const,
            text,
          },
        ];

    if (!skipAppend) {
      setMessages(nextHistory);
      if (!textOverride) setInput('');
    }
    setErrorMsg(null);
    setSending(true);

    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          roleMode,
          speedMode,
        }),
      });

      const data = (await resp.json().catch(() => ({}))) as {
        reply?: string;
        model?: string;
        error?: string;
      };

      if (!resp.ok || !data.reply) {
        throw new Error(
          data.error || `Request failed with status ${resp.status}`
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply as string,
          modelTag: data.model,
        },
      ]);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not reach the Gemini assistant.'
      );
    } finally {
      setSending(false);
    }
  };

  const retryLastTurn = () => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (lastUser) {
      void sendMessage(lastUser.text, true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Ask Harsh AI Assistant"
            className="w-full max-w-md h-full bg-white dark:bg-[#051821] text-slate-900 dark:text-slate-100 border-l border-slate-200 dark:border-teal-400/20 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-200 dark:border-teal-400/15 bg-slate-50 dark:bg-[#031219] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-500/35 text-teal-600 dark:text-teal-300 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-bold truncate">
                    Ask AI · {HARSH_PROFILE.fullName}
                  </h2>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-teal-200/75 truncate">
                    Multi-turn Gemini Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="New conversation"
                  aria-label="Clear conversation"
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-teal-400/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close AI Assistant"
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-teal-400/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Role & Model Speed Controls */}
            <div className="px-4 py-3 border-b border-slate-200 dark:border-teal-400/15 bg-white dark:bg-[#061C26]/70 space-y-2.5">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#031219] border border-slate-200 dark:border-teal-400/15">
                {ROLE_OPTIONS.map((opt) => {
                  const active = roleMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleRoleSwitch(opt.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-teal-600 dark:bg-[#14B8A6] text-white dark:text-[#02121A]'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {opt.icon}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  Response Mode:
                </span>
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setSpeedMode('balanced')}
                    className={`px-2.5 py-1 rounded-md font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                      speedMode === 'balanced'
                        ? 'bg-teal-500/15 border-teal-500/40 text-teal-700 dark:text-teal-200 font-semibold'
                        : 'border-slate-200 dark:border-teal-400/15 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    Gemini 4 Hydrogen
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpeedMode('fast')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                      speedMode === 'fast'
                        ? 'bg-teal-500/15 border-teal-500/40 text-teal-700 dark:text-teal-200 font-semibold'
                        : 'border-slate-200 dark:border-teal-400/15 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <Zap className="w-3 h-3" />
                    <span>3.1 Flash Lite</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable Message Thread */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${
                      isUser ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        isUser
                          ? 'bg-teal-600 dark:bg-[#14B8A6] text-white dark:text-[#02121A]'
                          : 'bg-slate-100 dark:bg-[#0A2530] border border-slate-200 dark:border-teal-400/20 text-teal-600 dark:text-teal-300'
                      }`}
                    >
                      {isUser ? (
                        <User className="w-3.5 h-3.5" />
                      ) : (
                        <Bot className="w-3.5 h-3.5" />
                      )}
                    </span>

                    <div
                      className={`max-w-[82%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? 'bg-teal-600 dark:bg-[#14B8A6] text-white dark:text-[#02121A] font-medium'
                          : 'bg-slate-100 dark:bg-[#08212C] border border-slate-200 dark:border-teal-400/15 text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {msg.text}
                      {msg.modelTag && (
                        <p className="mt-1.5 text-[10px] font-mono opacity-65">
                          {msg.modelTag}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}

              {sending && (
                <div className="flex items-start gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-[#0A2530] border border-slate-200 dark:border-teal-400/20 text-teal-600 dark:text-teal-300 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5" />
                  </span>
                  <div className="rounded-xl px-3.5 py-2.5 bg-slate-100 dark:bg-[#08212C] border border-slate-200 dark:border-teal-400/15 text-xs text-slate-500 dark:text-teal-200 font-mono">
                    Thinking...
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/35 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-200 flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="break-words">{errorMsg}</span>
                  </div>
                  <button
                    type="button"
                    onClick={retryLastTurn}
                    disabled={sending}
                    className="px-2.5 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-[11px] font-semibold shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    Retry
                  </button>
                </div>
              )}

              <div ref={threadEndRef} />
            </div>

            {/* Quick Starter Prompts */}
            <div className="px-4 py-2.5 border-t border-slate-200 dark:border-teal-400/15 bg-slate-50/70 dark:bg-[#04141B] flex flex-wrap gap-1.5">
              {QUICK_PROMPTS[roleMode].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={sending}
                  onClick={() => void sendMessage(prompt)}
                  className="text-[11px] px-2.5 py-1 rounded-md bg-white dark:bg-[#08212C] border border-slate-200 dark:border-teal-400/20 text-slate-700 dark:text-teal-100 hover:border-teal-500 dark:hover:border-teal-300 transition-colors cursor-pointer disabled:opacity-50 text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage();
              }}
              className="p-4 border-t border-slate-200 dark:border-teal-400/15 bg-white dark:bg-[#031219] flex items-end gap-2"
            >
              <textarea
                ref={inputRef}
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about projects, SPPU CGPA, skills, or internships..."
                className="flex-1 resize-none rounded-xl bg-slate-100 dark:bg-[#061C26] border border-slate-200 dark:border-teal-400/20 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:border-teal-500 dark:focus:border-teal-400 outline-none"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Send message"
                className="px-3.5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-[#02121A] font-semibold transition-colors disabled:opacity-50 cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
