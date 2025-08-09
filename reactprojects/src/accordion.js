import Question from "./Question";
import "./accordion.css";


export default function Accordion() {
  return (
    <>
      <h1>Project 1: FAQ/Accordion</h1>
      <div className="container">
        <h2>Frequently Asked Questions</h2>
        <div className="questions">
          {questions.map((question) => (
            <Question key={question.id} question={question} />
          ))}
        </div>
      </div>
    </>
  );
}

const questions = [
  {
    id: 1,
    title: "Is this a good product?",
    info:
      "."
  },
  {
    id: 2,
    title: "How much does it cost?",
    info:
      ""
  },
  {
    id: 3,
    title: "When can I get it?",
    info: ""
  }
];