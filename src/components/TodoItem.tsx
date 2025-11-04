import { useState, useEffect, useRef } from 'react';
import type { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

function TodoItem({ todo, onToggleComplete, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  
  const [editText, setEditText] = useState(todo.text);
  
  const editInputRef = useRef<HTMLInputElement>(null);



  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();

      editInputRef.current.select();
    }
  }, [isEditing]);





  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };



  const handleSave = () => {
    const trimmedText = editText.trim();
    if (trimmedText) {
      onEdit(todo.id, trimmedText);
    } else {
     
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  
  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

 
  const handleKeyDown = (e: React.KeyboardEvent) => {
    
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
    
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggleComplete(todo.id)}
        className="todo-checkbox"
      />

    
      {isEditing ? (
        <div className="edit-mode">
          <input
            ref={editInputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="todo-edit-input"
            placeholder="Edit task..."
          />
          <div className="edit-actions">
            <button
              onClick={handleSave}
              className="save-button"
              aria-label="Save changes"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="cancel-button"
              aria-label="Cancel editing"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <span
          onDoubleClick={handleDoubleClick}
          className={`todo-text ${todo.completed ? 'strikethrough' : ''}`}
          title="Double-click to edit"
        >
          {todo.text}
        </span>
      )}

      <div className="todo-actions">
        {!isEditing && (
          <button
            onClick={() => {
              setIsEditing(true);
              setEditText(todo.text);
            }}
            className="edit-button"
            aria-label="Edit task"
          >
            Edit
          </button>
        )}
        
        <button
          onClick={() => onDelete(todo.id)}
          className="delete-button"
          aria-label="Delete task"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;

