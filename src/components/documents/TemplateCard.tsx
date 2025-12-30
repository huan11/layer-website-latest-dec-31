import { DocumentTemplate } from '@/types/case';
import { FileText, FileCheck, FileSpreadsheet, Files } from 'lucide-react';

interface TemplateCardProps {
  template: DocumentTemplate;
  isSelected: boolean;
  onClick: () => void;
}

const iconMap: Record<DocumentTemplate['type'], typeof FileText> = {
  '委托书': FileText,
  '委托合同': FileCheck,
  '出庭证': FileSpreadsheet,
  '系列案': Files,
  '套件': Files,
};

// 模拟最近生成文档的委托人数据
const recentClientsMap: Record<string, string[]> = {
  '委托书': ['张三', '李四', '王五'],
  '委托合同': ['张三', '赵六'],
  '出庭证': ['李四', '王五', '钱七'],
  '系列案': ['某某公司'],
  '套件': ['张三', '李四', '王五'],
};

export const TemplateCard = ({ template, isSelected, onClick }: TemplateCardProps) => {
  const Icon = iconMap[template.type];
  const recentClients = recentClientsMap[template.type] || [];

  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-6 border-2 transition-all ${
        isSelected
          ? 'border-primary bg-secondary shadow-xs'
          : 'border-border bg-card hover:border-primary hover:bg-secondary/50'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 ${isSelected ? 'bg-primary' : 'bg-secondary'}`}>
          <Icon className={`w-6 h-6 ${isSelected ? 'text-primary-foreground' : 'text-foreground'}`} />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg">{template.name}</h3>
          <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {template.variables.slice(0, 3).map((variable) => (
              <span key={variable} className="px-2 py-0.5 text-xs bg-accent font-mono">
                {variable}
              </span>
            ))}
            {template.variables.length > 3 && (
              <span className="px-2 py-0.5 text-xs bg-accent font-mono">
                +{template.variables.length - 3}
              </span>
            )}
          </div>
          {recentClients.length > 0 && (
            <div className="mt-3 text-xs text-muted-foreground">
              <span>最近: </span>
              <span>{recentClients.join('、')}</span>
            </div>
          )}
        </div>
      </div>
    </button>
  );
};
