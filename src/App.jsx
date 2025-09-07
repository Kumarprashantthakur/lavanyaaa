import React, { useContext } from 'react';
import './App.css';
import va from './assets/ai.png';
import speakimg from "./assets/speak.gif"
import aigif from "./assets/aiVoice.gif"
import { CiMicrophoneOn } from 'react-icons/ci';
import { DataContext } from './context/UserContext';

function App() {
  const { recognition,speaking,setSpeaking,prompt,response,setPrompt } = useContext(DataContext); 

  return (
    <div className='main'>
      <img src={va} alt="" id='lav' />
      <span>I'm Lavanyaaa, Your Virtual Assistant</span>
      {!speaking?     
      <button onClick={() => {
        setPrompt("listening....")
        setSpeaking(true)
        recognition.start();
      }}>
        Click here <CiMicrophoneOn />
      </button>:
      <div className='response'>
        {!response?<img src={speakimg} alt="" id='speak' />:
        <img src={aigif} alt="" id='aigif' />
        }
        <p>{prompt}</p>
      </div>
      }
    </div>
  );
}

export default App;
