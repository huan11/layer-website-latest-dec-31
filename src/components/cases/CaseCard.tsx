import { Link } from 'react-router-dom';
import { LegalCase } from '@/types/case';
import { Calendar, User, Building, FileText, Banknote } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CaseCardProps {
  legalCase: LegalCase;
}

const statusStyles: Record<LegalCase['status'], string> = {
  '待受理': 'bg-secondary text-secondary-foreground',
  '进行中': 'bg-primary text-primary-foreground',
  '已结案': 'bg-accent text-accent-foreground',
  '暂停': 'bg-destructive text-destructive-foreground',
};

const typeStyles: Record<LegalCase['caseType'], string> = {
  '民事': 'border-primary',
  '刑事': 'border-destructive',
  '行政': 'border-accent',
  '仲裁': 'border-muted',
  '非诉': 'border-green-500',
  '其他': 'border-border',
};

export const CaseCard = ({ legalCase }: CaseCardProps) => {
  const handleGenerateReport = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // TODO: 实现服务报告生成逻辑
    console.log('生成服务报告:', legalCase.id);
  };

  return (
    <Link
      to={`/cases/${legalCase.id}`}
      className={`block border-2 border-border bg-card p-6 hover:shadow-xs transition-all border-l-4 ${typeStyles[legalCase.caseType]}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 text-xs font-bold bg-secondary">
              {legalCase.caseType}
            </span>
            <span className={`px-2 py-0.5 text-xs font-bold ${statusStyles[legalCase.status]}`}>
              {legalCase.status}
            </span>
          </div>
          <h3 className="font-bold text-lg truncate">{legalCase.caseName}</h3>
          <p className="text-sm text-muted-foreground font-mono mt-1">{legalCase.caseNumber}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <User className="w-4 h-4" />
          <span>{legalCase.caseType === '非诉' ? '服务对象' : '当事人'}: {legalCase.client}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          {legalCase.caseType === '非诉' ? (
            <>
              <User className="w-4 h-4" />
              <span className="truncate">联系人: {legalCase.opposingParty?.split('\n')[0] || '-'}</span>
            </>
          ) : (
            <>
              <Building className="w-4 h-4" />
              <span className="truncate">{legalCase.court || '未填写法院'}</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>
            {legalCase.caseType === '非诉' 
              ? `周期: ${legalCase.servicePeriod || '-'}`
              : `立案: ${legalCase.filingDate || '-'}`
            }
          </span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Banknote className="w-4 h-4" />
          <span>金额: {legalCase.caseAmount ? `¥${legalCase.caseAmount.toLocaleString()}` : '-'}</span>
        </div>
        <div className="flex justify-end col-span-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleGenerateReport}
            className="gap-1"
          >
            <FileText className="w-4 h-4" />
            生成服务报告
          </Button>
        </div>
      </div>
    </Link>
  );
};
