import { Todo } from '../types';
import { TodoItem } from './TodoItem';
import { ListTodo } from 'lucide-react';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <ListTodo className="h-16 w-16 text-muted-foreground/40 mb-4" />
        <p className="text-lg font-medium text-muted-foreground mb-1">
          No tasks yet
        </p>
        <p className="text-sm text-muted-foreground/70">
          Add a task above to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
