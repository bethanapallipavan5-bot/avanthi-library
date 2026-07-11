import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, Bot, User as UserIcon, Loader2, BookOpen, Brain, RefreshCw } from 'lucide-react';
import { Book, User } from '../types';

interface AIHelperProps {
  student: User | null;
  onViewBook: (bookId: string) => void;
  accentClass: string;
  btnAccentClass: string;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function AIHelper({ student, onViewBook, accentClass, btnAccentClass }: AIHelperProps) {
  const [activeTab, setActiveTab] = useState<'recs' | 'chat'>('recs');
  const [recsLoading, setRecsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Book[]>([]);
  const [rationale, setRationale] = useState('');
  
  // Chat state
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! I am Lumina, your Smart Library Assistant. I can recommend books, clarify library borrowing guidelines, check late fees, or help navigate our catalog. How can I assist you today?" }
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Fetch recommendations
  const fetchRecommendations = async () => {
    if (!student) return;
    setRecsLoading(true);
    try {
      const response = await fetch('/api/gemini/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: student.id })
      });
      const data = await response.json();
      if (data.recommendations) {
        setRecommendations(data.recommendations);
        setRationale(data.rationale);
      }
    } catch (e) {
      console.error("Failed to load recommendations", e);
    } finally {
      setRecsLoading(false);
    }
  };

  useEffect(() => {
    if (student && recommendations.length === 0) {
      fetchRecommendations();
    }
  }, [student]);

  // Send message
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userMsg = chatInput.trim();
    setChatInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          chatHistory: messages
        })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'model', text: data.reply || "I couldn't process that response. Please try again." }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting to the smart library core right now. Let's try again in a bit!" }]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xl overflow-hidden h-[600px] flex flex-col" id="ai-assistant">
      {/* Banner / Header */}
      <div className={`bg-gradient-to-r ${accentClass} p-5 text-white flex items-center justify-between`}>
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md">
            <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight">Lumina Campus AI Hub</h2>
            <p className="text-xs text-white/80">Powered by Gemini - Personalized Academic Companion</p>
          </div>
        </div>
        
        {/* Tab Controls */}
        <div className="flex bg-white/15 backdrop-blur-md p-1 rounded-lg border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab('recs')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors ${activeTab === 'recs' ? 'bg-white text-slate-950 shadow-sm' : 'hover:bg-white/10'}`}
          >
            Smart Reading Path
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors ${activeTab === 'chat' ? 'bg-white text-slate-950 shadow-sm' : 'hover:bg-white/10'}`}
          >
            Lumina Assistant
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-5 bg-slate-50/50 dark:bg-slate-950/20">
        {activeTab === 'recs' ? (
          <div className="space-y-5 h-full flex flex-col">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-500" />
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">Personalized Curriculum Matches</h3>
              </div>
              <button 
                onClick={fetchRecommendations}
                disabled={recsLoading}
                className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${recsLoading ? 'animate-spin' : ''}`} />
                Recalculate
              </button>
            </div>

            {recsLoading ? (
              <div className="flex-1 flex flex-col items-center justify-center py-10">
                <Loader2 className={`w-8 h-8 text-slate-600 animate-spin`} />
                <p className="text-sm text-gray-500 mt-2 font-mono">Lumina is mapping catalog vectors...</p>
              </div>
            ) : (
              <div className="space-y-4 flex-1 overflow-y-auto pr-1">
                {rationale && (
                  <div className="bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 p-4 rounded-xl text-sm leading-relaxed flex gap-3">
                    <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block mb-0.5">Lumina's Analytical Rationale:</span>
                      {rationale}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {recommendations.map(book => (
                    <div 
                      key={book.id}
                      className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-4 rounded-xl shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
                    >
                      <div>
                        <img 
                          src={book.coverImage} 
                          alt={book.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-32 object-cover rounded-lg mb-3 border border-gray-100 dark:border-slate-800"
                        />
                        <span className="text-[10px] uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded font-mono font-medium">
                          {book.category}
                        </span>
                        <h4 className="font-bold text-gray-900 dark:text-white text-sm mt-1.5 line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {book.title}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">by {book.author}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                          {book.description}
                        </p>
                      </div>

                      <button
                        onClick={() => onViewBook(book.id)}
                        className={`w-full mt-4 flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg text-white bg-gradient-to-r ${btnAccentClass} hover:opacity-90 transition-opacity`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Explore Chapter Details
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col justify-between">
            {/* Conversation Log */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${m.role === 'user' ? 'bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'}`}>
                    {m.role === 'user' ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4 text-emerald-500" />}
                  </div>
                  <div className={`p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    m.role === 'user' 
                      ? 'bg-slate-900 text-white rounded-tr-none' 
                      : 'bg-white dark:bg-slate-900 text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-slate-800 rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              
              {chatLoading && (
                <div className="flex gap-3 max-w-[80%]">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-3.5 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                    <Loader2 className="w-4 h-4 text-slate-400 animate-spin" />
                    <span className="text-xs text-gray-400 font-mono">Lumina is crafting response...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Form */}
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about books, rules, working hours, or renewals..."
                className="flex-1 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                disabled={chatLoading}
              />
              <button
                type="submit"
                disabled={chatLoading || !chatInput.trim()}
                className={`p-3 rounded-xl text-white bg-gradient-to-r ${btnAccentClass} hover:opacity-90 transition-opacity disabled:opacity-40 flex items-center justify-center shrink-0`}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
