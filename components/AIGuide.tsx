import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { sendMessageToYuanChengJiu } from '../services/geminiService';

const AIGuide: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0',
      role: 'model',
      text: '你好，我是元承久。你可以询问我关于北京四中的百年历史、杰出校友，或是王贵元先生的教育思想。',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Call API
    const responseText = await sendMessageToYuanChengJiu(
      userMsg.text,
      messages.map(m => ({ role: m.role, text: m.text }))
    );

    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const renderTextWithCitations = (text: string) => {
    // Regex to find citations e.g., 【档案引证：XXX】
    const parts = text.split(/(【档案引证：[^】]+】)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('【档案引证：')) {
        return (
          <span key={index} className="inline-block text-[#D4AF37] font-bold text-[10px] mx-1 border border-[#D4AF37]/50 px-1 rounded bg-[#D4AF37]/10 tracking-tighter">
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Hologram Header */}
      <div className="relative h-48 w-full flex justify-center items-end pb-4 shrink-0 overflow-visible">
        <div className="absolute inset-0 bg-gradient-to-b from-[#A5F3FC]/10 to-transparent"></div>
        <div className="w-32 h-32 rounded-full relative z-10 hologram">
           <img 
            src="https://picsum.photos/seed/ai/200/200" 
            alt="AI Avatar" 
            className="w-full h-full object-cover rounded-full opacity-80 mix-blend-screen" 
            style={{ filter: 'grayscale(100%) sepia(100%) hue-rotate(170deg) saturate(300%)' }}
           />
           <div className="absolute inset-0 rounded-full border border-[#A5F3FC]/50 shadow-[0_0_20px_#A5F3FC]"></div>
        </div>
        <div className="absolute bottom-2 text-center">
            <h2 className="text-[#A5F3FC] text-sm tracking-widest font-bold text-glow">元承久 AI</h2>
            <p className="text-[10px] text-white/50">历史档案智能导师</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] p-4 rounded-xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-[#A5F3FC]/10 border border-[#A5F3FC]/30 text-[#A5F3FC] rounded-tr-none' 
                  : 'glass-panel text-gray-200 rounded-tl-none border-l-2 border-l-[#D4AF37]'
              }`}
            >
              {msg.role === 'model' ? (
                 <div className="font-serif">
                   {renderTextWithCitations(msg.text)}
                 </div>
              ) : (
                 msg.text
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start w-full">
             <div className="glass-panel p-3 rounded-xl rounded-tl-none flex gap-1 items-center">
                <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce delay-100"></div>
                <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce delay-200"></div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 glass-panel border-t border-[#D4AF37]/20 shrink-0">
        <div className="flex gap-2 mb-3 overflow-x-auto pb-1 scrollbar-hide">
            <button onClick={() => setInput("四中最近一位杰出校友是谁？")} className="whitespace-nowrap px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full text-[10px] text-[#D4AF37] hover:bg-[#D4AF37]/20 transition">
              杰出校友
            </button>
            <button onClick={() => setInput("王贵元先生如何看待自主创新？")} className="whitespace-nowrap px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full text-[10px] text-[#D4AF37] hover:bg-[#D4AF37]/20 transition">
              王贵元教育理念
            </button>
            <button onClick={() => setInput("1907年发生了什么？")} className="whitespace-nowrap px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full text-[10px] text-[#D4AF37] hover:bg-[#D4AF37]/20 transition">
              建校历史
            </button>
        </div>
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="询问校史、档案或精神..."
            className="w-full bg-black/40 border border-[#A5F3FC]/20 text-white rounded-full py-3 pl-4 pr-12 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/50 placeholder-white/20 text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="absolute right-2 p-2 bg-[#D4AF37] rounded-full text-[#1A1A2E] hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIGuide;
