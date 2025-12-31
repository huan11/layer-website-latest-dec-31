import { useState } from 'react';
import { format, addMonths, subMonths, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addDays, subWeeks, addWeeks } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus, Gavel, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface CourtSession {
  id: string;
  date: Date;
  time: string;
  caseName: string;
  court: string;
  type: '开庭' | '会议' | '调解';
}

// Generate some mock data relative to current date
const today = new Date();
const mockCourtSessions: CourtSession[] = [
  { id: '1', date: today, time: '09:00', caseName: '张三诉李四合同纠纷案', court: '第一法庭', type: '开庭' },
  { id: '2', date: today, time: '14:00', caseName: '律所内部案件研讨会', court: '大会议室', type: '会议' },
  { id: '3', date: addDays(today, 1), time: '10:00', caseName: '王五劳动争议仲裁', court: '仲裁庭', type: '开庭' },
  { id: '4', date: addDays(today, 2), time: '09:30', caseName: '建设工程施工合同纠纷证据交换', court: '第五法庭', type: '开庭' },
  { id: '5', date: addDays(today, 2), time: '15:00', caseName: '赵六离婚纠纷调解', court: '调解室', type: '调解' },
  { id: '6', date: addDays(today, 3), time: '14:00', caseName: '顾问单位合规培训', court: '客户会议室', type: '会议' },
  { id: '7', date: addDays(today, 5), time: '09:00', caseName: '陈七知识产权侵权案', court: '知识产权法院', type: '开庭' },
  { id: '8', date: addDays(today, 6), time: '10:30', caseName: '周八股权转让纠纷案', court: '第三法庭', type: '开庭' },
  { id: '9', date: addDays(today, 8), time: '09:30', caseName: '刑事案件会见当事人', court: '看守所', type: '会议' },
  { id: '10', date: addDays(today, 10), time: '13:30', caseName: '房屋买卖合同纠纷案', court: '第十法庭', type: '开庭' },
  { id: '11', date: addDays(today, 12), time: '09:00', caseName: '金融借款合同纠纷系列案', court: '第二法庭', type: '开庭' },
  { id: '12', date: addDays(today, 12), time: '15:00', caseName: '案件复盘会议', court: '小会议室', type: '会议' },
  { id: '13', date: addDays(today, 15), time: '10:00', caseName: '遗产继承纠纷调解', court: '家事调解室', type: '调解' },
  { id: '14', date: addDays(today, 18), time: '09:30', caseName: '名誉权侵权纠纷案', court: '第四法庭', type: '开庭' },
  { id: '15', date: addDays(today, 20), time: '14:00', caseName: '企业破产清算债权人会议', court: '多功能厅', type: '会议' },
  { id: '16', date: addDays(today, -2), time: '10:00', caseName: '已结案件归档整理', court: '档案室', type: '会议' },
  { id: '17', date: addDays(today, -5), time: '09:00', caseName: '交通事故责任纠纷案', court: '第六法庭', type: '开庭' },
];

export const UpcomingCourts = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [sessions, setSessions] = useState<CourtSession[]>(mockCourtSessions);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [currentSession, setCurrentSession] = useState<Partial<CourtSession>>({
    type: '开庭',
    time: '09:00',
    caseName: '',
    court: ''
  });

  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  // Center view on currentMonth: 2 weeks before and 2 weeks after the current week
  const anchorDate = currentMonth;
  const startDate = subWeeks(startOfWeek(anchorDate, { weekStartsOn: 1 }), 2);
  const endDate = addWeeks(endOfWeek(anchorDate, { weekStartsOn: 1 }), 2);

  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  const getSessionsForDate = (date: Date) => {
    return sessions.filter(session => isSameDay(session.date, date));
  };

  const handleOpenDialog = (session?: CourtSession) => {
    if (session) {
      setIsEditMode(true);
      setEditingId(session.id);
      setCurrentSession({
        ...session,
        date: session.date
      });
      setSelectedDate(session.date);
    } else {
      setIsEditMode(false);
      setEditingId(null);
      setCurrentSession({
        type: '开庭',
        time: '09:00',
        caseName: '',
        court: ''
      });
    }
    setIsDialogOpen(true);
  };

  const handleSaveSession = () => {
    if (!currentSession.caseName || !currentSession.court) return;
    
    if (isEditMode && editingId) {
      // Update existing session
      setSessions(sessions.map(s => 
        s.id === editingId ? {
          ...s,
          date: selectedDate, // Use currently selected date if we want to allow date change, or keep original
          time: currentSession.time || '09:00',
          caseName: currentSession.caseName || '',
          court: currentSession.court || '',
          type: currentSession.type as '开庭' | '会议' | '调解',
        } : s
      ));
    } else {
      // Add new session
      const session: CourtSession = {
        id: Math.random().toString(36).substr(2, 9),
        date: selectedDate,
        time: currentSession.time || '09:00',
        caseName: currentSession.caseName || '',
        court: currentSession.court || '',
        type: currentSession.type as '开庭' | '会议' | '调解',
      };
      setSessions([...sessions, session]);
    }

    setIsDialogOpen(false);
    // Reset form
    setCurrentSession({
      type: '开庭',
      time: '09:00',
      caseName: '',
      court: ''
    });
    setIsEditMode(false);
    setEditingId(null);
  };

  return (
    <Card className="border-2 border-border bg-card flex-1 min-w-[320px] flex flex-col h-full min-h-[600px] flex-1">
      <CardHeader className="px-4 pt-4 pb-2 border-b border-border">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <FileText className="w-5 h-5" />
            工作记录
          </CardTitle>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium mr-2">
              {format(currentMonth, 'yyyy年 M月', { locale: zhCN })}
            </span>
            <div className="flex gap-0.5 mr-2">
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={prevMonth}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={nextMonth}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  size="sm" 
                  className="h-7 px-2 text-xs bg-black text-white hover:bg-black/80"
                  onClick={() => handleOpenDialog()}
                >
                  <Plus className="w-3.5 h-3.5 mr-1" /> 新建记录
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    {isEditMode ? '编辑记录' : '新建记录'} - {format(selectedDate, 'yyyy年M月d日', { locale: zhCN })}
                  </DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="caseName" className="text-right">
                      案件/事项
                    </Label>
                    <Input
                      id="caseName"
                      value={currentSession.caseName}
                      onChange={(e) => setCurrentSession({ ...currentSession, caseName: e.target.value })}
                      className="col-span-3"
                      placeholder="请输入案件名称或事项"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="type" className="text-right">
                      类型
                    </Label>
                    <Select 
                      value={currentSession.type} 
                      onValueChange={(value: any) => setCurrentSession({ ...currentSession, type: value })}
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="选择类型" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="开庭">开庭</SelectItem>
                        <SelectItem value="会议">会议</SelectItem>
                        <SelectItem value="调解">调解</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="time" className="text-right">
                      时间
                    </Label>
                    <Input
                      id="time"
                      type="time"
                      value={currentSession.time}
                      onChange={(e) => setCurrentSession({ ...currentSession, time: e.target.value })}
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="court" className="text-right">
                      地点
                    </Label>
                    <Input
                      id="court"
                      value={currentSession.court}
                      onChange={(e) => setCurrentSession({ ...currentSession, court: e.target.value })}
                      className="col-span-3"
                      placeholder="法庭或会议室名称"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>取消</Button>
                  <Button onClick={handleSaveSession}>保存</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0 flex-1 overflow-auto flex flex-col">
        {/* Calendar Grid Header */}
        <div className="grid grid-cols-7 border-b border-border bg-muted/20 flex-shrink-0">
          {['一', '二', '三', '四', '五', '六', '日'].map(day => (
            <div key={day} className="text-xs text-muted-foreground py-2 text-center font-medium border-r border-border last:border-r-0">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid Body */}
        <div className="grid grid-cols-7 flex-1 bg-card auto-rows-fr">
          {calendarDays.map((day, idx) => {
            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isToday = isSameDay(day, today);
            const isSelected = isSameDay(day, selectedDate);
            const sessions = getSessionsForDate(day);
            
            return (
              <div
                key={day.toISOString()}
                className={`
                  p-1 border-b border-r border-border last:border-r-0 relative group transition-colors cursor-pointer flex flex-col
                  ${!isCurrentMonth ? 'bg-muted/10' : 'bg-card'}
                  ${isSelected ? 'bg-primary/5 ring-1 ring-inset ring-primary/20' : ''}
                  ${isToday ? 'bg-primary/5' : ''}
                  hover:bg-muted/30
                `}
                onClick={() => setSelectedDate(day)}
              >
                <div className={`
                  text-xs font-medium mb-1 flex justify-between items-center px-1 flex-shrink-0
                  ${!isCurrentMonth ? 'text-muted-foreground/40' : 'text-muted-foreground'}
                  ${isToday ? 'text-primary font-bold' : ''}
                `}>
                  <span>{format(day, 'd')}</span>
                  {sessions.some(s => s.type === '开庭') && (
                    <Gavel className="w-3.5 h-3.5 text-orange-400 fill-orange-100" />
                  )}
                </div>

                <div className="space-y-0.5">
                  {sessions.map(session => (
                    <div 
                      key={session.id} 
                      className={`
                        text-[10px] p-0.5 rounded border border-border/50 truncate cursor-pointer hover:opacity-80 transition-opacity
                        ${session.type === '开庭' ? 'bg-red-50 text-red-700 border-red-100' : 
                          session.type === '会议' ? 'bg-blue-50 text-blue-700 border-blue-100' : 
                          'bg-orange-50 text-orange-700 border-orange-100'}
                      `}
                      title={`${session.time} ${session.caseName}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenDialog(session);
                      }}
                    >
                      <span className="font-bold mr-1">{session.time}</span>
                      {session.caseName}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
