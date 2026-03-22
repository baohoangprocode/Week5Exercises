import styles from './TodoItem.module.css'
import { TOGGLE_TODO, DELETE_TODO } from '../todoReducer'

export default function TodoItem({ todo, dispatch }) {
  return (
    <div className={`${styles.item} ${todo.completed ? styles.completed : ''}`}>
      <div
        className={styles.checkbox}
        onClick={() => dispatch({ type: TOGGLE_TODO, payload: todo.id })}
      >
        {todo.completed && <span className={styles.checkmark}>✓</span>}
      </div>
      <span className={styles.text}>{todo.text}</span>
      <button
        className={styles.deleteBtn}
        onClick={() => dispatch({ type: DELETE_TODO, payload: todo.id })}
      >
        ×
      </button>
    </div>
  )
}
