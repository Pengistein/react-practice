import { useState, useRef } from 'react'
import { Timer } from './Timer.jsx'
import { LoginForm } from './LoginForm.jsx'
import './App.css'


    

    function App() {
      const [count, setCount] = useState(0);
      const buttonRef = useRef();
      function saveCount() {
        setCount(count + 1);
      }
      function resetCount() {
        setCount(0)
      }

      function autoClick() {
        setInterval(() => {
          const buttonElem = buttonRef.current;
          if (buttonElem) {
            buttonElem.click();
          }
        }, 1000);
      }
      return (
        <>
        <p>Hello, welcome to my website</p>
        <LoginForm />
        <Timer />
        <div className="app">
          <button
            onClick={saveCount}
            ref={buttonRef}
            className="click-count"
          >
            Clicked {count} {count === 1 ? 'time' : 'times'}
          </button>
          <button onClick={resetCount} className="click-count">
            Reset
          </button>
          <button onClick={autoClick} className="click-count">
            Auto Click
          </button>

        </div>
        </>
      );
    }

export default App
