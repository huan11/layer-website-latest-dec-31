import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { TemplateCard } from '@/components/documents/TemplateCard';
import { VariableForm } from '@/components/documents/VariableForm';
import { documentTemplates, caseMaterialSuiteVariables } from '@/data/mockData';
import { Plus } from 'lucide-react';
import { DocumentTemplate } from '@/types/case';

// 委托书、委托合同、出庭证合并为一个模板
const caseMaterialSuite: DocumentTemplate = {
  id: 'suite',
  name: '委托书，委托合同，出庭证',
  type: '套件',
  description: '一键生成委托书、委托合同、出庭证三份文档',
  variables: caseMaterialSuiteVariables,
};

// 合并后的所有模板列表
const allTemplates: DocumentTemplate[] = [
  caseMaterialSuite,
  ...documentTemplates.filter((t) => !['委托书', '委托合同', '出庭证'].includes(t.type)),
];

const DocumentsPage = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate>(caseMaterialSuite);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="border-b-2 border-border pb-6">
          <h1 className="text-4xl font-bold tracking-tight">材料模板</h1>
          <p className="text-muted-foreground mt-2">选择模板，填写变量，一键生成法律文书</p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Templates */}
          <div className="space-y-4">
            <h2 className="font-bold text-lg">选择模板</h2>
            
            {/* 所有模板 */}
            <div className="space-y-3">
              {allTemplates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  isSelected={selectedTemplate.id === template.id}
                  onClick={() => setSelectedTemplate(template)}
                />
              ))}
            </div>

            {/* Add Template Button */}
            <button
              className="w-full p-6 border-2 border-dashed border-border bg-card hover:border-primary hover:bg-secondary/50 transition-all flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">新增模板</span>
            </button>
          </div>

          {/* Variable Form */}
          <div className="space-y-4">
            <h2 className="font-bold text-lg">填写内容</h2>
            <VariableForm template={selectedTemplate} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DocumentsPage;
