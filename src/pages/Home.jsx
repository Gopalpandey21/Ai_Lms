import React from 'react';
import Hero from '../components/Hero';
import ActionButtons from '../components/ActionButtons';
import ChatInterface from '../components/ChatInterface';

// Props (isChatActive, setIsChatActive) को रिसीव करें
export default function Home({ isChatActive, setIsChatActive }) {
  
  const startChat = () => setIsChatActive(true);

  return (
    <div className="home-page-wrapper">
      
      <div className={`collapsible-section home-hero-wrapper ${isChatActive ? 'section-collapsed' : ''}`}>
        <Hero />
      </div>

      <div className={`collapsible-section ${isChatActive ? 'section-collapsed' : ''}`}>
        <ActionButtons onStartChat={startChat} />
      </div>

      <ChatInterface isExpanded={isChatActive} onStartChat={startChat} />
      
    </div>
  );
}