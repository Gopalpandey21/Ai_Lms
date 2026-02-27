import React from 'react';
import heroMp4 from '../assets/ai.mp4'; 

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-img-box">
        <video src={heroMp4}
        autoPlay
        loop
        muted
        className="hero-video"
        ></video>
      </div>
    </div>
  );
}