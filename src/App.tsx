import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Terminal, 
  Cpu, 
  ShieldCheck, 
  Paperclip, 
  Code, 
  Zap, 
  Trash2,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

interface Message {
  id: number;
  sender: 'user' | 'system';
  text: string;
  isCode?: boolean;
  timestamp: string;
}

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'system', text: 'CONNECTION_ESTABLISHED. System active. Waiting for input...', timestamp: '08:00' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      sender: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');

    // Slash Commands
    if (currentInput.startsWith('/')) {
      handleCommand(currentInput);
      return;
    }

    // AI Response Simulation
    setIsTyping(true);
    await new Promise(r => setTimeout(r, 1500));
    
    const systemMsg: Message = {
      id: Date.now() + 1,
      sender: 'system',
      text: `Acknowledged. Processing "${currentInput}"... Data injected into main node.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, systemMsg]);
    setIsTyping(false);
  };

  const handleCommand = (cmd: string) => {
    const command = cmd.toLowerCase().split(' ')[0];
    switch (command) {
      case '/clear':
        setMessages([{ id: Date.now(), sender: 'system', text: 'BUFFER_CLEARED. History wiped.', timestamp: '--:--' }]);
        break;
      case '/help':
        setMessages(prev => [...prev, { 
          id: Date.now(), 
          sender: 'system', 
          text: 'AVAILABLE_COMMANDS: /clear, /help, /code, /status', 
          timestamp: '--:--' 
        }]);
        break;
      case '/code':
        setMessages(prev => [...prev, { 
          id: Date.now(), 
          sender: 'system', 
          text: 'const injector = () => { return "Neural Link Active" };', 
          isCode: true,
          timestamp: '--:--' 
        }]);
        break;
      default:
        setMessages(prev => [...prev, { id: Date.now(), sender: 'system', text: 'UNKNOWN_COMMAND. Type /help for list.', timestamp: '--:--' }]);
    }
  };

  return (
    <div className="chat-container">
      <div className="bg-glow">DASH_DASH_2026</div>
      
      {/* Sidebar */}
      <aside className="sidebar glass-panel">
        <div className="sidebar-header">
          <Zap color="var(--accent-cyan)" size={24} />
          <h2>Nodes</h2>
        </div>
        <div className="node-list">
          <div className="node-item active">
            <Cpu size={18} />
            <span>Main_Core</span>
            <div className="status-pulse"></div>
          </div>
          <div className="node-item">
            <ShieldCheck size={18} />
            <span>Security_Layer</span>
          </div>
          <div className="node-item">
            <Terminal size={18} />
            <span>Legacy_Terminal</span>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="chat-main">
        <header className="chat-header glass-panel">
          <div className="header-info">
            <h1>Dash-Dash Chat</h1>
            <span className="sub-text">Protocol: SECURE_V3</span>
          </div>
          <div className="header-actions">
            <Maximize2 size={18} />
            <Trash2 size={18} onClick={() => handleCommand('/clear')} style={{ cursor: 'pointer' }} />
          </div>
        </header>

        <div className="messages-area" ref={scrollRef}>
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`message-wrapper ${msg.sender}`}
              >
                <div className={`message glass-panel ${msg.isCode ? 'code-msg' : ''}`}>
                  <div className="msg-header">
                    <span className="sender-tag">{msg.sender.toUpperCase()}</span>
                    <span className="time-tag">{msg.timestamp}</span>
                  </div>
                  {msg.isCode ? (
                    <code>{msg.text}</code>
                  ) : (
                    <p>{msg.text}</p>
                  )}
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="typing-indicator"
              >
                SYSTEM_ANALYZING...
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <footer className="input-area glass-panel">
          <button className="icon-btn"><Paperclip size={20} /></button>
          <button className="icon-btn"><Code size={20} onClick={() => setInput('/code ')} /></button>
          <input 
            type="text" 
            placeholder="Type command or message..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="send-btn" onClick={handleSend}>
            <Send size={20} />
          </button>
        </footer>
      </main>
    </div>
  );
}

export default App;
