import React from 'react';
import { Link } from 'react-router-dom'; // <--- React Router से Link import करें
import bookGif from '../assets/book.gif'; 

export default function BottomNav() {
  return (
    <div className="bottom-nav">
      
      {/* लेफ्ट साइड के आइकॉन (इन पर भी आप बाद में अलग Link लगा सकते हैं) */}
      <img src={bookGif} alt="Nav Left 1" className="nav-gif" />
      <img src={bookGif} alt="Nav Left 2" className="nav-gif" />
      
      {/* सेंटर वाला आइकॉन (इस पर Home Page का Link लगा दिया है) */}
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div className="nav-center-wrapper">
          <img src="/gifs/center.gif" alt="Center" className="nav-center-gif" />
        </div>
      </Link>
      
      {/* राइट साइड के आइकॉन */}
      <img src={bookGif} alt="Nav Right 1" className="nav-gif" />
      <img src={bookGif} alt="Nav Right 2" className="nav-gif" />
      
    </div>
  );
}