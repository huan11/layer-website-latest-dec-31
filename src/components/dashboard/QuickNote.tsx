import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { PenLine, Send, User } from 'lucide-react';
import { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';

export const QuickNote = () => {
  const [note, setNote] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: '待处理：张三案子的起诉状', sender: 'me' },
    { id: 2, text: '待处理：下午三点开庭', sender: 'me' },
  ]);

  const handleSave = () => {
    if (!note.trim()) return;
    setMessages([...messages, { id: Date.now(), text: note, sender: 'me' }]);
    setNote('');
  };

  return (
    <Card className="border-2 border-border bg-card h-full flex flex-col min-h-[600px] flex-1">
      <CardHeader className="px-4 pt-4 pb-2 border-b border-border bg-white rounded-t-lg">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <PenLine className="w-5 h-5" />
          你说，我来办
        </CardTitle>
      </CardHeader>
      
      {/* Messages Area */}
      <CardContent className="p-0 flex-1 flex flex-col bg-[#F5F5F5]">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {/* Example 'other' message (left side) */}
            <div className="flex gap-2">
               <div className="w-8 h-8 rounded-full bg-white border border-border flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-muted-foreground" />
               </div>
               <div className="bg-white border border-border rounded-lg p-3 max-w-[80%] text-sm shadow-sm">
                  有什么需要记录的吗？
               </div>
            </div>

            {/* User messages (right side) */}
            {messages.map((msg) => (
              <div key={msg.id} className="flex gap-2 flex-row-reverse">
                <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center shrink-0">
                   <User className="w-4 h-4 text-white" />
                </div>
                <div className="bg-[#E9E9E9] border border-transparent rounded-lg p-3 max-w-[80%] text-sm text-black">
                   {msg.text}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-border">
          {/* Pending Tasks Preview */}
          <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground px-1">
             <div className="w-1.5 h-1.5 rounded-full bg-primary" />
             <span>待处理：hi小律处理的任务...</span>
          </div>

          <div className="flex gap-2">
            <Textarea 
              placeholder="请输入..." 
              className="min-h-[40px] h-[40px] resize-none border-border focus-visible:ring-0 focus-visible:border-black bg-[#F9F9F9] py-2"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSave();
                }
              }}
            />
            <Button 
              onClick={handleSave} 
              disabled={!note.trim()} 
              className="h-[40px] bg-black text-white hover:bg-black/90 px-4"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
