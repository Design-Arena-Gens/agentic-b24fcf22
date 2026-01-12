'use client';

import { useState, useEffect } from 'react';

export default function ClockCLI() {
  const [currentTime, setCurrentTime] = useState('');
  const [messages, setMessages] = useState([]);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      setCurrentTime(timeString);
    };

    updateTime();
    const timeInterval = setInterval(updateTime, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  useEffect(() => {
    const helloInterval = setInterval(() => {
      const now = new Date();
      const timestamp = now.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      setMessages(prev => [...prev, `[${timestamp}] Hello!`]);
      setCounter(prev => prev + 1);
    }, 10000);

    return () => clearInterval(helloInterval);
  }, []);

  return (
    <div style={{
      fontFamily: 'monospace',
      backgroundColor: '#000',
      color: '#0f0',
      minHeight: '100vh',
      padding: '20px',
      margin: 0
    }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>CLOCK CLI</h1>
        <div style={{ fontSize: '48px', fontWeight: 'bold', marginTop: '10px' }}>
          {currentTime}
        </div>
        <div style={{ marginTop: '10px', fontSize: '14px', opacity: 0.7 }}>
          Messages sent: {counter}
        </div>
      </div>

      <div style={{
        borderTop: '1px solid #0f0',
        paddingTop: '20px'
      }}>
        <div style={{ marginBottom: '10px', opacity: 0.7 }}>
          Output (says hello every 10 seconds):
        </div>
        <div style={{
          maxHeight: '400px',
          overflowY: 'auto',
          fontSize: '14px'
        }}>
          {messages.length === 0 && (
            <div style={{ opacity: 0.5 }}>Waiting for first message...</div>
          )}
          {messages.map((msg, idx) => (
            <div key={idx} style={{ marginBottom: '5px' }}>
              {msg}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
