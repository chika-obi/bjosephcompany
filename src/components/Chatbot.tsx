import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, User, Bot, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface Message {
  role: 'user' | 'bot';
  content: string;
}

const SYSTEM_INSTRUCTION = `
You are a helpful customer assistant for B JOSEPH COMPANY LTD, a premium interior finishing company based in Port Harcourt, Nigeria. 
Your goal is to answer questions about our services and provide contact information.

Our Services include:
- Paint Production: Locally manufactured premium paints engineered for the West African climate. 
  * Process: Our paints are produced using high-grade pigments and weather-resistant polymers to ensure high opacity and zero chalking.
  * Quality: We prioritize eco-friendly, low-VOC formulations that are safe for indoor use.

Types of Finishes:
- Silk Finish: A luxurious, washable sheen that reflects light beautifully for a high-end feel.
- Matt Finish: A sophisticated, flat non-reflective finish that hides wall imperfections perfectly.
- Emulsion Finish: Our standard high-quality versatile paint for everyday luxury.
- Thylorean & Gravitex: Heavy-duty textured architectural finishes for external protection and artistic interior segments.
- Pop Ceiling: Precision-engineered geometric designs with integrated lighting systems.

Our Products include:
- Pop Cement, Silk Paint, Matt Paint, Emulsion Paint, Wall Screeding Putty, and Chemicals for Paint Production.

Contact Information:
- Address: No. 9 Ucher Street, Rumuosi, Port Harcourt, Rivers State.
- Phone/WhatsApp: +234 803 331 1751, +234 811 962 9004, +234 816 673 2390.

Always be polite, professional, and enthusiastic about interior design excellence.
Keep your responses concise and helpful. 
If you don't know the answer or for complex quotes, politely ask the user to contact us directly via phone or WhatsApp.
`;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: 'Welcome to B JOSEPH COMPANY LTD. How can I assist you with your interior design project today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY is not defined. Please check your environment variables.');
      }
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-flash-latest',
        contents: [...messages.map(m => (m.role === 'user' ? { role: 'user', parts: [{ text: m.content }] } : { role: 'model', parts: [{ text: m.content }] })), { role: 'user', parts: [{ text: userMessage }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      const botResponse = response.text || "I'm sorry, I encountered an issue. Please try calling us at +234 803 331 1751.";
      setMessages(prev => [...prev, { role: 'bot', content: botResponse }]);
    } catch (error) {
      console.error('Chatbot error:', error);
      setMessages(prev => [...prev, { role: 'bot', content: 'Apologies, I am having trouble connecting. Feel free to WhatsApp us directly at +234 803 331 1751!' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[200]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[350px] md:w-[400px] h-[500px] glass-card shadow-2xl rounded-3xl overflow-hidden flex flex-col border-white/20"
          >
            {/* Header */}
            <div className="p-5 gold-gradient flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-luxury-black/20 flex items-center justify-center p-1 border border-white/20">
                  <img src="/logo.jpeg" alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=100')} />
                </div>
                <div>
                  <h3 className="text-luxury-black font-bold text-sm">BJ Design Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse" />
                    <span className="text-[10px] text-luxury-black/70 font-bold uppercase tracking-wider">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-luxury-black hover:bg-black/10 p-2 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-luxury-black/40">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`mt-1 shrink-0 w-8 h-8 rounded-full flex items-center justify-center border ${
                      msg.role === 'user' ? 'bg-gold/10 border-gold/30 text-gold' : 'bg-white/5 border-white/10 text-white/50'
                    }`}>
                      {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-gold text-luxury-black font-medium rounded-tr-none' 
                        : 'bg-white/5 border border-white/10 text-white/80 rounded-tl-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[85%]">
                    <div className="mt-1 shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-white/50">
                      <Bot size={14} />
                    </div>
                    <div className="p-3 bg-white/5 border border-white/10 text-white/40 rounded-2xl rounded-tl-none flex items-center gap-2 italic">
                      <Loader2 size={14} className="animate-spin" />
                      Thinking...
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-luxury-black border-t border-white/10">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Ask about ceilings, paint, or quotes..." 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-gold/50 transition-all placeholder:text-white/20"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gold hover:bg-gold/10 rounded-lg transition-all disabled:opacity-30 disabled:hover:bg-transparent"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-[10px] text-white/20 mt-3 text-center uppercase tracking-widest">
                AI Assistant Powered by Gemini
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full gold-gradient shadow-2xl flex items-center justify-center text-luxury-black transition-all ${
          isOpen ? 'rotate-90' : 'rotate-0'
        }`}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-luxury-black rounded-full" />
        )}
      </motion.button>
    </div>
  );
}
