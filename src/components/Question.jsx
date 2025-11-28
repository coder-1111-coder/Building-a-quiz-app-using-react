export default function Question({ data, selectedIndex, onSelect, answerState, correctIndex }) {
return (
<div className="question-box">
  <h2 className="question-text">{data.question}</h2>

  <div className="options">
  {data.options.map((option, index) => {
  let className = "option-btn";
          
  if (selectedIndex === index && answerState === "") {
  className += " selected";
  }
  if (selectedIndex === index && answerState === "wrong") {
  className += " wrong";
}
  if (answerState === "wrong" && index === correctIndex) {
  className += " correct";
    }
  if (selectedIndex === index && answerState === "correct") {
  className += " correct";
}
return (
  <button
  key={index}
  className={className}
  onClick={() => onSelect(index)}
  disabled={answerState !== ""} 
  >
  {option}
  </button>
  );
})}
  </div>
</div>
);
}

