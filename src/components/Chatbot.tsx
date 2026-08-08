import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/reducers';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageCircle, X, Send, Loader2, FileText, HelpCircle, Clock, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type Message = { role: 'user' | 'assistant'; content: string };

export const Chatbot = () => {
  const location = useLocation();
  const { user } = useSelector((state: RootState) => ({ user: state.user }));
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Hide chatbot on login page or for super admin
  if (location.pathname === '/' || user?.role === 'SUPER ADMIN') {
    return null;
  }

  const handleQuickQuestion = (question: string) => {
    const newMessages = [...messages, { role: 'user' as const, content: question }];
    setMessages(newMessages);
    setIsLoading(true);
    
    // Simulate response (static UI only)
    setTimeout(() => {
      setMessages([...newMessages, { 
        role: 'assistant', 
        content: 'Chat functionality is currently being set up. Our team is working on connecting the backend services. Please check back soon!' 
      }]);
      setIsLoading(false);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    const userInput = input;
    const newMessages = [...messages, { role: 'user' as const, content: userInput }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    
    // Simulate response (static UI only)
    setTimeout(() => {
      setMessages([...newMessages, { 
        role: 'assistant', 
        content: 'Chat functionality is currently being set up. Our team is working on connecting the backend services. Please check back soon!' 
      }]);
      setIsLoading(false);
    }, 1000);
  };

  const handleReset = () => {
    setMessages([]);
    setInput('');
  };

  return (
    <>
      {/* Floating Icon */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50"
          style={{ backgroundColor: '#00B4BE', color: 'white' }}
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[600px] shadow-2xl flex flex-col z-50 border-0 bg-white overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5" style={{ backgroundColor: '#00B4BE' }}>
            <div className="flex items-center gap-3">
              {messages.length > 0 && (
                <Button
                  onClick={handleReset}
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-white hover:bg-white/20"
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              )}
              <div className="flex flex-col gap-0.5">
                <h3 className="font-semibold text-white text-lg">VerifyX Assistant</h3>
                <p className="text-white/95 text-sm">Always here to help</p>
              </div>
            </div>
            <Button
              onClick={() => setIsOpen(false)}
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6" style={{ backgroundColor: '#f5f5f5' }}>
            {messages.length === 0 && (
              <>
                <div className="bg-white rounded-xl px-6 py-4 shadow-sm">
                  <p className="text-gray-800 font-medium mb-2">Hello! I'm your VerifyX assistant. How can I help you today?</p>
                  <p className="text-gray-400 text-xs">06:11 pm</p>
                </div>
                
                <div>
                  <p className="text-center text-gray-500 font-medium mb-4">Quick Questions</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => handleQuickQuestion('Check Eligibility')}
                      className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-3 border border-gray-100"
                    >
                      <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E6F7F8' }}>
                        <FileText className="h-6 w-6" style={{ color: '#00B4BE' }} />
                      </div>
                      <span className="text-gray-700 font-medium">Check Eligibility</span>
                    </button>
                    
                    <button
                      onClick={() => handleQuickQuestion('Common FAQs')}
                      className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-3 border border-gray-100"
                    >
                      <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E6F7F8' }}>
                        <HelpCircle className="h-6 w-6" style={{ color: '#00B4BE' }} />
                      </div>
                      <span className="text-gray-700 font-medium">Common FAQs</span>
                    </button>
                    
                    <button
                      onClick={() => handleQuickQuestion('Process Guide')}
                      className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-3 border border-gray-100"
                    >
                      <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E6F7F8' }}>
                        <FileText className="h-6 w-6" style={{ color: '#00B4BE' }} />
                      </div>
                      <span className="text-gray-700 font-medium">Process Guide</span>
                    </button>
                    
                    <button
                      onClick={() => handleQuickQuestion('Check Status')}
                      className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-3 border border-gray-100"
                    >
                      <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E6F7F8' }}>
                        <Clock className="h-6 w-6" style={{ color: '#00B4BE' }} />
                      </div>
                      <span className="text-gray-700 font-medium">Check Status</span>
                    </button>
                  </div>
                </div>
              </>
            )}
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={cn(
                  'flex',
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                <div
                  className={cn(
                    'max-w-[80%] rounded-xl px-5 py-3 shadow-sm',
                    msg.role === 'user'
                      ? 'text-white'
                      : 'bg-white text-gray-800'
                  )}
                  style={msg.role === 'user' ? { backgroundColor: '#00B4BE' } : {}}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white rounded-xl px-5 py-3 shadow-sm">
                  <Loader2 className="h-4 w-4 animate-spin" style={{ color: '#00B4BE' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-gray-200">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                disabled={isLoading}
                className="flex-1 bg-white border-gray-200 rounded-lg px-4 py-2 text-gray-700 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
              />
              <Button 
                type="submit" 
                disabled={isLoading || !input.trim()} 
                size="icon"
                className="text-white h-12 w-12 rounded-xl"
                style={{ backgroundColor: '#00B4BE' }}
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </form>
        </Card>
      )}
    </>
  );
};
