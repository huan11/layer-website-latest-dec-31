import { Link, useLocation } from 'react-router-dom';
import { Briefcase, FileText, Wrench, FolderOpen, LayoutDashboard, Bookmark, User, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';

const navItems = [
  { path: '/', label: '首页', icon: LayoutDashboard, isDropdown: false },
  { path: '/cases', label: '项目库', icon: Briefcase, isDropdown: false },
  { path: '/documents', label: '材料模板', icon: FileText, isDropdown: false },
  { path: '/tools', label: '计算工具', icon: Wrench, isDropdown: false },
  { path: '#', label: '快捷链接', icon: Bookmark, isDropdown: true },
  { path: '/archive', label: '未来', icon: FolderOpen, isDropdown: false },
];

const bookmarks = [
  { name: '中国裁判文书网', url: 'https://wenshu.court.gov.cn/' },
  { name: '国家企业信用信息公示系统', url: 'https://www.gsxt.gov.cn/' },
  { name: '中国执行信息公开网', url: 'https://zxgk.court.gov.cn/' },
  { name: '全国法院被执行人信息查询', url: 'https://zxgk.court.gov.cn/zhzxgk/' },
  { name: '中国法院网', url: 'https://www.chinacourt.org/' },
];

export const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="border-b-2 border-border bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">律</span>
            </div>
            <span className="font-bold text-xl tracking-tight">律智云</span>
          </Link>

          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              if (item.isDropdown) {
                return (
                  <DropdownMenu key={item.label}>
                    <DropdownMenuTrigger asChild>
                      <button
                        className={`flex items-center gap-2 px-4 py-2 font-medium transition-all border-2 bg-background text-foreground border-transparent hover:border-border hover:bg-secondary cursor-pointer`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="hidden md:inline">{item.label}</span>
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-64 bg-background border-2 border-border z-50">
                      <DropdownMenuLabel className="flex items-center gap-2">
                        <Bookmark className="w-4 h-4" />
                        常用网站
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {bookmarks.map((bookmark) => (
                        <DropdownMenuItem key={bookmark.url} asChild>
                          <a
                            href={bookmark.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between cursor-pointer"
                          >
                            <span>{bookmark.name}</span>
                            <ExternalLink className="w-3 h-3 text-muted-foreground" />
                          </a>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                );
              }

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 font-medium transition-all border-2 ${
                    isActive
                      ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                      : 'bg-background text-foreground border-transparent hover:border-border hover:bg-secondary'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden md:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2 ml-4">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="hidden md:inline">我的</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
