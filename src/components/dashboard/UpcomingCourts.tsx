import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface CourtSession {
  date: string;
  time: string;
  caseName: string;
  type: string;
}

const mockCourtSessions: CourtSession[] = [
  { date: '12.29', time: '09:00', caseName: '李明离婚案开庭', type: '开庭' },
  { date: '12.30', time: '14:00', caseName: '王芳合同纠纷开庭', type: '开庭' },
  { date: '12.30', time: '16:30', caseName: '陈杰知识产权案会议', type: '会议' },
  { date: '12.31', time: '09:00', caseName: '张三借款纠纷开庭', type: '开庭' },
];

export const UpcomingCourts = () => {
  const [filter, setFilter] = useState<'recent' | 'all'>('recent');

  return (
    <Card className="border-none shadow-none bg-transparent min-w-[280px]">
      <CardHeader className="px-0 pt-0 pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">近期开庭安排</CardTitle>
          <div className="flex gap-2 text-sm">
            <Button
              variant="ghost"
              size="sm"
              className={`h-auto px-2 py-1 ${filter === 'recent' ? 'text-primary' : 'text-muted-foreground'}`}
              onClick={() => setFilter('recent')}
            >
              未来15天
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={`h-auto px-2 py-1 ${filter === 'all' ? 'text-primary' : 'text-muted-foreground'}`}
              onClick={() => setFilter('all')}
            >
              全部
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <ul className="space-y-2">
          {mockCourtSessions.map((session, index) => (
            <li key={index} className="flex items-center gap-3 text-sm">
              <span className="text-primary font-medium whitespace-nowrap">
                {session.date} {session.time}
              </span>
              <span className="text-muted-foreground truncate">{session.caseName}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};
