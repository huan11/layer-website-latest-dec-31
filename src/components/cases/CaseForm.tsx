import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LegalCase } from '@/types/case';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

interface CaseFormProps {
  initialData?: Partial<LegalCase>;
  onSubmit: (data: Partial<LegalCase>) => void;
}

export const CaseForm = ({ initialData, onSubmit }: CaseFormProps) => {
  const navigate = useNavigate();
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
    ...initialData,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.caseName || !formData.client) {
      toast.error('请填写必填项');
      return;
    }
    onSubmit(formData);
    toast.success(initialData ? '案件已更新' : '案件已创建');
    navigate('/cases');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="caseName">案件名称 *</Label>
          <Input
            id="caseName"
            value={formData.caseName}
            onChange={(e) => setFormData({ ...formData, caseName: e.target.value })}
            placeholder="例：张三诉李四合同纠纷案"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="caseNumber">案号</Label>
          <Input
            id="caseNumber"
            value={formData.caseNumber}
            onChange={(e) => setFormData({ ...formData, caseNumber: e.target.value })}
            placeholder="例：(2024)沪0101民初1234号"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="caseType">案件类型</Label>
          <Select
            value={formData.caseType}
            onValueChange={(value) => setFormData({ ...formData, caseType: value as LegalCase['caseType'] })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="民事">民事</SelectItem>
              <SelectItem value="刑事">刑事</SelectItem>
              <SelectItem value="行政">行政</SelectItem>
              <SelectItem value="仲裁">仲裁</SelectItem>
              <SelectItem value="其他">其他</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">案件状态</Label>
          <Select
            value={formData.status}
            onValueChange={(value) => setFormData({ ...formData, status: value as LegalCase['status'] })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="待受理">待受理</SelectItem>
              <SelectItem value="进行中">进行中</SelectItem>
              <SelectItem value="已结案">已结案</SelectItem>
              <SelectItem value="暂停">暂停</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="client">当事人（委托人） *</Label>
          <Input
            id="client"
            value={formData.client}
            onChange={(e) => setFormData({ ...formData, client: e.target.value })}
            placeholder="当事人姓名"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="opposingParty">对方当事人</Label>
          <Input
            id="opposingParty"
            value={formData.opposingParty}
            onChange={(e) => setFormData({ ...formData, opposingParty: e.target.value })}
            placeholder="对方当事人姓名"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="court">受理法院</Label>
          <Input
            id="court"
            value={formData.court}
            onChange={(e) => setFormData({ ...formData, court: e.target.value })}
            placeholder="法院名称"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="judge">承办法官</Label>
          <Input
            id="judge"
            value={formData.judge}
            onChange={(e) => setFormData({ ...formData, judge: e.target.value })}
            placeholder="法官姓名"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="filingDate">立案日期</Label>
          <Input
            id="filingDate"
            type="date"
            value={formData.filingDate}
            onChange={(e) => setFormData({ ...formData, filingDate: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="lawyer">承办律师</Label>
          <Input
            id="lawyer"
            value={formData.lawyer}
            onChange={(e) => setFormData({ ...formData, lawyer: e.target.value })}
            placeholder="律师姓名"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">案件描述</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="案件基本情况描述..."
          rows={4}
        />
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="shadow-xs hover:shadow-sm">
          {initialData ? '保存修改' : '创建案件'}
        </Button>
        <Button type="button" variant="outline" onClick={() => navigate('/cases')}>
          取消
        </Button>
      </div>
    </form>
  );
};
