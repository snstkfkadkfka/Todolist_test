import React from 'react';
import styles from "./TodoInsert.module.scss";
import { MdAdd } from 'react-icons/md';

export const TodoInsert = () => {
  return (
    <div className={styles.TodoInsert}>
      <input placeholder='할 일을 입력하세요' />
      <button type='submit' >
        <MdAdd />
      </button>
      
    </div>
  )
}
