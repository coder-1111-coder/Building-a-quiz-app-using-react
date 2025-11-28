


import { useState, useEffect } from "react";
import questions from "./data/questions";
import Question from "./components/Question";
import "./App.css";

export default function App() {

  const [showSplash, setShowSplash] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answerState, setAnswerState] = useState("");
  const currentQuestion = questions[currentIndex];

 
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
}, []);

 function handleSelect(index) {
    setSelectedIndex(index);
  }
 function handleNext() {
    if (selectedIndex === null) {
      alert("Please choose an option");
      return;
}

    const isCorrect = selectedIndex === currentQuestion.answer;
    setAnswerState(isCorrect ? "correct" : "wrong");

    if (isCorrect) {
      setScore(score + 1);
  }

    
    setTimeout(() => {
      setAnswerState("");
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
        setSelectedIndex(null);
      } else {
      setFinished(true);
      }
    }, 900);
  }

  function restartQuiz() {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setFinished(false);
    setAnswerState("");
  }

  
  if (showSplash) {
    return (
  <div className="splash-screen">
  <h1 className="splash-title">Welcome to Quizzy</h1>
  <p className="splash-sub">Your Daily Quiz App</p>
  </div>
    );
  }


  return (
  <div className="app">
  <h1 className="title">General Knowledge Quiz</h1>

  {!finished ? (
  <>
  <p className="counter">
  Question {currentIndex + 1} of {questions.length}
  </p>

<Question
data={currentQuestion}
selectedIndex={selectedIndex}
onSelect={handleSelect}
answerState={answerState}
correctIndex={currentQuestion.answer}
/>

<button className="next-btn" onClick={handleNext}>
{currentIndex + 1 === questions.length ? "Finish" : "Next"}
</button>
</>
) : (
<div className="result-box">
<h2>Quiz Completed!</h2>
<p>Your Score: {score} / {questions.length}</p>
<button onClick={restartQuiz} className="restart-btn">Restart Quiz</button>
</div>
)}
</div>
);
}
