import { Layout } from '@/components/layout/Layout';
import { RecentCases } from '@/components/dashboard/RecentCases';
import { UpcomingCourts } from '@/components/dashboard/UpcomingCourts';
import { DeadlineReminders } from '@/components/dashboard/DeadlineReminders';
import { NoticeBar } from '@/components/dashboard/NoticeBar';
import { TodoList } from '@/components/dashboard/TodoList';
import { QuickNote } from '@/components/dashboard/QuickNote';
import { mockCases } from '@/data/mockData';

const Index = () => {
  return (
    <Layout>
      <div className="space-y-4">
        {/* Header */}
        <div className="border-b-2 border-border pb-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-2">
            <div className="flex flex-col gap-1 self-start mt-2">
              <h1 className="text-4xl font-bold tracking-tight">
                苏律师，新年好！
              </h1>
              <p className="text-sm text-muted-foreground">
                此刻全国共有 <span className="font-bold text-foreground">13,582</span> 名律师在这里和你一样默默努力
              </p>
            </div>
            <div className="w-[400px]">
              <DeadlineReminders />
            </div>
          </div>
          <NoticeBar />
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8 mb-8 items-stretch">
            <div className="w-full lg:w-1/4 h-full">
                <QuickNote />
            </div>
            <div className="w-full lg:w-2/4 h-full">
                <UpcomingCourts />
            </div>
            <div className="w-full lg:w-1/4 h-full">
                <TodoList />
            </div>
        </div>

        {/* Main Content */}
        <RecentCases cases={mockCases} />
      </div>
    </Layout>
  );
};
export default Index;