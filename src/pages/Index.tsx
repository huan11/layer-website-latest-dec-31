import { Layout } from '@/components/layout/Layout';
import { StatCard } from '@/components/dashboard/StatCard';
import { RecentCases } from '@/components/dashboard/RecentCases';
import { UpcomingCourts } from '@/components/dashboard/UpcomingCourts';
import { DeadlineReminders } from '@/components/dashboard/DeadlineReminders';
import { TodoList } from '@/components/dashboard/TodoList';
import { NoticeBar } from '@/components/dashboard/NoticeBar';
import { mockCases } from '@/data/mockData';
import { Clock, CheckCircle, Archive } from 'lucide-react';
const Index = () => {
  const stats = {
    ongoing: mockCases.filter(c => c.status === '进行中').length,
    nonLitigation: 5, // Mock data for non-litigation cases
    archived: mockCases.filter(c => c.status === '已结案').length
  };
  return <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="border-b-2 border-border pb-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-8 mb-4">
            <h1 className="text-4xl font-bold tracking-tight">
              你好，张律师！
            </h1>
            <NoticeBar />
          </div>
          <p className="text-muted-foreground text-lg ml-1">欢迎回来，今天是 {new Date().toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
          })}</p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8 mb-8">
            <UpcomingCourts />
            <DeadlineReminders />
            <TodoList />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard title="进行中的诉讼案件" value={stats.ongoing} icon={<Clock className="w-6 h-6" />} subtitle="正在处理" showNewCase />
          <StatCard title="进行中的非诉/项目" value={stats.nonLitigation} icon={<CheckCircle className="w-6 h-6" />} subtitle="正在处理" />
          <StatCard title="归档项目" value={stats.archived} icon={<Archive className="w-6 h-6" />} subtitle="已结案" />
        </div>

        {/* Main Content */}
        <RecentCases cases={mockCases} />
      </div>
    </Layout>;
};
export default Index;