import React from 'react';
import './App.css';
// Import the component from your chatbot.tsx file
import Chatbot from './frontend/chatbot.tsx';

function App() {
  return (
    // The main container for your app
    <div className="App">
      {/* Render your Chatbot component here */}
      <Chatbot />
    </div>
  );
}

export default App;
