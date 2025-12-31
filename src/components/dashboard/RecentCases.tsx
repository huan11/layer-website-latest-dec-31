import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LegalCase } from '@/types/case';
import { ArrowRight, Plus, Clock, Edit2, Archive, Search, ChevronDown, Eye, EyeOff, FileText, Gavel, Scale, Banknote, ScrollText } from 'lucide-react';
import { mockWorkRecords } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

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

const getRecordIcon = (type: string) => {
  switch (type) {
    case '合同':
      return <FileText className="w-3 h-3 text-blue-500" />;
    case '立案':
      return <Scale className="w-3 h-3 text-purple-500" />;
    case '开庭':
      return <Gavel className="w-3 h-3 text-orange-500" />;
    case '收款':
      return <Banknote className="w-3 h-3 text-green-500" />;
    case '判决':
      return <ScrollText className="w-3 h-3 text-red-500" />;
    default:
      return null;
  }
};

const getStageNumber = (type: string) => {
  switch (type) {
    case '合同': return 1;
    case '收款': return 2;
    case '立案': return 3;
    case '开庭': return 4;
    case '判决': return 5;
    default: return null;
  }
};

const getWorkRecords = (caseId: string) => {
  return mockWorkRecords
    .filter(record => record.caseId === caseId)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

type TabType = 'all' | 'litigation' | 'non-litigation' | 'archived';

export const RecentCases = ({ cases }: RecentCasesProps) => {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [showAmount, setShowAmount] = useState(false);

  // Filter cases based on active tab
  const filteredCases = cases.filter(c => {
    if (activeTab === 'all') {
      return c.status === '进行中';
    }
    if (activeTab === 'litigation') {
      return c.status === '进行中' && c.caseType !== '非诉';
    }
    if (activeTab === 'non-litigation') {
      // Assuming we might have '非诉' type in future or just mocking for now
      return c.caseType === '非诉' || (activeTab === 'non-litigation' && false); 
    }
    if (activeTab === 'archived') {
      return c.status === '已结案';
    }
    return false;
  });

  // Mock non-litigation cases if empty, just for display as per requirement "5 items"
  const displayCases = activeTab === 'non-litigation' 
    ? Array(5).fill(null).map((_, i) => ({
        ...cases[0],
        id: `nl-${i}`,
        caseName: `非诉项目示例 ${i + 1}`,
        caseType: '非诉',
        status: '进行中' as const
      }))
    : filteredCases;

  const counts = {
    litigation: cases.filter(c => c.status === '进行中').length,
    nonLitigation: 5,
    archived: cases.filter(c => c.status === '已结案').length
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      {/* Hidden original large tabs since we moved them to the header */}
      <div className="hidden grid-cols-1 md:grid-cols-3 gap-4">
        {/* Tab 1: Litigation */}
        <div 
          onClick={() => setActiveTab('litigation')}
          className={`border-2 p-6 cursor-pointer transition-all relative ${
            activeTab === 'litigation' 
              ? 'border-primary bg-primary/5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' 
              : 'border-border bg-card hover:border-primary/50'
          }`}
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-muted-foreground font-medium">进行中的诉讼案件</span>
            <div className="p-1.5 border border-border rounded-md">
              <Clock className="w-4 h-4 text-foreground" />
            </div>
          </div>
          <div className="text-4xl font-bold mb-1">{counts.litigation}</div>
          <div className="text-sm text-muted-foreground mb-4">正在处理</div>
          <Button className="w-fit h-8 text-xs font-bold" size="sm">
            <Plus className="w-3 h-3 mr-1" /> 新建案件
          </Button>
        </div>

        {/* Tab 2: Non-Litigation */}
        <div 
          onClick={() => setActiveTab('non-litigation')}
          className={`border-2 p-6 cursor-pointer transition-all ${
            activeTab === 'non-litigation' 
              ? 'border-primary bg-primary/5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' 
              : 'border-border bg-card hover:border-primary/50'
          }`}
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-muted-foreground font-medium">进行中的非诉</span>
            <div className="p-1.5 border border-border rounded-md">
              <Edit2 className="w-4 h-4 text-foreground" />
            </div>
          </div>
          <div className="text-4xl font-bold mb-1">{counts.nonLitigation}</div>
          <div className="text-sm text-muted-foreground">正在处理</div>
        </div>

        {/* Tab 3: Archived */}
        <div 
          onClick={() => setActiveTab('archived')}
          className={`border-2 p-6 cursor-pointer transition-all ${
            activeTab === 'archived' 
              ? 'border-primary bg-primary/5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' 
              : 'border-border bg-card hover:border-primary/50'
          }`}
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-muted-foreground font-medium">归档项目</span>
            <div className="p-1.5 border border-border rounded-md">
              <Archive className="w-4 h-4 text-foreground" />
            </div>
          </div>
          <div className="text-4xl font-bold mb-1">{counts.archived}</div>
          <div className="text-sm text-muted-foreground">已结案</div>
        </div>
      </div>

      {/* List */}
      <div className="border-2 border-border bg-card">
        <div className="flex items-center justify-between p-4 border-b-2 border-border bg-white">
          <div className="flex items-center gap-4">
             <div className="text-xl font-bold">进行中的项目</div>
             <div className="flex items-center gap-2">
              <Button 
                variant={activeTab === 'all' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab('all')}
                className="text-sm font-medium"
              >
                全部
              </Button>
              <Button 
                variant={activeTab === 'litigation' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab('litigation')}
                className="text-sm font-medium"
              >
                诉讼
              </Button>
              <Button 
                variant={activeTab === 'non-litigation' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab('non-litigation')}
                className="text-sm font-medium"
              >
                非诉
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded">
                {showAmount ? (
                  <span className="flex items-center gap-1">
                    <span>本月谈单: <span className="text-black font-semibold">12</span></span>
                    <span className="w-px h-3 bg-border" />
                    <span>合同: <span className="text-black font-semibold">5</span></span>
                    <span className="w-px h-3 bg-border" />
                    <span>合同金额: <span className="text-black font-semibold">¥300,000</span></span>
                    <span className="w-px h-3 bg-border" />
                    <span>本月收款: <span className="text-black font-semibold">¥50,000</span></span>
                    <span className="w-px h-3 bg-border" />
                    <span>总未收款: <span className="text-black font-semibold">¥120,000</span></span>
                  </span>
                ) : (
                  <span className="text-muted-foreground">******</span>
                )}
                <button onClick={() => setShowAmount(!showAmount)} className="hover:text-foreground ml-1">
                  {showAmount ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                </button>
             </div>

            <div className="flex items-center gap-2 ml-4">
              <div className="flex items-center relative">
                 <Search className="w-4 h-4 absolute left-3 text-muted-foreground" />
                 <Input 
                   placeholder="搜索" 
                   className="h-9 w-40 pl-9 rounded-full border-border focus-visible:ring-0 focus-visible:border-black transition-colors"
                 />
              </div>
              <Link 
                to="/cases" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                查看全部 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
        <div className="divide-y-2 divide-border">
          {displayCases.length > 0 ? (
            displayCases.slice(0, 5).map((legalCase) => {
              const workRecords = getWorkRecords(legalCase.id);
              return (
                <div
                  key={legalCase.id}
                  className="p-4 hover:bg-secondary transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <Link to={`/cases/${legalCase.id}`} className="flex-shrink-0 w-48">
                      <p className="font-bold text-base truncate text-black">{legalCase.caseName}</p>
                      <p className="text-xs text-muted-foreground mt-1">{legalCase.caseNumber || '暂无案号'}</p>
                    </Link>
                    <div className="flex-1 flex items-center gap-2 overflow-x-auto">
                      {workRecords.length > 0 ? (
                        workRecords.map((record) => (
                          <div
                            key={record.id}
                            className="flex-shrink-0 w-40 h-[72px] border border-border bg-white relative"
                          >
                            {getStageNumber(record.type) && (
                              <div className="absolute top-2 left-2 w-5 h-5 bg-black text-white text-xs font-bold flex items-center justify-center rounded-full">
                                {getStageNumber(record.type)}
                              </div>
                            )}
                            <div className={`p-2 h-full flex flex-col justify-center ${getStageNumber(record.type) ? 'pl-9' : ''}`}>
                              <div className="font-bold text-xs text-gray-500 mb-1 truncate">
                                {record.type}-{record.date}
                              </div>
                              <p className="text-xs text-gray-400 line-clamp-2 leading-tight">{record.content}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground">暂无工作记录</span>
                      )}
                      <Button asChild size="icon" variant="ghost" className="h-8 w-8 flex-shrink-0 text-muted-foreground hover:text-foreground">
                        <Link to={`/cases/${legalCase.id}?tab=records`}>
                          <Plus className="w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Button variant="outline" size="sm" className="h-8 text-xs font-medium border-black hover:bg-black hover:text-white transition-colors">
                        生成服务报告
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-muted-foreground">
              暂无{
                activeTab === 'litigation' ? '进行中的诉讼案件' :
                activeTab === 'non-litigation' ? '进行中的非诉项目' : '归档项目'
              }
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
