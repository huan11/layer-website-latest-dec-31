import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LegalCase } from '@/types/case';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface CaseFormProps {
  initialData?: Partial<LegalCase>;
  onSubmit: (data: Partial<LegalCase>) => void;
}

export const CaseForm = ({ initialData, onSubmit }: CaseFormProps) => {
  const navigate = useNavigate();
  const [projectType, setProjectType] = useState<'litigation' | 'non-litigation'>(
    initialData?.caseType === '非诉' ? 'non-litigation' : 'litigation'
  );
  
  const [formData, setFormData] = useState<Partial<LegalCase>>({
    caseName: '',
    caseNumber: '',
    caseType: '民事',
    status: '待受理',
    client: '',
    opposingParty: '',
    court: '',
    judge: '',
    filingDate: '',
    lawyer: '',
    description: '',
    servicePeriod: '',
    caseAmount: 0,
    ...initialData,
  });

  useEffect(() => {
    if (projectType === 'non-litigation') {
      setFormData(prev => ({ ...prev, caseType: '非诉' }));
    } else {
      setFormData(prev => ({ ...prev, caseType: '民事' }));
    }
  }, [projectType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.caseName || !formData.client) {
      toast.error('请填写必填项');
      return;
    }
    onSubmit(formData);
    toast.success(initialData ? '项目已更新' : '项目已创建');
    navigate('/cases');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-center">
        <Tabs value={projectType} onValueChange={(v) => setProjectType(v as 'litigation' | 'non-litigation')} className="w-full max-w-md">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="litigation">诉讼</TabsTrigger>
            <TabsTrigger value="non-litigation">非诉</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectType === 'litigation' ? (
            // Litigation Fields
            <>
              <div className="space-y-2">
                <Label htmlFor="client">委托人 *</Label>
                <Input
                  id="client"
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  placeholder="例：刘德华"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="caseName">案由 *</Label>
                <Input
                  id="caseName"
                  value={formData.caseName}
                  onChange={(e) => setFormData({ ...formData, caseName: e.target.value })}
                  placeholder="例：民间借贷"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="caseNumber">案号</Label>
                <Input
                  id="caseNumber"
                  value={formData.caseNumber}
                  onChange={(e) => setFormData({ ...formData, caseNumber: e.target.value })}
                  placeholder="请输入案号"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="caseAmount">项目金额 (元)</Label>
                <Input
                  id="caseAmount"
                  type="number"
                  value={formData.caseAmount || ''}
                  onChange={(e) => setFormData({ ...formData, caseAmount: Number(e.target.value) })}
                  placeholder="请输入金额"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">备注</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="请输入备注"
                />
              </div>
            </>
          ) : (
            // Non-Litigation Fields
            <>
              <div className="space-y-2">
                <Label htmlFor="client">服务对象 *</Label>
                <Input
                  id="client"
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  placeholder="简称：和安超市（全称、统一社会信用代码、住所地）"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="caseName">服务项目 *</Label>
                <Input
                  id="caseName"
                  value={formData.caseName}
                  onChange={(e) => setFormData({ ...formData, caseName: e.target.value })}
                  placeholder="例：和安超市劳动用工专项"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="opposingParty">项目联系人</Label>
                <Textarea
                  id="opposingParty"
                  value={formData.opposingParty}
                  onChange={(e) => setFormData({ ...formData, opposingParty: e.target.value })}
                  placeholder={`部门：人事部\n姓名：黄经理\n电话：13977912345\n联系人备用联系方式：18977912345`}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="servicePeriod">服务周期</Label>
                <Input
                  id="servicePeriod"
                  value={formData.servicePeriod || ''}
                  onChange={(e) => setFormData({ ...formData, servicePeriod: e.target.value })}
                  placeholder="例：2025 年 1 月 1 日 ——2025 年 12 月 31 日"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="caseAmount">项目金额 (元)</Label>
                <Input
                  id="caseAmount"
                  type="number"
                  value={formData.caseAmount || ''}
                  onChange={(e) => setFormData({ ...formData, caseAmount: Number(e.target.value) })}
                  placeholder="请输入金额"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">备注</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="请输入备注"
                />
              </div>
            </>
          )}
        </div>

        <div className="flex gap-4">
          <Button type="submit" className="shadow-xs hover:shadow-sm">
            {initialData ? '保存修改' : '创建项目'}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate('/cases')}>
            取消
          </Button>
        </div>
      </form>
    </div>
  );
};
