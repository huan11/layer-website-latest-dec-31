import { Layout } from '@/components/layout/Layout';
import { CaseForm } from '@/components/cases/CaseForm';
import { LegalCase } from '@/types/case';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const NewCasePage = () => {
  const handleSubmit = (data: Partial<LegalCase>) => {
    console.log('New case:', data);
    // In a real app, this would save to the database
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Link to="/cases">
            <Button variant="outline" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">新建案件</h1>
            <p className="text-muted-foreground mt-1">填写案件基本信息</p>
          </div>
        </div>

        <div className="border-2 border-border bg-card p-6">
          <CaseForm onSubmit={handleSubmit} />
        </div>
      </div>
    </Layout>
  );
};

export default NewCasePage;
