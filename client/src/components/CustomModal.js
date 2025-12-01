// CustomModal.js
import React from 'react';
import './CustomModal.css'; // Create a CSS file for styling

const CustomModal = ({ open, onClose, title, children }) => {
  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{title}</h2>
        <button className="close-button" onClick={onClose}>X</button>
        {children}
      </div>
    </div>
  );
};

export default CustomModal;