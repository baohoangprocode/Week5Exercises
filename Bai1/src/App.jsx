import { useReducer, useState, useMemo } from 'react'
import { todoReducer, initialState, ADD_TODO, CLEAR_COMPLETED } from './todoReducer'
import TodoItem from './components/TodoItem'
import styles from './App.module.css'

const FILTERS = ['all', 'active', 'done']

export default function App() {
  const [state, dispatch] = useReducer(todoReducer, initialState)
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')

  const handleAdd = () => {
    const text = input.trim()
    if (!text) return
    dispatch({ type: ADD_TODO, payload: text })
    setInput('')
  }

  const handleKeyDown = e => {
    if (e.key === 'Enter') handleAdd()
  }

  const filtered = useMemo(() => {
    if (filter === 'active') return state.todos.filter(t => !t.completed)
    if (filter === 'done')   return state.todos.filter(t => t.completed)
    return state.todos
  }, [state.todos, filter])

  const doneCount   = state.todos.filter(t => t.completed).length
  const activeCount = state.todos.length - doneCount

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>TODO<span>.</span></h1>
        <p className={styles.subtitle}>useReducer — state management pattern</p>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{state.todos.length}</span>
          <span className={styles.statLabel}>Total</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{activeCount}</span>
          <span className={styles.statLabel}>Active</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{doneCount}</span>
          <span className={styles.statLabel}>Done</span>
        </div>
      </div>

      <div className={styles.inputRow}>
        <input
          className={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add new task..."
        />
        <button className={styles.addBtn} onClick={handleAdd}>Add</button>
      </div>

      <div className={styles.filters}>
        {FILTERS.map(f => (
          <button
            key={f}
            className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className={styles.list}>
        {filtered.length === 0 ? (
          <p className={styles.empty}>— no tasks here —</p>
        ) : (
          filtered.map(todo => (
            <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
          ))
        )}
      </div>

      {doneCount > 0 && (
        <button
          className={styles.clearBtn}
          onClick={() => dispatch({ type: CLEAR_COMPLETED })}
        >
          Clear completed ({doneCount})
        </button>
      )}
    </div>
  )
}
