import Brain from "../components/Brain/Brain";
import Button from "../components/Button/Button";
import "./ComingSoon.css";

type ComingSoonProps = {
  title: string;
  message: string;
};

function ComingSoon({ title, message }: ComingSoonProps) {
  return (
    <main className="coming-soon">
      <Brain expression="sleepy" size={200} />
      <h1 className="coming-soon__title">{title}</h1>
      <p className="coming-soon__message">{message}</p>
      <p className="coming-soon__tag">Not built yet</p>
      <Button to="/">Back home</Button>
    </main>
  );
}

export default ComingSoon;