import { useEffect, useState } from 'react';
import { chatScript } from '../data/profile.js';

export default function ChatLoop({ reduced }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (reduced) {
      setMessages(chatScript.map((message, index) => ({ ...message, key: `static-${index}` })));
      return undefined;
    }

    let cancelled = false;
    const timers = new Set();

    const later = (fn, ms) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (!cancelled) fn();
      }, ms);
      timers.add(id);
    };

    const play = () => {
      setMessages([]);
      let index = 0;

      const step = () => {
        if (index >= chatScript.length) {
          later(play, 3200);
          return;
        }

        const message = chatScript[index];
        const key = `${index}-${Math.random().toString(36).slice(2)}`;
        index += 1;

        if (message.from === 'user') {
          setMessages((previous) => [...previous, { ...message, key }]);
          later(step, 700);
          return;
        }

        setMessages((previous) => [...previous, { from: 'bot', typing: true, key }]);
        later(() => {
          setMessages((previous) =>
            previous.map((entry) => (entry.key === key ? { ...message, key } : entry)),
          );
          later(step, 1300);
        }, 900);
      };

      step();
    };

    play();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [reduced]);

  return (
    <div className="chat" aria-live="off">
      {messages.map((message) => (
        <div
          key={message.key}
          className={`bubble ${message.from === 'user' ? 'is-user' : 'is-bot'}`}
        >
          {message.typing ? (
            <span className="dots" aria-label="Assistant is typing">
              <i />
              <i />
              <i />
            </span>
          ) : (
            message.text
          )}
        </div>
      ))}
    </div>
  );
}
