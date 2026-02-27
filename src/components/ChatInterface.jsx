import React, { useState, useRef, useEffect } from 'react';

export default function ChatInterface({ isExpanded, onStartChat }) {
  // --- Chat Logic (pichhle turn wala same rakhein) ---
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); };
  useEffect(() => { scrollToBottom(); }, [messages]);

  const handleSend = () => {
    if (inputText.trim() === '') return;
    onStartChat(); // expand UI
    const newUserMsg = { id: Date.now(), text: inputText, sender: 'user' };
    setMessages((prev) => [...prev, newUserMsg]);
    setInputText(''); 
    setTimeout(() => {
      const botMsg = { id: Date.now()+1, text: "Helly here! You said: " + newUserMsg.text, sender: 'bot' };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  };

  const handleKeyPress = (e) => { if (e.key === 'Enter') handleSend(); };
  // --------------------------------------------------

  return (
    // YEH HAI WO MAIN BLUE CONTAINER JO EXPAND HOGA
    <div className={`expanding-chat-container ${isExpanded ? 'chat-expanded' : ''}`}>
      
      {/* 1. Chat History: Isi blue container ke andar upar dikhegi jab expand ho */}
      {isExpanded && (
        <div className="chat-history">
           {messages.length === 0 ? (
             <div className="chat-placeholder">Start typing to chat...</div>
           ) : (
             <div className="message-list">
               {messages.map((msg) => (
                 <div key={msg.id} className={`message-row ${msg.sender === 'user' ? 'row-user' : 'row-bot'}`}>
                   <div className={`chat-bubble ${msg.sender === 'user' ? 'bubble-user' : 'bubble-bot'}`}>
                     {msg.text}
                   </div>
                 </div>
               ))}
               <div ref={messagesEndRef} />
             </div>
           )}
        </div>
      )}

      {/* 2. Input Controls: Yeh hamesha blue container ke bottom mein raheinge */}
      <div className="chat-controls-wrapper">
        <div className="chat-input-box">
          <input 
            type="text" 
            placeholder="Ask from your chapter..." 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            onFocus={onStartChat} // click karte hi animation start
          />
          <button className="btn-send" onClick={handleSend}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          </button>
        </div>

        <div className="chat-dropdown">
          <span>1. Chapter one</span>
          <span>▲</span>
        </div>
      </div>
    </div>
  );
}