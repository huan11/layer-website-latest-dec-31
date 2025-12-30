import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { zhCN } from 'date-fns/locale';

interface Todo {
  id: string;
  title: string;
  time: string;
  completed: boolean;
}

const mockTodos: Todo[] = [
  { id: '1', title: '健身', time: '07:30', completed: false },
  { id: '2', title: '整理案件材料', time: '09:00', completed: false },
  { id: '3', title: '与当事人会面', time: '14:00', completed: true },
];

export const TodoList = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [todos, setTodos] = useState<Todo[]>(mockTodos);

  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 5 }, (_, i) => addDays(weekStart, i));

  const goToPrevWeek = () => setSelectedDate(addDays(selectedDate, -7));
  const goToNextWeek = () => setSelectedDate(addDays(selectedDate, 7));

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const incompleteTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);

  return (
    <div className="border-2 border-border bg-card p-4 min-w-[280px]">
      {/* Month Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="font-bold text-lg">
          {format(selectedDate, 'yyyy年 M月', { locale: zhCN })}
        </span>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={goToPrevWeek}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={goToNextWeek}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Week Days */}
      <div className="flex gap-2 mb-4">
        {weekDays.map((day) => {
          const isSelected = isSameDay(day, selectedDate);
          const dayNames = ['一', '二', '三', '四', '五'];
          const dayIndex = day.getDay() === 0 ? 6 : day.getDay() - 1;
          
          return (
            <button
              key={day.toISOString()}
              onClick={() => setSelectedDate(day)}
              className={`flex flex-col items-center justify-center w-12 h-14 rounded-lg transition-colors ${
                isSelected 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted hover:bg-muted/80'
              }`}
            >
              <span className="text-lg font-bold">{format(day, 'd')}</span>
              <span className="text-xs">{dayNames[dayIndex]}</span>
            </button>
          );
        })}
      </div>

      {/* Today's Todos Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">今日待办</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{todos.length} 项任务</span>
          <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Todo Items */}
      <div className="space-y-2">
        {incompleteTodos.map((todo) => (
          <div
            key={todo.id}
            className="flex items-center justify-between p-3 bg-primary/5 border border-primary/20 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <span className="text-xs">📋</span>
              </div>
              <div>
                <p className="font-medium text-sm">{todo.title}</p>
                <p className="text-xs text-muted-foreground">{todo.time}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => toggleTodo(todo.id)}
            >
              <Check className="h-4 w-4" />
            </Button>
          </div>
        ))}
        {completedTodos.map((todo) => (
          <div
            key={todo.id}
            className="flex items-center justify-between p-3 bg-muted/50 border border-border rounded-lg opacity-60"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <span className="text-xs">✓</span>
              </div>
              <div>
                <p className="font-medium text-sm line-through">{todo.title}</p>
                <p className="text-xs text-muted-foreground">{todo.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
