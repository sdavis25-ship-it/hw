import React, { useState } from 'react';

export default function App() {
  const [showAlert, setShowAlert] = useState(false);

  function showWarning() {
    setShowAlert(true);
  }

  function hideWarning() {
    setShowAlert(false);
  }

  return (
    <div>
      {showAlert && (
        <div data-testid="alert" id="alert">
          <h2>Are you sure?</h2>
          <p>These changes can't be reverted!</p>
          <button onClick={hideWarning}>Proceed</button>
        </div>
      )}

      <button onClick={showWarning}>Delete</button>
    </div>
  );
}
