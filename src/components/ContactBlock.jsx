import { useRef, useState } from 'react';
import { profile } from '../data/profile.js';

export default function ContactBlock({ item }) {
  const [label, setLabel] = useState('Copy email');
  const email = useRef(null);

  const selectEmail = () => {
    const node = email.current;
    if (!node) return;
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    selection.removeAllRanges();
    selection.addRange(range);
    setLabel('Selected');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setLabel('Copied');
    } catch {
      selectEmail();
    }
  };

  return (
    <section
      className="item cta"
      id="cta"
      data-item
      data-tour={item.tour}
      style={{ left: item.left, top: item.top, width: item.width }}
    >
      <h2 className="cta-title">
        {item.headline} <em>{item.emphasis}</em>
      </h2>
      <p>{item.line}</p>
      <div className="cta-actions">
        <span className="mail" ref={email}>
          {profile.email}
        </span>
        <button type="button" className="copy-btn" onClick={copyEmail}>
          {label}
        </button>
      </div>
    </section>
  );
}
