import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, FileText, Wrench, FolderOpen, LayoutDashboard, Bookmark, User, ExternalLink, Plus, Trash2, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

const navItems = [
  { path: '/', label: '首页', icon: LayoutDashboard, isDropdown: false },
  { path: '/cases', label: '我的项目库', icon: Briefcase, isDropdown: false },
  { path: '/documents', label: '材料模板', icon: FileText, isDropdown: false },
  { path: '/tools', label: '计算工具', icon: Wrench, isDropdown: false },
  { path: '#', label: '网站收藏', icon: Bookmark, isDropdown: true },
];

interface BookmarkItem {
  id: string;
  name: string;
  url: string;
}

const initialBookmarks: BookmarkItem[] = [
  { id: '1', name: '中国裁判文书网', url: 'https://wenshu.court.gov.cn/' },
  { id: '2', name: '国家企业信用信息公示系统', url: 'https://www.gsxt.gov.cn/' },
  { id: '3', name: '中国执行信息公开网', url: 'https://zxgk.court.gov.cn/' },
  { id: '4', name: '全国法院被执行人信息查询', url: 'https://zxgk.court.gov.cn/zhzxgk/' },
  { id: '5', name: '中国法院网', url: 'https://www.chinacourt.org/' },
];

export const Navbar = () => {
  const location = useLocation();
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(initialBookmarks);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBookmark, setEditingBookmark] = useState<BookmarkItem | null>(null);
  const [formData, setFormData] = useState({ name: '', url: '' });

  const handleAdd = () => {
    setEditingBookmark(null);
    setFormData({ name: '', url: '' });
    setIsDialogOpen(true);
  };

  const handleEdit = (e: React.MouseEvent, bookmark: BookmarkItem) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingBookmark(bookmark);
    setFormData({ name: bookmark.name, url: bookmark.url });
    setIsDialogOpen(true);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setBookmarks(bookmarks.filter(b => b.id !== id));
    toast.success('已删除收藏');
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.url) {
      toast.error('请填写名称和网址');
      return;
    }

    if (editingBookmark) {
      setBookmarks(bookmarks.map(b => 
        b.id === editingBookmark.id ? { ...b, ...formData } : b
      ));
      toast.success('已更新收藏');
    } else {
      const newBookmark = {
        id: Date.now().toString(),
        ...formData
      };
      setBookmarks([...bookmarks, newBookmark]);
      toast.success('已添加收藏');
    }
    setIsDialogOpen(false);
  };

  return (
    <nav className="border-b-2 border-border bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-bold text-xl tracking-tight">Hi小律</span>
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
                    <DropdownMenuContent align="end" className="w-80 bg-background border-2 border-border z-50">
                      <DropdownMenuLabel className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bookmark className="w-4 h-4" />
                          常用网站
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-6 px-2 text-xs"
                          onClick={handleAdd}
                        >
                          <Plus className="w-3 h-3 mr-1" /> 添加
                        </Button>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <div className="max-h-[300px] overflow-y-auto">
                        {bookmarks.map((bookmark) => (
                          <DropdownMenuItem key={bookmark.id} className="group flex items-center justify-between cursor-pointer">
                            <a
                              href={bookmark.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 flex-1 truncate mr-2"
                            >
                              <ExternalLink className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                              <span className="truncate">{bookmark.name}</span>
                            </a>
                            <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity gap-1">
                              <button
                                onClick={(e) => handleEdit(e, bookmark)}
                                className="p-1 hover:bg-accent rounded"
                              >
                                <Edit2 className="w-3 h-3 text-muted-foreground" />
                              </button>
                              <button
                                onClick={(e) => handleDelete(e, bookmark.id)}
                                className="p-1 hover:bg-destructive/10 rounded"
                              >
                                <Trash2 className="w-3 h-3 text-destructive" />
                              </button>
                            </div>
                          </DropdownMenuItem>
                        ))}
                      </div>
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

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingBookmark ? '编辑收藏' : '添加收藏'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">网站名称</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="例如：中国裁判文书网"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="url">网址链接</Label>
              <Input
                id="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                placeholder="https://"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>取消</Button>
            <Button onClick={handleSubmit}>确认</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </nav>
  );
};
