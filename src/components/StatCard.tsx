import { Card, CardContent } from '@/components/ui/card';

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  trend?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  description,
  trend,
}) => {
  return (
    <Card className="hover:shadow-md transition-all duration-200 border-muted">
      <CardContent className="pt-6 pb-6">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-4xl font-bold text-foreground">{value}</h3>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
          {trend && (
            <p className="text-sm text-success font-medium">{trend}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
