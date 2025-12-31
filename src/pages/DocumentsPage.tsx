import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { TemplateCard } from '@/components/documents/TemplateCard';
import { VariableForm } from '@/components/documents/VariableForm';
import { documentTemplates, caseMaterialSuiteVariables } from '@/data/mockData';
import { Plus } from 'lucide-react';
import { DocumentTemplate } from '@/types/case';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';

// 委托书、委托合同、出庭证合并为一个模板
const caseMaterialSuite: DocumentTemplate = {
  id: 'suite',
  name: '委托书，委托合同，出庭证',
  type: '套件',
  description: '一键生成委托书、委托合同、出庭证三份文档',
  variables: ['委托人', '对方当事人', '阶段', '小写金额', '大写金额'],
};

// 合并后的所有模板列表
const allTemplates: DocumentTemplate[] = [
  caseMaterialSuite,
  ...documentTemplates.filter((t) => !['委托书', '委托合同', '出庭证'].includes(t.type)),
];

const DocumentsPage = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const handleTemplateClick = (template: DocumentTemplate) => {
    setSelectedTemplate(template);
    setIsSheetOpen(true);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="border-b-2 border-border pb-6">
          <h1 className="text-4xl font-bold tracking-tight">材料模板</h1>
          <p className="text-muted-foreground mt-2">选择模板，填写变量，一键批量生成材料</p>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Templates */}
          <div className="space-y-4">
            <h2 className="font-bold text-lg">选择模板</h2>
            
            {/* 所有模板 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allTemplates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  isSelected={false}
                  onClick={() => handleTemplateClick(template)}
                />
              ))}
              
              {/* Add Template Button */}
              <button
                className="w-full h-full min-h-[140px] p-6 border-2 border-dashed border-border bg-card hover:border-primary hover:bg-secondary/50 transition-all flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-foreground rounded-lg"
              >
                <Plus className="w-8 h-8" />
                <span className="font-medium">新增模板</span>
              </button>
            </div>
          </div>
        </div>

        {/* Variable Form Drawer */}
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
            <SheetHeader className="mb-6">
              <SheetTitle className="text-2xl font-bold">{selectedTemplate?.name}</SheetTitle>
              <SheetDescription>
                {selectedTemplate?.description}
              </SheetDescription>
            </SheetHeader>
            {selectedTemplate && (
              <VariableForm key={selectedTemplate.id} template={selectedTemplate} />
            )}
          </SheetContent>
        </Sheet>
      </div>
    </Layout>
  );
};

export default DocumentsPage;
