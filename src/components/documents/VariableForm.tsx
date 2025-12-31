import { useState, useEffect } from 'react';
import { DocumentTemplate } from '@/types/case';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { FileDown, Plus, Trash2, Upload } from 'lucide-react';

interface VariableFormProps {
  template: DocumentTemplate;
}

// Simple number to chinese capital converter
const digitToChinese = (n: number): string => {
  const fraction = ['角', '分'];
  const digit = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
  const unit = [['元', '万', '亿'], ['', '拾', '佰', '仟']];
  const head = n < 0 ? '欠' : '';
  n = Math.abs(n);
  let s = '';
  for (let i = 0; i < fraction.length; i++) {
    s += (digit[Math.floor(n * 10 * Math.pow(10, i)) % 10] + fraction[i]).replace(/零./, '');
  }
  s = s || '整';
  n = Math.floor(n);
  for (let i = 0; i < unit[0].length && n > 0; i++) {
    let p = '';
    for (let j = 0; j < unit[1].length && n > 0; j++) {
      p = digit[n % 10] + unit[1][j] + p;
      n = Math.floor(n / 10);
    }
    s = p.replace(/(零.)*零$/, '').replace(/^$/, '零') + unit[0][i] + s;
  }
  return head + s.replace(/(零.)*零元/, '元').replace(/(零.)+/g, '零').replace(/^整$/, '零元整');
};

const MultiValueInput = ({ value, onChange, placeholder }: { value: string, onChange: (val: string) => void, placeholder: string }) => {
  const [items, setItems] = useState<string[]>(value ? value.split('、') : ['']);
  const [batchInput, setBatchInput] = useState('');
  const [isBatchDialogOpen, setIsBatchDialogOpen] = useState(false);

  // Sync internal state when external value changes (e.g. initial load or reset)
  useEffect(() => {
    if (value) {
      setItems(value.split('、'));
    } else if (items.length === 0 || (items.length === 1 && items[0] === '')) {
       // Keep default empty state
    }
  }, [value]);

  const updateParent = (newItems: string[]) => {
    onChange(newItems.filter(v => v.trim()).join('、'));
  };

  const handleChange = (index: number, val: string) => {
    const newItems = [...items];
    newItems[index] = val;
    setItems(newItems);
    updateParent(newItems);
  };

  const handleAdd = () => {
    setItems([...items, '']);
  };

  const handleRemove = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    if (newItems.length === 0) newItems.push('');
    setItems(newItems);
    updateParent(newItems);
  };

  const handleBatchImport = () => {
    if (!batchInput.trim()) {
      setIsBatchDialogOpen(false);
      return;
    }
    
    // Split by common delimiters: newline, comma (full/half width)
    const newNames = batchInput
      .split(/[\n,，、]/)
      .map(s => s.trim())
      .filter(s => s.length > 0);
    
    if (newNames.length > 0) {
      // Filter out empty items from current list before appending
      const currentItems = items.filter(i => i.trim() !== '');
      const updatedItems = [...currentItems, ...newNames];
      setItems(updatedItems);
      updateParent(updatedItems);
      toast.success(`已批量添加 ${newNames.length} 个名字`);
    }
    
    setBatchInput('');
    setIsBatchDialogOpen(false);
  };

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={index} className="flex gap-2">
          <Input 
            value={item} 
            onChange={(e) => handleChange(index, e.target.value)} 
            placeholder={placeholder}
          />
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => handleRemove(index)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ))}
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={handleAdd} className="flex-1 border-dashed">
          <Plus className="w-4 h-4 mr-2" /> 添加
        </Button>
        <Dialog open={isBatchDialogOpen} onOpenChange={setIsBatchDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="flex-1 border-dashed">
              <Upload className="w-4 h-4 mr-2" /> 批量导入
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>批量导入名单</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>请输入名单列表（支持换行、逗号分隔）</Label>
                <Textarea 
                  placeholder="张三&#10;李四&#10;王五" 
                  rows={10}
                  value={batchInput}
                  onChange={(e) => setBatchInput(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsBatchDialogOpen(false)}>取消</Button>
              <Button onClick={handleBatchImport}>确认导入</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export const VariableForm = ({ template }: VariableFormProps) => {
  const [values, setValues] = useState<Record<string, string>>({});

  // Auto-generate capital amount when lowercase amount changes
  useEffect(() => {
    if (values['小写金额']) {
      const num = parseFloat(values['小写金额']);
      if (!isNaN(num)) {
        const capitalAmount = digitToChinese(num);
        setValues(prev => ({
          ...prev,
          '大写金额': capitalAmount
        }));
      }
    }
  }, [values['小写金额']]);

  const handleGenerate = () => {
    const emptyFields = template.variables.filter((v) => !values[v]);
    if (emptyFields.length > 0) {
      toast.error(`请填写以下字段: ${emptyFields.join(', ')}`);
      return;
    }
    toast.success(`${template.name} 已生成！`);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {template.variables.map((variable) => (
          <div key={variable} className="space-y-2">
            <Label htmlFor={variable}>{variable}</Label>
            {variable === '对方当事人' ? (
              <MultiValueInput
                value={values[variable] || ''}
                onChange={(val) => setValues({ ...values, [variable]: val })}
                placeholder={`请输入${variable}`}
              />
            ) : (
              <Input
                id={variable}
                value={values[variable] || ''}
                onChange={(e) => setValues({ ...values, [variable]: e.target.value })}
                placeholder={`请输入${variable}`}
                readOnly={variable === '大写金额'} // Make capital amount read-only as it's auto-generated
                className={variable === '大写金额' ? 'bg-muted' : ''}
              />
            )}
          </div>
        ))}
      </div>
      <Button onClick={handleGenerate} className="w-full shadow-xs hover:shadow-sm mt-6">
        <FileDown className="w-4 h-4 mr-2" />
        一键生成文档
      </Button>
    </div>
  );
};
