import React from 'react'
import styles from './TodoTemplate.module.scss'

const TodoTemplate = (props) => {
  console.log(props)
  return (
    <section className={styles.TodoTemplate}>
      <div className={styles.appTitle}>일정관리</div>
      <div className={styles.content}>
        {props.children}
      </div>
    </section>
  )
}

export default TodoTemplate;
