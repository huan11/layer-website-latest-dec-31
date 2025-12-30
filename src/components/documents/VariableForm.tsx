import { useState } from 'react';
import { DocumentTemplate } from '@/types/case';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { FileDown } from 'lucide-react';

interface VariableFormProps {
  template: DocumentTemplate;
}

export const VariableForm = ({ template }: VariableFormProps) => {
  const [values, setValues] = useState<Record<string, string>>({});

  const handleGenerate = () => {
    const emptyFields = template.variables.filter((v) => !values[v]);
    if (emptyFields.length > 0) {
      toast.error(`请填写以下字段: ${emptyFields.join(', ')}`);
      return;
    }
    toast.success(`${template.name} 已生成！`);
  };

  return (
    <div className="border-2 border-border bg-card">
      <div className="p-4 border-b-2 border-border bg-secondary">
        <h3 className="font-bold">填写变量 - {template.name}</h3>
      </div>
      <div className="p-6 space-y-4">
        {template.variables.map((variable) => (
          <div key={variable} className="space-y-2">
            <Label htmlFor={variable}>{variable}</Label>
            <Input
              id={variable}
              value={values[variable] || ''}
              onChange={(e) => setValues({ ...values, [variable]: e.target.value })}
              placeholder={`请输入${variable}`}
            />
          </div>
        ))}
        <Button onClick={handleGenerate} className="w-full shadow-xs hover:shadow-sm mt-6">
          <FileDown className="w-4 h-4 mr-2" />
          一键生成文档
        </Button>
      </div>
    </div>
  );
};
