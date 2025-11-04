import { useState, useEffect } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import FilterButtons from './components/FilterButtons';
import type { Todo, FilterType } from './types';

function App() {
 
  const [todos, setTodos] = useState<Todo[]>([]);
  
 
  const [filter, setFilter] = useState<FilterType>('all');

 
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {

        const parsedTodos = JSON.parse(savedTodos);
        setTodos(parsedTodos);
      } catch (error) {
        console.error('Error loading todos from localStorage:', error);
      }
    }
  }, []); 

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]); 

 
  const handleAddTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(), 
      text: text,
      completed: false
    };
    
   
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };

  
  const handleInsertTodo = (text: string, position: number) => {
    const newTodo: Todo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    
    setTodos((prevTodos) => {
      const newTodos = [...prevTodos];
      
      newTodos.splice(position, 0, newTodo);
      return newTodos;
    });
  };


  const handleToggleComplete = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
       
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id: number) => {
    setTodos((prevTodos) =>
      
      prevTodos.filter((todo) => todo.id !== id)
    );
  };


  const handleEdit = (id: number, newText: string) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
       
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

 
  const getFilteredTodos = (): Todo[] => {
    switch (filter) {
      case 'active':
       
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        
        return todos.filter((todo) => todo.completed);
      default:
        
        return todos;
    }
  };

 
  const filteredTodos = getFilteredTodos();

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="app">
      <h1>My Todo List</h1>
      
      <TodoForm onAddTodo={handleAddTodo} onInsertTodo={handleInsertTodo} />

      <div className="todo-stats">
        <span>Total: {todos.length}</span>
        <span>Active: {activeCount}</span>
        <span>Completed: {completedCount}</span>
      </div>

     
      <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

     
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="empty-message">
            {filter === 'all' 
              ? 'No tasks yet. Add one above!'
              : filter === 'active'
              ? 'No active tasks!'
              : 'No completed tasks!'}
          </p>
        ) : (
          
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id} 
              todo={todo}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;
