import { useState } from 'react';

interface TodoFormProps {
  onAddTodo: (text: string) => void;
  onInsertTodo: (text: string, position: number) => void;
}

function TodoForm({ onAddTodo, onInsertTodo }: TodoFormProps) {

  const [inputValue, setInputValue] = useState('');
  
  const [insertPosition, setInsertPosition] = useState('');


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); 
    
    const trimmedText = inputValue.trim();
    
    
    if (!trimmedText) return;

    if (insertPosition) {
      const position = parseInt(insertPosition);
      if (!isNaN(position) && position >= 0) {
        onInsertTodo(trimmedText, position);
        setInsertPosition(''); 
      }
    } else {
     
      onAddTodo(trimmedText);
    }
    
    
    setInputValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="input-group">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a new task..."
          className="todo-input"
        />
        
        <input
          type="number"
          value={insertPosition}
          onChange={(e) => setInsertPosition(e.target.value)}
          placeholder="Position (optional)"
          min="0"
          className="position-input"
        />
        
        <button type="submit" className="add-button">
          Add Task
        </button>
      </div>
    </form>
  );
}

export default TodoForm;

