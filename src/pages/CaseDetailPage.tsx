import { useParams, Link, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { mockCases, mockWorkRecords } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Trash2, Plus, Calendar, Clock, FileText } from 'lucide-react';
import { toast } from 'sonner';
const statusStyles: Record<string, string> = {
  '待受理': 'bg-secondary text-secondary-foreground',
  '进行中': 'bg-primary text-primary-foreground',
  '已结案': 'bg-accent text-accent-foreground',
  '暂停': 'bg-destructive text-destructive-foreground'
};
const CaseDetailPage = () => {
  const {
    id
  } = useParams();
  const navigate = useNavigate();
  const legalCase = mockCases.find(c => c.id === id);
  const workRecords = mockWorkRecords.filter(r => r.caseId === id);
  if (!legalCase) {
    return <Layout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">案件未找到</p>
          <Link to="/cases" className="mt-4 inline-block underline">
            返回案件列表
          </Link>
        </div>
      </Layout>;
  }
  const handleDelete = () => {
    toast.success('案件已删除');
    navigate('/cases');
  };
  return <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <Link to="/cases">
              <Button variant="outline" size="icon">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 text-xs font-bold bg-secondary">
                  {legalCase.caseType}
                </span>
                <span className={`px-2 py-0.5 text-xs font-bold ${statusStyles[legalCase.status]}`}>
                  {legalCase.status}
                </span>
              </div>
              <h1 className="text-3xl font-bold">{legalCase.caseName}</h1>
              <p className="text-muted-foreground font-mono mt-1">{legalCase.caseNumber}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to={`/cases/${id}/edit`}>
              <Button variant="outline" className="shadow-2xs">
                <Edit className="w-4 h-4 mr-2" />
                编辑
              </Button>
            </Link>
            <Button variant="outline" onClick={handleDelete} className="shadow-2xs">
              <Trash2 className="w-4 h-4 mr-2" />
              删除
            </Button>
          </div>
        </div>

        {/* Case Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <div className="border-2 border-border bg-card">
              <div className="p-4 border-b-2 border-border bg-secondary">
                <h2 className="font-bold">基本信息</h2>
              </div>
              <div className="p-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">当事人（委托人）</p>
                  <p className="font-medium mt-1">{legalCase.client}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">对方当事人</p>
                  <p className="font-medium mt-1">{legalCase.opposingParty || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">受理机构</p>
                  <p className="font-medium mt-1">{legalCase.court || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">书记员</p>
                  <p className="font-medium mt-1">{legalCase.judge || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">阶段</p>
                  <p className="font-medium mt-1">{legalCase.stage || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">承办律师</p>
                  <p className="font-medium mt-1">{legalCase.lawyer || '-'}</p>
                </div>
              </div>
              {legalCase.description && <div className="p-6 border-t-2 border-border">
                  <p className="text-sm text-muted-foreground mb-2">案件描述</p>
                  <p>{legalCase.description}</p>
                </div>}
            </div>

            {/* Work Records */}
            <div className="border-2 border-border bg-card">
              <div className="p-4 border-b-2 border-border bg-secondary flex items-center justify-between">
                <h2 className="font-bold">工作记录</h2>
                <Button size="sm" className="shadow-2xs">
                  <Plus className="w-4 h-4 mr-1" />
                  添加记录
                </Button>
              </div>
              <div className="divide-y-2 divide-border">
                {workRecords.length > 0 ? workRecords.map(record => <div key={record.id} className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-0.5 text-xs font-bold bg-accent">
                              {record.type}
                            </span>
                            <span className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {record.date}
                            </span>
                            <span className="text-sm text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {record.duration}小时
                            </span>
                          </div>
                          <p>{record.content}</p>
                        </div>
                      </div>
                    </div>) : <div className="p-8 text-center text-muted-foreground">
                    暂无工作记录
                  </div>}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <div className="border-2 border-border bg-card">
              <div className="p-4 border-b-2 border-border bg-secondary">
                <h2 className="font-bold">快捷操作</h2>
              </div>
              <div className="p-4 space-y-2">
                <Link to="/documents" className="block">
                  <Button variant="outline" className="w-full justify-start shadow-2xs">
                    <FileText className="w-4 h-4 mr-2" />
                    生成委托书
                  </Button>
                </Link>
                <Link to="/documents" className="block">
                  <Button variant="outline" className="w-full justify-start shadow-2xs">
                    <FileText className="w-4 h-4 mr-2" />
                    生成委托合同
                  </Button>
                </Link>
                <Link to="/documents" className="block">
                  <Button variant="outline" className="w-full justify-start shadow-2xs">
                    <FileText className="w-4 h-4 mr-2" />
                    生成出庭证
                  </Button>
                </Link>
              </div>
            </div>

            <div className="border-2 border-border bg-card p-4">
              <p className="text-sm text-muted-foreground">创建时间</p>
              <p className="font-mono text-sm mt-1">{legalCase.createdAt}</p>
              <p className="text-sm text-muted-foreground mt-3">最后更新</p>
              <p className="font-mono text-sm mt-1">{legalCase.updatedAt}</p>
            </div>

            {/* Comments Section */}
            <div className="border-2 border-border bg-card">
              <div className="p-4 border-b-2 border-border bg-secondary">
                <h2 className="font-bold">随心记</h2>
              </div>
              <div className="p-4 space-y-3">
                
                <textarea placeholder="添加笔记..." className="w-full min-h-[80px] p-3 text-sm border-2 border-border bg-background resize-none focus:outline-none focus:ring-2 focus:ring-primary" />
                <Button size="sm" className="w-full">
                  保存笔记
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>;
};
export default CaseDetailPage;