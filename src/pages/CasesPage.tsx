import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { CaseCard } from '@/components/cases/CaseCard';
import { mockCases } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Search } from 'lucide-react';
import { LegalCase } from '@/types/case';

const CasesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const [cases, setCases] = useState<LegalCase[]>(mockCases);

  const filteredCases = cases.filter((legalCase) => {
    const matchesSearch =
      legalCase.caseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      legalCase.caseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      legalCase.client.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || legalCase.status === statusFilter;
    const matchesType = typeFilter === 'all' || legalCase.caseType === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-border pb-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">我的项目库</h1>
            <p className="text-muted-foreground mt-2">管理所有项目信息和工作记录</p>
          </div>
          <Link to="/cases/new" state={{ currentCases: cases }}>
            <Button className="shadow-xs hover:shadow-sm">
              <Plus className="w-4 h-4 mr-2" />
              新建项目
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="搜索项目名称、案号、当事人..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue placeholder="状态筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部状态</SelectItem>
              <SelectItem value="待受理">待受理</SelectItem>
              <SelectItem value="进行中">进行中</SelectItem>
              <SelectItem value="已结案">已结案</SelectItem>
              <SelectItem value="暂停">暂停</SelectItem>
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue placeholder="类型筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部类型</SelectItem>
              <SelectItem value="民事">民事</SelectItem>
              <SelectItem value="刑事">刑事</SelectItem>
              <SelectItem value="行政">行政</SelectItem>
              <SelectItem value="仲裁">仲裁</SelectItem>
              <SelectItem value="其他">其他</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCases.map((legalCase) => (
            <CaseCard key={legalCase.id} legalCase={legalCase} />
          ))}
        </div>

        {filteredCases.length === 0 && (
          <div className="text-center py-12 border-2 border-dashed border-border">
            <p className="text-muted-foreground">没有找到符合条件的案件</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CasesPage;
