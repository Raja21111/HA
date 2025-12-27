import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  description?: string;
  icon?: React.ElementType;
  className?: string;
}

export function MetricCard({ 
  title, 
  value, 
  trend, 
  trendDirection = 'neutral', 
  description,
  icon: Icon,
  className 
}: MetricCardProps) {
  return (
    <Card className={cn("hover:shadow-xl hover:border-primary/20 transition-all duration-300", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </CardTitle>
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold font-display tracking-tight text-foreground">{value}</div>
        {(trend || description) && (
          <p className="text-xs text-muted-foreground mt-2 flex items-center">
            {trend && (
              <span className={cn(
                "font-medium mr-2 flex items-center px-1.5 py-0.5 rounded-full text-[10px]",
                trendDirection === 'up' && "text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30",
                trendDirection === 'down' && "text-rose-600 bg-rose-100 dark:bg-rose-900/30",
                trendDirection === 'neutral' && "text-gray-600 bg-gray-100 dark:bg-gray-800"
              )}>
                {trendDirection === 'up' && <ArrowUpRight className="h-3 w-3 mr-1" />}
                {trendDirection === 'down' && <ArrowDownRight className="h-3 w-3 mr-1" />}
                {trend}
              </span>
            )}
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
