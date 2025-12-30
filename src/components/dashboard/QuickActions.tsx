import { Link } from 'react-router-dom';
import { Plus, FileText, Calculator, FolderOpen } from 'lucide-react';

const actions = [
  { to: '/cases/new', label: '新建案件', icon: Plus, description: '创建新的案件档案' },
  { to: '/documents', label: '生成文档', icon: FileText, description: '一键生成法律文书' },
  { to: '/tools', label: '律师工具', icon: Calculator, description: '常用计算和查询工具' },
  { to: '/archive', label: '立卷归档', icon: FolderOpen, description: 'AI智能分类整理' },
];

export const QuickActions = () => {
  return (
    <div className="border-2 border-border bg-card">
      <div className="p-4 border-b-2 border-border">
        <h3 className="font-bold text-lg">快捷操作</h3>
      </div>
      <div className="grid grid-cols-2 gap-0">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.to}
              to={action.to}
              className={`p-6 hover:bg-secondary transition-colors flex flex-col items-center text-center gap-2 ${
                index < 2 ? 'border-b-2 border-border' : ''
              } ${index % 2 === 0 ? 'border-r-2 border-border' : ''}`}
            >
              <div className="p-3 bg-primary">
                <Icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-medium">{action.label}</span>
              <span className="text-xs text-muted-foreground">{action.description}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
