import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Deadline {
  content: string;
  daysLeft: number;
}

const mockDeadlines: Deadline[] = [
  { content: '提醒内容内容1', daysLeft: 3 },
  { content: '提醒内容2', daysLeft: 5 },
  { content: '提醒内容内容内容3', daysLeft: 8 },
  { content: '提醒内容4', daysLeft: 10 },
  { content: '提醒内容内容5', daysLeft: 12 },
];

export const DeadlineReminders = () => {
  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardHeader className="px-0 pt-0 pb-3">
        <CardTitle className="text-base font-medium">司法期限提醒</CardTitle>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <ul className="space-y-2">
          {mockDeadlines.map((deadline, index) => (
            <li key={index} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground truncate">• {deadline.content}</span>
              <span className={`whitespace-nowrap ml-4 ${deadline.daysLeft <= 3 ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
                还有{deadline.daysLeft}天
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};
