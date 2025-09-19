import React, { useState } from 'react';
import './App.css';

function App() {
  const choices = ['Stone', 'Paper', 'Scissors'];
  const [userChoice, setUserChoice] = useState('');
  const [computerChoice, setComputerChoice] = useState('');
  const [result, setResult] = useState('');

  const playGame = (choice) => {
    setUserChoice(choice);

    const randomChoice = choices[Math.floor(Math.random() * choices.length)];
    setComputerChoice(randomChoice);

    if (choice === randomChoice) {
      setResult('It\'s a Tie!');
    } else if (
      (choice === 'Stone' && randomChoice === 'Scissors') ||
      (choice === 'Paper' && randomChoice === 'Stone') ||
      (choice === 'Scissors' && randomChoice === 'Paper')
    ) {
      setResult('You Win!');
    } else {
      setResult('Computer Wins!');
    }
  };

  return (
    <div className="app">
      <h1>Stone Paper Scissors</h1>
      <div className="choices">
        {choices.map((choice) => (
          <button key={choice} onClick={() => playGame(choice)}>
            {choice}
          </button>
        ))}
      </div>

      {userChoice && computerChoice && (
        <div className="results">
          <p>Your Choice: <strong>{userChoice}</strong></p>
          <p>Computer Choice: <strong>{computerChoice}</strong></p>
          <h2>{result}</h2>
        </div>
      )}
    </div>
  );
}

export default App;
