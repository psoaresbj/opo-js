import { useLocalStorage } from './hooks/useLocalStorage';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Todo } from './types';
import { CheckCircle2, Circle } from 'lucide-react';

function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);

  const handleAddTodo = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos([...todos, newTodo]);
  };

  const handleToggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;
  const activeCount = totalCount - completedCount;

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-3 tracking-tight">
            Simple Todo App
          </h1>
          <p className="text-muted-foreground text-lg">
            Stay organized and productive
          </p>
        </header>

        <Card className="mb-6 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Circle className="h-5 w-5 text-primary" />
              Add New Task
            </CardTitle>
            <CardDescription>
              What would you like to accomplish today?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TodoInput onAdd={handleAddTodo} />
          </CardContent>
        </Card>

        {totalCount > 0 && (
          <Card className="mb-6 shadow-md">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Progress
                </CardTitle>
                <div className="flex gap-4 text-sm">
                  <span className="text-muted-foreground">
                    <span className="font-semibold text-foreground">{activeCount}</span> active
                  </span>
                  <span className="text-muted-foreground">
                    <span className="font-semibold text-primary">{completedCount}</span> completed
                  </span>
                </div>
              </div>
            </CardHeader>
          </Card>
        )}

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Your Tasks</CardTitle>
            <CardDescription>
              {totalCount === 0
                ? 'No tasks yet - add one to get started'
                : `Managing ${totalCount} task${totalCount === 1 ? '' : 's'}`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TodoList
              todos={todos}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default App;
