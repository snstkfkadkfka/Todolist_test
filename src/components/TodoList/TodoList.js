import React from 'react';
import styles from "./TodoList.module.scss";
import TodoListItm from './TodoListItm/TodoListItm';

const TodoList =()=>{
  return(
    <div className={styles.TodoList}>
      < TodoListItm />
      < TodoListItm />
      < TodoListItm />
    </div>
  )
}

export default TodoList;