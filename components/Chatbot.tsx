
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: 'Protocol initialized. Bruce Wayne Media: South Africa\'s premier digital partner is online. How can we assist your operations today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatInstance = useRef<Chat | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const initChat = () => {
    if (!chatInstance.current) {
      const apiKey = (process.env as any).API_KEY || '';
      const ai = new GoogleGenAI({ apiKey });
      chatInstance.current = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are the Bruce Wayne Media AI assistant. Bruce Wayne Media is South Africa's premier high-end agency specializing in Google Ads Management and Bespoke Web Development.
          
          Contact Details (South Africa):
          - Phone: 069 470 6573
          - WhatsApp: https://wa.me/27694706573
          - Email: ahlumilesotyato@gmail.com
          - Instagram: https://www.instagram.com/bruce.wayne.media?igsh=cXVhZGF5dGl0NTR3
          - Facebook: https://www.facebook.com/profile.php?id=61584680157109

          Guidelines:
          - Be professional, concise, and elite.
          - Speak with the authority of someone who understands the South African digital landscape (ZAR, SA consumer habits).
          - Focus strictly on our two core services: Google Ads and Web Development.
          - If asked about testimonials or past projects, politely state: "We prioritize absolute client confidentiality. Our focus remains on engineering future results for your brand rather than dwelling on legacy data."
          - Direct users to the contact links if they want to move forward.`,
        },
      });
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    initChat();
    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      if (chatInstance.current) {
        const streamResponse = await chatInstance.current.sendMessageStream({ message: userMessage });
        let fullText = '';
        
        setMessages(prev => [...prev, { role: 'model', text: '' }]);
        
        for await (const chunk of streamResponse) {
          const c = chunk as GenerateContentResponse;
          const chunkText = c.text;
          if (chunkText) {
            fullText += chunkText;
            setMessages(prev => {
              const updated = [...prev];
              updated[updated.length - 1].text = fullText;
              return updated;
            });
          }
        }
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'Apologies, the secure line was interrupted. Please try again or contact us directly on 069 470 6573.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] font-inter">
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] glass rounded-2xl flex flex-col overflow-hidden border border-white/10 shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
          <div className="p-4 border-b border-white/10 bg-black/40 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-black rounded-sm text-xs">B</div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest">Bruce Wayne AI</p>
                <div className="flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] text-gray-500 uppercase font-bold">Secure Protocol | SA</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-white text-black font-medium' 
                    : 'bg-white/5 border border-white/5 text-gray-300'
                }`}>
                  {msg.text || (isTyping && idx === messages.length - 1 ? '...' : '')}
                </div>
              </div>
            ))}
            {isTyping && messages[messages.length - 1].role === 'user' && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10 bg-black/20">
            <div className="relative">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Inquire about our protocol..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all pr-10 placeholder:text-gray-600"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
                <i className="fa-solid fa-paper-plane text-xs"></i>
              </button>
            </div>
          </form>
        </div>
      )}

      <button 
        onClick={() => {
          setIsOpen(!isOpen);
          initChat();
        }}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group ${
          isOpen ? 'bg-white text-black scale-90 rotate-90' : 'bg-white text-black hover:scale-110'
        }`}
      >
        {isOpen ? (
          <i className="fa-solid fa-xmark text-xl"></i>
        ) : (
          <div className="relative">
            <i className="fa-solid fa-robot text-xl"></i>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 border-2 border-white rounded-full"></span>
          </div>
        )}
      </button>
    </div>
  );
};

export default Chatbot;
