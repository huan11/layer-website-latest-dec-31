import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  subtitle?: string;
  showNewCase?: boolean;
}

export const StatCard = ({ title, value, icon, subtitle, showNewCase }: StatCardProps) => {
  return (
    <div className="border-2 border-border bg-card p-6 shadow-sm hover:shadow-xs transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{title}</p>
          <p className="mt-2 text-4xl font-bold">{value}</p>
          {subtitle && (
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          )}
          {showNewCase && (
            <Button asChild size="sm" className="mt-3">
              <Link to="/cases/new">
                <Plus className="w-4 h-4 mr-1" />
                新建案件
              </Link>
            </Button>
          )}
        </div>
        <div className="p-3 bg-secondary border-2 border-border">
          {icon}
        </div>
      </div>
    </div>
  );
};