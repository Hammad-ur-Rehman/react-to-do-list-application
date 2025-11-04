/**
 * STEP 1: Define the Todo Type/Interface
 * 
 * This TypeScript interface defines the structure of each todo item.
 * Each todo has:
 * - id: A unique identifier (we'll use timestamp for simplicity)
 * - text: The task description
 * - completed: Boolean to track if task is done
 * - position: Optional - for inserting tasks at specific positions
 */

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

/**
 * Filter type for showing All, Active, or Completed tasks
 */
export type FilterType = 'all' | 'active' | 'completed';

