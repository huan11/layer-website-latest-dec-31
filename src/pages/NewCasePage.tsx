import { Layout } from '@/components/layout/Layout';
import { CaseForm } from '@/components/cases/CaseForm';
import { LegalCase } from '@/types/case';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { mockCases } from '@/data/mockData';
import { useEffect, useState } from 'react';

const NewCasePage = () => {
  const location = useLocation();
  const { id } = useParams();
  const [initialData, setInitialData] = useState<Partial<LegalCase> | undefined>(undefined);
  const isEditMode = !!id;

  useEffect(() => {
    if (isEditMode) {
      const existingCase = mockCases.find(c => c.id === id);
      if (existingCase) {
        setInitialData(existingCase);
      }
    }
  }, [id, isEditMode]);

  const handleSubmit = (data: Partial<LegalCase>) => {
    if (isEditMode && id) {
      // Edit existing case
      const index = mockCases.findIndex(c => c.id === id);
      if (index !== -1) {
        mockCases[index] = { ...mockCases[index], ...data };
      }
    } else {
      // Add new case to mockCases array
      const newCase: LegalCase = {
        ...data,
        id: (mockCases.length + 1).toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: data.status || '待受理',
        caseType: data.caseType || '民事',
        stage: data.stage || '一审',
        client: data.client || '',
        opposingParty: data.opposingParty || '',
        court: data.court || '',
        judge: data.judge || '',
        filingDate: data.filingDate || '',
        lawyer: data.lawyer || '',
        description: data.description || '',
        caseNumber: data.caseNumber || '',
        caseName: data.caseName || '',
      } as LegalCase;
      
      mockCases.unshift(newCase);
    }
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
            <h1 className="text-3xl font-bold">{isEditMode ? '编辑项目' : '新建项目'}</h1>
            <p className="text-muted-foreground mt-1">{isEditMode ? '修改项目信息' : '填写项目基本信息'}</p>
          </div>
        </div>

        <div className="border-2 border-border bg-card p-6">
          <CaseForm onSubmit={handleSubmit} initialData={initialData} key={initialData?.id || 'new'} />
        </div>
      </div>
    </Layout>
  );
};

export default NewCasePage;
