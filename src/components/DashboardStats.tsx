import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Mail, 
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Building2,
  MousePointer,
  MessageSquare,
  Activity
} from "lucide-react";
import { useDashboardOverview } from "@/hooks/useDashboard";
import { cn } from "@/lib/utils";

const StatsCard = ({ 
  title, 
  value, 
  description, 
  icon: Icon, 
  trend, 
  trendValue, 
  color = "primary",
  isLoading = false 
}: {
  title: string;
  value: string | number;
  description: string;
  icon: any;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  color?: string;
  isLoading?: boolean;
}) => {
  if (isLoading) {
    return (
      <Card className="glass hover-lift border border-border/50 group overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-8 rounded-xl" />
        </CardHeader>
        <CardContent className="relative">
          <Skeleton className="h-8 w-16 mb-2" />
          <Skeleton className="h-3 w-20" />
        </CardContent>
      </Card>
    );
  }

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <ArrowUpRight className="h-3 w-3" />;
      case 'down':
        return <ArrowDownRight className="h-3 w-3" />;
      default:
        return null;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-success bg-success/10';
      case 'down':
        return 'text-destructive bg-destructive/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  return (
    <Card className="glass hover-lift border border-border/50 group overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
          {title}
        </CardTitle>
        <div className={`rounded-xl p-2.5 bg-${color}/10 group-hover:scale-110 transition-transform duration-200`}>
          <Icon className={`h-4 w-4 text-${color}`} />
        </div>
      </CardHeader>
      <CardContent className="relative">
        <div className="flex items-center justify-between">
          <div className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            {value}
          </div>
          {trendValue && (
            <div className={`flex items-center gap-1 text-sm px-2 py-1 rounded-full ${getTrendColor()}`}>
              {getTrendIcon()}
              {trendValue}
            </div>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

export function DashboardStats() {
  const { data: dashboardOverview, isLoading, error } = useDashboardOverview();

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center animate-fade-in">
          <h3 className="text-2xl font-bold mb-2">Campaign Performance</h3>
          <p className="text-muted-foreground">Track your SEO prospecting success</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="glass border border-border/50">
              <CardContent className="p-6 text-center">
                <p className="text-sm text-muted-foreground">Failed to load</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const overview = dashboardOverview;

  const stats = [
    {
      title: "Active Campaigns",
      value: overview?.campaigns?.active || 0,
      description: `${overview?.campaigns?.total || 0} total campaigns`,
      icon: Target,
      color: "primary",
      trendValue: overview?.campaigns?.this_week ? `+${overview.campaigns.this_week} this week` : undefined,
      trend: (overview?.campaigns?.this_week || 0) > 0 ? 'up' as const : 'neutral' as const
    },
    {
      title: "Total Prospects",
      value: (overview?.prospects?.total || 0).toLocaleString(),
      description: `${overview?.prospects?.qualified || 0} qualified`,
      icon: Building2,
      color: "success",
      trendValue: overview?.prospects?.this_week ? `+${overview.prospects.this_week} this week` : undefined,
      trend: (overview?.prospects?.this_week || 0) > 0 ? 'up' as const : 'neutral' as const
    },
    {
      title: "Conversion Rate",
      value: `${overview?.campaigns?.conversion_rate || 0}%`,
      description: "prospect qualification",
      icon: Activity,
      color: "warning",
      trend: (overview?.campaigns?.conversion_rate || 0) > 5 ? 'up' as const : (overview?.campaigns?.conversion_rate || 0) > 2 ? 'neutral' as const : 'down' as const
    },
    {
      title: "Response Rate",
      value: `${overview?.performance?.avg_response_rate || 0}%`,
      description: "average email replies",
      icon: MessageSquare,
      color: "primary",
      trend: (overview?.performance?.avg_response_rate || 0) > 10 ? 'up' as const : (overview?.performance?.avg_response_rate || 0) > 5 ? 'neutral' as const : 'down' as const,
      trendValue: `${overview?.performance?.avg_conversion_rate || 0}% conversion`
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center animate-fade-in">
        <h3 className="text-2xl font-bold mb-2">Campaign Performance</h3>
        <p className="text-muted-foreground">Track your SEO prospecting success</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
        {stats.map((stat, index) => (
          <StatsCard 
            key={index}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
            trend={stat.trend}
            trendValue={stat.trendValue}
            color={stat.color}
            isLoading={isLoading}
          />
        ))}
      </div>
      
      {/* Additional Revenue Stats */}
      {overview?.performance && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <Card className="glass hover-lift border border-border/50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Revenue Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total Revenue</span>
                <span className="text-lg font-semibold text-green-600">
                  ${(overview.performance.total_revenue || 0).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Average Deal Size</span>
                <span className="text-lg font-semibold text-blue-600">
                  ${(overview.performance.avg_deal_size || 0).toLocaleString()}
                </span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass hover-lift border border-border/50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Prospect Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Qualified</span>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                  {overview.prospects?.qualified || 0}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Contacted</span>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">
                  {overview.prospects?.contacted || 0}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}