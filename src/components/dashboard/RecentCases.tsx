import { Link } from 'react-router-dom';
import { LegalCase } from '@/types/case';
import { ArrowRight, Plus } from 'lucide-react';
import { mockWorkRecords } from '@/data/mockData';
import { Button } from '@/components/ui/button';

interface RecentCasesProps {
  cases: LegalCase[];
}

const statusStyles: Record<LegalCase['status'], string> = {
  '待受理': 'bg-secondary text-secondary-foreground',
  '进行中': 'bg-primary text-primary-foreground',
  '已结案': 'bg-accent text-accent-foreground',
  '暂停': 'bg-destructive text-destructive-foreground',
};

const recordStyle = 'bg-muted border-border';

const getWorkRecords = (caseId: string) => {
  return mockWorkRecords
    .filter(record => record.caseId === caseId)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const RecentCases = ({ cases }: RecentCasesProps) => {
  return (
    <div className="border-2 border-border bg-card">
      <div className="flex items-center justify-between p-4 border-b-2 border-border">
        <h3 className="font-bold text-lg">最近案件</h3>
        <Link 
          to="/cases" 
          className="flex items-center gap-1 text-sm font-medium hover:underline underline-offset-4"
        >
          查看全部 <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="divide-y-2 divide-border">
        {cases.slice(0, 5).map((legalCase) => {
          const workRecords = getWorkRecords(legalCase.id);
          return (
            <div
              key={legalCase.id}
              className="p-4 hover:bg-secondary transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <Link to={`/cases/${legalCase.id}`} className="flex-shrink-0 w-48">
                  <p className="font-medium truncate">{legalCase.caseName}</p>
                  <p className="text-sm text-muted-foreground mt-1">{legalCase.caseNumber}</p>
                </Link>
                <div className="flex-1 flex items-center gap-2 overflow-x-auto">
                  {workRecords.length > 0 ? (
                    workRecords.map((record) => (
                      <div
                        key={record.id}
                        className={`flex-shrink-0 w-32 h-16 border-2 p-2 text-xs ${recordStyle}`}
                      >
                        <div className="font-medium text-foreground truncate">
                          {record.type}·{record.date}
                        </div>
                        <p className="text-muted-foreground mt-1 line-clamp-2">{record.content}</p>
                      </div>
                    ))
                  ) : (
                    <span className="text-sm text-muted-foreground">暂无工作记录</span>
                  )}
                  <Button asChild size="icon" variant="ghost" className="h-16 w-10 flex-shrink-0 text-muted-foreground hover:text-foreground">
                    <Link to={`/cases/${legalCase.id}?tab=records`}>
                      <Plus className="w-5 h-5" />
                    </Link>
                  </Button>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`px-3 py-1 text-xs font-bold uppercase ${statusStyles[legalCase.status]}`}>
                    {legalCase.status}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
