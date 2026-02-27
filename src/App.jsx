import React, { useState } from 'react'; // <-- useState इम्पोर्ट करें
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'; 
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
// import Explore from './pages/Explore';

export default function App() {
  // 1. State अब यहाँ App.jsx में है
  const [isChatActive, setIsChatActive] = useState(false);

  return (
    <Router>
      <div className="app-container">
        
        {/* 2. Global Header में डायनामिक क्लास 'global-header-rounded' लगा दी */}
        <div className={`global-header ${isChatActive ? 'global-header-rounded' : ''}`}>
          <TopNav />
        </div>

        <div className="main-content">
          <Routes>
            {/* 3. Home को props के ज़रिये State और Function भेज दें */}
            <Route 
              path="/" 
              element={<Home isChatActive={isChatActive} setIsChatActive={setIsChatActive} />} 
            />
            {/* <Route path="/explore" element={<Explore />} /> */}
          </Routes>
        </div>

        <BottomNav />

      </div>
    </Router>
  );
}