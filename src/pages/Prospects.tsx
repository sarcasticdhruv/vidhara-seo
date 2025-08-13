import { SidebarTrigger } from "@/components/ui/sidebar";
import { ProspectsList } from "@/components/ProspectsList";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, User, Building2, TrendingUp, Users, Mail, Plus, Filter } from "lucide-react";
import { useProspectStats } from "@/hooks/useProspects";

const Prospects = () => {
  const { data: stats, isLoading: statsLoading } = useProspectStats();

  const getStatCards = () => {
    if (statsLoading) {
      return Array.from({ length: 4 }).map((_, i) => (
        <Card key={i} className="glass hover-lift border border-border/50 animate-pulse">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-4 w-20 bg-muted rounded"></div>
              <div className="h-8 w-8 bg-muted rounded-lg"></div>
            </div>
            <div className="h-8 w-16 bg-muted rounded mb-2"></div>
            <div className="h-3 w-24 bg-muted rounded"></div>
          </CardContent>
        </Card>
      ));
    }

    const prospectStats = [
      {
        title: "Total Prospects",
        value: stats?.total?.toLocaleString() || "0",
        change: stats?.change_total ? `${stats.change_total > 0 ? '+' : ''}${stats.change_total}%` : undefined,
        trend: stats?.change_total ? (stats.change_total > 0 ? "up" : "down") : "neutral",
        icon: Building2,
        color: "primary",
        subtitle: `${stats?.this_week || 0} this week`
      },
      {
        title: "New This Week",
        value: stats?.this_week?.toString() || "0",
        change: stats?.change_weekly ? `${stats.change_weekly > 0 ? '+' : ''}${stats.change_weekly}%` : undefined,
        trend: stats?.change_weekly ? (stats.change_weekly > 0 ? "up" : "down") : "neutral",
        icon: TrendingUp,
        color: "success",
        subtitle: "compared to last week"
      },
      {
        title: "Contacted",
        value: stats?.contacted?.toString() || "0",
        change: stats?.contacted_rate ? `${stats.contacted_rate}%` : undefined,
        trend: stats?.contacted_rate > 50 ? "up" : "neutral",
        icon: Mail,
        color: "warning",
        subtitle: `${Math.round(((stats?.contacted || 0) / (stats?.total || 1)) * 100)}% of total`
      },
      {
        title: "Qualified",
        value: stats?.qualified?.toString() || "0",
        change: stats?.qualification_rate ? `${stats.qualification_rate}%` : undefined,
        trend: stats?.qualification_rate > 20 ? "up" : stats?.qualification_rate > 10 ? "neutral" : "down",
        icon: Users,
        color: "primary",
        subtitle: `${Math.round(((stats?.qualified || 0) / (stats?.total || 1)) * 100)}% qualification rate`
      }
    ];

    return prospectStats.map((stat, index) => {
      const IconComponent = stat.icon;
      const trendColor = stat.trend === "up" ? "text-green-600" : stat.trend === "down" ? "text-red-600" : "text-muted-foreground";
      
      return (
        <Card key={index} className="glass hover-lift border border-border/50 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                {stat.title}
              </div>
              <div className={`rounded-lg p-2 bg-${stat.color}/10`}>
                <IconComponent className={`h-4 w-4 text-${stat.color}`} />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <div className="text-2xl font-bold">{stat.value}</div>
                {stat.change && (
                  <Badge variant="outline" className={`${trendColor} border-current`}>
                    {stat.change}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
            </div>
          </CardContent>
        </Card>
      );
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="hover-scale" />
            <div className="animate-fade-in">
              <h1 className="text-xl font-semibold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">Prospects</h1>
              <p className="text-sm text-muted-foreground">Manage your SEO leads and opportunities</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="hover-scale">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button size="sm" className="hover-scale bg-gradient-to-r from-primary to-purple-600 hover:from-primary/80 hover:to-purple-600/80">
              <Plus className="h-4 w-4 mr-2" />
              Add Prospect
            </Button>
            <Button variant="ghost" size="sm" className="hover-scale">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="hover-scale">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {getStatCards()}
          </div>
        </div>
      </div>

      {/* Prospects List */}
      <div className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <ProspectsList />
        </div>
      </div>
    </div>
  );
};

export default Prospects;