import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Check, Sparkles, ChevronDown, FileText, CheckCircle2, Circle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { AIChatPanel } from './AIChatPanel';

interface Todo {
  id: string;
  title: string;
  time: string;
  completed: boolean;
}

const mockTodos: Todo[] = [
  { id: '1', title: '提交张三的起诉材料', time: '07:30', completed: true },
  { id: '2', title: '整理案件材料', time: '09:00', completed: true },
  { id: '3', title: '与当事人会面', time: '14:00', completed: false },
];

export const TodoList = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [todos, setTodos] = useState<Todo[]>(mockTodos);

  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const goToPrevWeek = () => setSelectedDate(addDays(selectedDate, -7));
  const goToNextWeek = () => setSelectedDate(addDays(selectedDate, 7));

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div className="border-2 border-border bg-card p-4 min-w-[320px] h-full flex flex-col flex-1 min-h-[600px]">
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
      <div className="grid grid-cols-7 gap-1 mb-4">
        {weekDays.map((day) => {
          const isSelected = isSameDay(day, selectedDate);
          const dayName = format(day, 'EE', { locale: zhCN }).replace('周', '');
          
          return (
            <button
              key={day.toISOString()}
              onClick={() => setSelectedDate(day)}
              className={`flex flex-col items-center justify-center h-14 rounded-sm transition-colors ${
                isSelected 
                  ? 'bg-black text-white' 
                  : 'bg-transparent hover:bg-muted/50 text-foreground'
              }`}
            >
              <span className="text-lg font-bold leading-none mb-1">{format(day, 'd')}</span>
              <span className="text-xs opacity-80">{dayName}</span>
            </button>
          );
        })}
      </div>

      {/* Today's Todos Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">今日待办</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{todos.length} 项任务</span>

          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground">
              <Plus className="h-4 w-4" />
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <div className="w-6 h-6 flex items-center justify-center cursor-pointer hover:bg-muted/50 rounded-md transition-colors" title="AI 助手">
                   <Sparkles className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
              </SheetTrigger>
              <SheetContent className="w-[400px] sm:w-[540px] p-0">
                <AIChatPanel />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Todo Items */}
      <div className="space-y-2">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className={`flex items-center justify-between p-3 border rounded-sm transition-colors ${
              todo.completed 
                ? 'bg-muted/30 border-transparent' 
                : 'bg-card border-border'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 flex items-center justify-center">
                 {todo.completed ? (
                   <div className="w-6 h-6 bg-[#E8E8E6] rounded flex items-center justify-center">
                     <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                   </div>
                 ) : (
                   <div className="w-6 h-6 rounded-full border border-border flex items-center justify-center">
                     <ChevronDown className="w-3 h-3 text-muted-foreground" />
                   </div>
                 )}
              </div>
              <div>
                <p className={`font-bold text-sm ${todo.completed ? '' : 'text-foreground'}`}>
                  {todo.title}
                </p>
                <p className="text-xs text-muted-foreground">{todo.time}</p>
              </div>
            </div>
            <button
              onClick={() => toggleTodo(todo.id)}
              className="text-foreground hover:opacity-80 transition-opacity"
            >
              {todo.completed ? (
                <div className="bg-black text-white rounded-full p-0.5">
                  <Check className="h-3 w-3" />
                </div>
              ) : (
                <div className="w-4 h-4 border-2 border-muted-foreground rounded-full"></div>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
