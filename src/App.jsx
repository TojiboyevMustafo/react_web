import React, { useState } from 'react';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  const workalert = () => {
    alert("Siz tugmani bosdingiz");
  };

  return (
    <div className="container">
      <button className="main-btn" onClick={toggleModal}>
        Oynani ochish
      </button>

      {isOpen && (
        <div className="in-modal">
          <h3>Shart!</h3>
          <p>Bu yerda qo'shimcha amallar bajarish mumkin.</p>
          
          <button className="alert-btn" onClick={workalert}>
            Meni bosing
          </button>

          <button className="close-btn" onClick={toggleModal}>
            Yopish
          </button>
        </div>
      )}
    </div>
  );
}

export default App;