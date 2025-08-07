import { MdCheckBoxOutlineBlank, MdRemoveCircleOutline } from 'react-icons/md'
import styles from './TodoListItm.module.scss';

const TodoListItm =()=>{
  return(
    <div className={styles.TodoListItm}>
      <div className={styles.checkbpx}>
        <MdCheckBoxOutlineBlank />
        <div className='text'>할 일</div>
      </div>
      <div className={styles.remove}>
        <MdRemoveCircleOutline />
    </div>
    </div>
  )
}

export default TodoListItm;