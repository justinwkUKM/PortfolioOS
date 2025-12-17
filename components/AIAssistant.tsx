import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { generateResponse } from '../services/gemini';
import { ChatMessage } from '../types';

const SUGGESTED_PROMPTS = [
  "What is your experience with Quantum Computing?",
  "Tell me about the AI Augmented SOC project.",
  "How do you approach AI Governance?",
  "Summarize your leadership style."
];

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Greetings. I am the digital construct of Waqas. I can provide detailed insights into my research, projects, and expertise in AI & HCI. How may I assist you?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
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
        className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.05)] flex flex-col h-full"
      >
        {/* Header */}
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse" />
              <div className="absolute inset-0 w-2 h-2 bg-neon-cyan rounded-full animate-ping opacity-75" />
            </div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-400">Assistant Core_v4.2</h2>
          </div>
          <div className="text-[9px] font-mono text-neon-purple uppercase">Neural Link Established</div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-grid-pattern bg-opacity-5">
          {messages.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${msg.role === 'model' ? 'border-neon-purple/30 bg-neon-purple/10 text-neon-purple' : 'border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan'}`}>
                {msg.role === 'model' ? <Bot size={16} /> : <User size={16} />}
              </div>
              
              <div className={`max-w-[85%] p-4 rounded-xl font-body text-sm leading-relaxed ${
                msg.role === 'model' 
                  ? 'bg-white/[0.03] border border-white/5 text-gray-300' 
                  : 'bg-neon-cyan/5 border border-neon-cyan/20 text-white'
              }`}>
                <ReactMarkdown 
                  components={{
                    strong: ({node, ...props}) => <span className="text-neon-cyan font-bold" {...props} />,
                    p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />
                  }}
                >
                  {msg.text}
                </ReactMarkdown>
                {msg.isStreaming && <span className="inline-block w-1 h-4 bg-neon-cyan animate-pulse ml-1 align-middle"/>}
              </div>
            </motion.div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Prompt Suggestions */}
        {!loading && (
           <div className="px-6 py-3 flex flex-wrap gap-2 border-t border-white/5">
              {SUGGESTED_PROMPTS.map(p => (
                <button 
                  key={p} 
                  onClick={() => handleSend(p)}
                  className="text-[10px] bg-white/[0.02] hover:bg-neon-cyan/10 border border-white/10 hover:border-neon-cyan/50 text-gray-500 hover:text-white px-3 py-1 rounded-full transition-all uppercase tracking-wider font-mono"
                >
                  {p}
                </button>
              ))}
           </div>
        )}

        {/* Input Area */}
        <div className="p-4 bg-white/[0.01]">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
              placeholder="Query memory banks..."
              className="flex-1 bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-neon-cyan/40 font-mono text-xs placeholder:opacity-30"
              disabled={loading}
            />
            <button 
              onClick={() => handleSend(input)}
              disabled={loading || !input.trim()}
              className="bg-neon-cyan/10 hover:bg-neon-cyan/20 text-neon-cyan px-4 rounded-lg border border-neon-cyan/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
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