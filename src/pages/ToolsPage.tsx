import { Layout } from '@/components/layout/Layout';
import { Calculator, Clock, Calendar, Scale, BookOpen, FileSearch, Gavel, Users } from 'lucide-react';

const tools = [
  {
    icon: Calculator,
    name: '诉讼费计算器',
    description: '根据案件标的额计算诉讼费用',
  },
  {
    icon: Clock,
    name: '诉讼时效计算',
    description: '计算各类案件的诉讼时效',
  },
  {
    icon: Calendar,
    name: '期间计算器',
    description: '计算法律规定的各种期间',
  },
  {
    icon: Scale,
    name: '利息计算器',
    description: '计算LPR利率及违约金',
  },
  {
    icon: BookOpen,
    name: '法规检索',
    description: '快速检索法律法规和司法解释',
  },
  {
    icon: FileSearch,
    name: '案例检索',
    description: '检索类似案例和裁判文书',
  },
  {
    icon: Gavel,
    name: '管辖查询',
    description: '查询案件管辖法院',
  },
  {
    icon: Users,
    name: '律师费参考',
    description: '各地律师收费标准参考',
  },
];

const ToolsPage = () => {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="border-b-2 border-border pb-6">
          <h1 className="text-4xl font-bold tracking-tight">计算工具</h1>
          <p className="text-muted-foreground mt-2">常用法律计算和查询工具</p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.name}
                className="p-6 border-2 border-border bg-card text-left hover:bg-secondary hover:shadow-xs transition-all group"
              >
                <div className="p-3 bg-secondary group-hover:bg-primary w-fit transition-colors">
                  <Icon className="w-6 h-6 group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-bold mt-4">{tool.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{tool.description}</p>
              </button>
            );
          })}
        </div>

        {/* Coming Soon Notice */}
        <div className="border-2 border-dashed border-border p-8 text-center">
          <p className="text-muted-foreground">更多工具正在开发中，敬请期待...</p>
        </div>
      </div>
    </Layout>
  );
};

export default ToolsPage;
