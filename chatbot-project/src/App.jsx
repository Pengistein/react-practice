import { useState, useEffect } from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from './components/ChatMessages'
import { Chatbot } from 'supersimpledev'
import './App.css'



function App() {
  const [chatMessages, setChatMessages] = useState(localStorage.getItem('chatMessages') ? JSON.parse(localStorage.getItem('chatMessages')) : []);
  // const [chatMessages, setChatMessages] = array;
  // const chatMessages = array[0];
  // const setChatMessages = array[1];

  useEffect(()=>{
    Chatbot.addResponses({
      "hello": "Hi there!",
      "world diplomacy is gay": "no, you are gay!"
    });
  }, [])

  useEffect(()=>{
    localStorage.setItem('chatMessages', JSON.stringify(chatMessages));
  }, [chatMessages])

  return (
    <div className="app-container">
      {chatMessages.length === 0 && <p className="welcome-message">Welcome to chatbot project! Send a message using the textbox below.</p>}
      <ChatMessages
        chatMessages={chatMessages}
      />

      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}
export default App
