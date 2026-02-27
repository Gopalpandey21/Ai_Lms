import React from 'react';

export default function ActionButtons({ onStartChat }) {
  return (
    <div className="action-buttons">
      <button onClick={onStartChat} className="btn-action">Clarify Chapter</button>
      <button onClick={onStartChat} className="btn-action">Generate Question paper</button>
    </div>
  );
}