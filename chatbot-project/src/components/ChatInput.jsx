import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import dayjs from 'dayjs';
import LoadingSpinner from '../assets/loading-spinner.gif';
import './ChatInput.css';
export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  function saveInputText(event) {
    setInputText(event.target.value);
  }
  async function sendMessage() {
    if (isLoading || inputText === '') {
      return;
    }
    
    setIsLoading(true);
    const time = dayjs().valueOf();  
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID(),
        time
      },
      {
        message: <img className="loading-image" src={LoadingSpinner} alt="Robot" />,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ];

    setChatMessages(newChatMessages);
    setInputText('');

    const response = await Chatbot.getResponseAsync(inputText);
    setIsLoading(false);
    setChatMessages([
      ...newChatMessages.slice(0, newChatMessages.length - 1),
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID(),
        time
      }
    ]);

  }

  function handleKeyDown() {
    if (event.key === 'Enter') {
      sendMessage();
    } else if (event.key === 'Escape') {
      setInputText('');
    }
  }

  function clearMessages(){
    setChatMessages([]);
    localStorage.removeItem('chatMessages');
  }

  return (
    <div className="chat-input-container">
      <input
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        onKeyDown={handleKeyDown}
        value={inputText}
        className="send-input"
      />
      <button
        onClick={sendMessage}
        className="send-button"
      >Send</button>
      <button 
        className="clear-button"
        onClick={clearMessages}
      >
        Clear
      </button>
    </div>
  );
}