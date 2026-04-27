import React, { useState } from 'react';

export default function App() {
  const [isActive, setIsActive] = useState(false);

  function toggleStyle() {
    setIsActive(true);
  }

  return (
    <div>
      <p className={isActive ? 'active' : ''}>Style me!</p>
      <button onClick={toggleStyle}>Toggle style</button>
    </div>
  );
}
