import { useState } from 'react';
import { questions } from '../data/profile.js';

export default function QuestionSticky() {
  const [index, setIndex] = useState(0);

  return (
    <button
      type="button"
      className="sticky question"
      onClick={() => setIndex((current) => (current + 1) % questions.length)}
    >
      {questions[index]}
      <small>Click for the next question. Sample questions.</small>
    </button>
  );
}
