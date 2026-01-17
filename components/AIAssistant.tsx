
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { generateResponse } from '../services/gemini';
import { ChatMessage } from '../types';

const SUGGESTED_PROMPTS = [
  "What is Waqas experience with Quantum Computing?",
  "Tell me about the AI Augmented SOC project.",
  "How do you approach AI Governance?",
  "Summarize Waqas leadership style."
];

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Greetings. I am the digital construct of Waqas. I can provide detailed insights into his research, projects, and expertise in AI & HCI. How may I assist you?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isAutoScrollEnabled = useRef(true);

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
    isAutoScrollEnabled.current = isAtBottom;
  };

  const scrollToBottom = (force = false) => {
    if (scrollContainerRef.current && (isAutoScrollEnabled.current || force)) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    isAutoScrollEnabled.current = true;

    try {
      const historyForAI = messages.map(m => ({ role: m.role, text: m.text }));
      const result = await generateResponse(text, historyForAI);
      
      let fullResponse = "";
      setMessages(prev => [...prev, { role: 'model', text: '', timestamp: new Date(), isStreaming: true }]);

      for await (const chunk of result) {
        const chunkText = chunk.text || "";
        fullResponse += chunkText;
        
        setMessages(prev => {
          const newHistory = [...prev];
          const lastMsg = newHistory[newHistory.length - 1];
          if (lastMsg.role === 'model' && lastMsg.isStreaming) {
             lastMsg.text = fullResponse;
          }
          return newHistory;
        });
      }
      
      setMessages(prev => {
        const newHistory = [...prev];
        const lastMsg = newHistory[newHistory.length - 1];
        lastMsg.isStreaming = false;
        return newHistory;
      });

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Connection interrupted. Secure channel offline. Please check API key configuration.", timestamp: new Date() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full relative h-[600px] lg:h-[700px]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white/60 dark:bg-black/60 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-xl dark:shadow-[0_0_50px_rgba(0,240,255,0.05)] flex flex-col h-full transition-colors duration-500"
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-100 dark:border-white/5 flex items-center justify-between bg-slate-50/50 dark:bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-2 h-2 bg-cyan-700 dark:bg-neon-cyan rounded-full animate-pulse" />
              <div className="absolute inset-0 w-2 h-2 bg-cyan-700 dark:bg-neon-cyan rounded-full animate-ping opacity-75" />
            </div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 dark:text-gray-400 font-bold">Assistant Core_v4.2</h2>
          </div>
          <div className="text-[9px] font-mono text-neon-purple uppercase font-bold">Neural Link Established</div>
        </div>

        {/* Chat Area */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-grid-pattern bg-opacity-5 scroll-smooth"
        >
          {messages.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-500 ${msg.role === 'model' ? 'border-neon-purple/30 bg-neon-purple/10 text-neon-purple' : 'border-cyan-700/30 dark:border-neon-cyan/30 bg-cyan-700/10 dark:bg-neon-cyan/10 text-cyan-700 dark:text-neon-cyan'}`}>
                {msg.role === 'model' ? <Bot size={16} /> : <User size={16} />}
              </div>
              
              <div className={`max-w-[85%] p-4 rounded-xl font-body text-sm leading-relaxed transition-colors duration-500 ${
                msg.role === 'model' 
                  ? 'bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 text-slate-700 dark:text-gray-300' 
                  : 'bg-cyan-700/5 dark:bg-neon-cyan/5 border border-cyan-700/20 dark:border-neon-cyan/20 text-slate-900 dark:text-white'
              }`}>
                <ReactMarkdown 
                  components={{
                    strong: ({node, ...props}) => <span className="text-cyan-700 dark:text-neon-cyan font-bold" {...props} />,
                    p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />
                  }}
                >
                  {msg.text}
                </ReactMarkdown>
                {msg.isStreaming && <span className="inline-block w-1 h-4 bg-cyan-700 dark:bg-neon-cyan animate-pulse ml-1 align-middle"/>}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Prompt Suggestions */}
        {!loading && (
           <div className="px-6 py-3 flex flex-wrap gap-2 border-t border-slate-100 dark:border-white/5 bg-slate-50/30 dark:bg-transparent">
              {SUGGESTED_PROMPTS.map(p => (
                <button 
                  key={p} 
                  onClick={() => handleSend(p)}
                  className="text-[9px] sm:text-[10px] bg-white dark:bg-white/[0.02] hover:bg-cyan-700/10 dark:hover:bg-neon-cyan/10 border border-slate-200 dark:border-white/10 hover:border-cyan-700/50 dark:hover:border-neon-cyan/50 text-slate-400 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white px-3 py-1 rounded-full transition-all uppercase tracking-wider font-mono font-bold shadow-sm dark:shadow-none"
                >
                  {p}
                </button>
              ))}
           </div>
        )}

        {/* Input Area */}
        <div className="p-4 bg-slate-50/50 dark:bg-white/[0.01]">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
              placeholder="Query memory banks..."
              className="flex-1 bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-lg px-4 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-700/40 dark:focus:border-neon-cyan/40 font-mono text-xs placeholder:opacity-30 shadow-inner dark:shadow-none transition-colors duration-500"
              disabled={loading}
            />
            <button 
              onClick={() => handleSend(input)}
              disabled={loading || !input.trim()}
              className="bg-cyan-700/10 dark:bg-neon-cyan/10 hover:bg-cyan-700/20 dark:hover:bg-neon-cyan/20 text-cyan-700 dark:text-neon-cyan px-4 rounded-lg border border-cyan-700/30 dark:border-neon-cyan/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
            >
              {loading ? <Sparkles className="animate-spin" size={16} /> : <Send size={16} />}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AIAssistant;
