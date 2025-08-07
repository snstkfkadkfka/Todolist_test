import React from "react";
import './App.scss';
import TodoTemplate from "./components/TodoTemplate/TodoTemplate";
import { TodoInsert } from "./components/TodoInsert/TodoInsert";
import TodoList from "./components/TodoList/TodoList";


function App(){
  return(
    <section className="App">
      <TodoTemplate>
        <TodoInsert />
        <TodoList />
      </TodoTemplate>
    </section>
  )
}

export default App;