import React, { useState } from 'react';
import './Part.css';

const Modal = ({ isOpen, onClose }) => {
  const [phoneNumber, setPhoneNumber] = useState('');

  if (!isOpen) return null;

  const handleLogin = () => {
    alert(`Telefon raqam: ${phoneNumber}`);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button className="close-btn" onClick={onClose}>✖️</button>
         <h1 className='modal-title'>BIZ BILAN BOG'LANISH </h1>
         <p><a className='modal-subtitle' href="+998975030513">+998 97 503 05 13</a></p>
         <input 
         type="text" 
         value={phoneNumber}
         className='modal-input '
         onChange={(e)=>setPhoneNumber(e.target.value)}
         />
         <button type='submit' className='modal-login-btn' onClick={handleLogin}>qoshish</button>
         <div className="modal-footer">
          <span>У вас нет аккаунта?</span>
          <a href="#" className="modal-link">Регистрация</a>
        </div>
      </div>
    </div>
  );
};

export default Modal;
