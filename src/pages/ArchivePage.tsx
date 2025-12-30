import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Upload, Sparkles, FolderOpen, Printer } from 'lucide-react';

const ArchivePage = () => {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="border-b-2 border-border pb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 text-xs font-bold bg-accent uppercase">即将推出</span>
            <span className="px-2 py-0.5 text-xs font-bold bg-primary text-primary-foreground">AI 驱动</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">立卷归档</h1>
          <p className="text-muted-foreground mt-2">AI 智能分类整理案件材料，一键生成卷宗目录</p>
        </div>

        {/* Feature Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Area */}
          <div className="border-2 border-dashed border-border bg-card p-12 text-center">
            <div className="mx-auto w-fit p-4 bg-secondary mb-4">
              <Upload className="w-12 h-12" />
            </div>
            <h3 className="font-bold text-xl">上传案件材料</h3>
            <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
              支持 PDF、Word、图片等多种格式，批量上传案件相关文档
            </p>
            <Button className="mt-6 shadow-xs" disabled>
              选择文件上传
            </Button>
          </div>

          {/* Features List */}
          <div className="space-y-4">
            <div className="border-2 border-border bg-card p-6 flex gap-4">
              <div className="p-3 bg-primary h-fit">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold">AI 智能分类</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  AI 自动识别文档类型，按照案件节点进行智能分类整理
                </p>
              </div>
            </div>

            <div className="border-2 border-border bg-card p-6 flex gap-4">
              <div className="p-3 bg-primary h-fit">
                <FolderOpen className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold">自动生成目录</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  根据分类结果自动生成卷宗目录，符合归档规范
                </p>
              </div>
            </div>

            <div className="border-2 border-border bg-card p-6 flex gap-4">
              <div className="p-3 bg-primary h-fit">
                <Printer className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold">批量打印</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  支持按顺序批量打印，一键输出整套案卷材料
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Preview */}
        <div className="border-2 border-border bg-card">
          <div className="p-4 border-b-2 border-border bg-secondary">
            <h2 className="font-bold">功能预览</h2>
          </div>
          <div className="p-8">
            <div className="max-w-2xl mx-auto">
              <div className="space-y-3">
                <div className="p-4 border-2 border-border bg-secondary/50">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm bg-primary text-primary-foreground px-2 py-0.5">01</span>
                    <span className="font-medium">起诉状</span>
                    <span className="text-sm text-muted-foreground ml-auto">起诉状.pdf</span>
                  </div>
                </div>
                <div className="p-4 border-2 border-border bg-secondary/50">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm bg-primary text-primary-foreground px-2 py-0.5">02</span>
                    <span className="font-medium">证据材料</span>
                    <span className="text-sm text-muted-foreground ml-auto">共 5 份</span>
                  </div>
                </div>
                <div className="p-4 border-2 border-border bg-secondary/50">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm bg-primary text-primary-foreground px-2 py-0.5">03</span>
                    <span className="font-medium">委托手续</span>
                    <span className="text-sm text-muted-foreground ml-auto">共 3 份</span>
                  </div>
                </div>
                <div className="p-4 border-2 border-border bg-secondary/50">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm bg-primary text-primary-foreground px-2 py-0.5">04</span>
                    <span className="font-medium">开庭笔录</span>
                    <span className="text-sm text-muted-foreground ml-auto">庭审笔录.pdf</span>
                  </div>
                </div>
                <div className="p-4 border-2 border-border bg-secondary/50">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm bg-primary text-primary-foreground px-2 py-0.5">05</span>
                    <span className="font-medium">判决书</span>
                    <span className="text-sm text-muted-foreground ml-auto">民事判决书.pdf</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ArchivePage;
