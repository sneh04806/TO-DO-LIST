import React from "react";
import Header from './components/Header';
import Todoitem from './components/Todoitem';
import Button from './components/Button';
import CounterComponent from './components/CounterComponents';
import './components/style.css';

const App = () => {
  return (
    <div className="todo-container">
      <CounterComponent />
      <Header />
      <Todoitem text="Eat"/>
      <Todoitem text="code"/>
      <Todoitem text="sleep"/>
      <Todoitem text="repeat"/>
      <Button />
    </div>
  );
};

export default App;
