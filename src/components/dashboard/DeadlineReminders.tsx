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
    <Card className="border-none shadow-none bg-transparent w-full">
      <CardHeader className="px-0 pt-0 pb-1">
        <CardTitle className="text-sm font-bold text-black">司法期限提醒</CardTitle>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <ul className="space-y-0.5">
          {mockDeadlines.map((deadline, index) => (
            <li key={index} className="flex items-center justify-between text-xs">
              <span className="text-gray-500 truncate max-w-[200px]">• {deadline.content}</span>
              <span className={`whitespace-nowrap ml-4 ${deadline.daysLeft <= 3 ? 'text-black font-bold' : 'text-gray-400'}`}>
                还有{deadline.daysLeft}天
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};
