// Shows one question, its four options, and the result once an option is picked.
export default function QuestionCard({ data, picked, onPick, bestScore, hint, loadingHint, onGetHint }) {
  const { question, options, answer, funFact } = data;

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="question">{question}</h2>
        {!picked && !hint && (
          <button className="hint-btn" disabled={loadingHint} onClick={onGetHint}>
            {loadingHint ? 'Thinking…' : 'Get hint'}
          </button>
        )}
      </div>

      <div className="options">
        {options.map((option) => {
          let className = 'option';
          if (picked) {
            if (option === answer) className += ' correct';
            else if (option === picked) className += ' wrong';
          }

          return (
            <button
              key={option}
              className={className}
              disabled={Boolean(picked)}
              onClick={() => onPick(option)}
            >
              {option}
            </button>
          );
        })}
      </div>

      {hint && (
        <div className="fun-fact">
          <strong>Hint:</strong>
          <br />
          {hint}
        </div>
      )}
      

      {picked && (
        <>
          <p className="result">
            {picked === answer ? 'Correct!' : `Nope — the answer was ${answer}.`}
          </p>
          <div className="fun-fact">
            <strong>Did you know?</strong>
            <br />
            {funFact}
          </div>
        </>
      )}
    </div>
  );
}
