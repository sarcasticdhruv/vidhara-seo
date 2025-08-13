import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  MoreHorizontal,
  TrendingUp,
  Mail,
  Eye
} from "lucide-react";
import { useCampaignPerformanceData } from "@/hooks/useDashboard";
import { format } from "date-fns";

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle className="h-4 w-4 text-success" />;
    case "active":
      return <Clock className="h-4 w-4 text-primary animate-pulse" />;
    case "pending":
      return <AlertCircle className="h-4 w-4 text-warning" />;
    default:
      return <Clock className="h-4 w-4 text-muted-foreground" />;
  }
};

const getStatusBadge = (status: string) => {
  const variants = {
    completed: "success",
    active: "default",
    pending: "secondary"
  } as const;
  
  const displayStatus = status === "active" ? "running" : status;
  
  return (
    <Badge variant={variants[status as keyof typeof variants] || "secondary"}>
      {displayStatus.charAt(0).toUpperCase() + displayStatus.slice(1)}
    </Badge>
  );
};

export function PastCampaigns() {
  const { data: campaignData, isLoading, error } = useCampaignPerformanceData(5, "created_at", "desc");

  if (isLoading) {
    return (
      <Card className="glass hover-lift border border-border/50">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="gradient-primary rounded-lg p-2">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Recent Campaigns
            </span>
          </CardTitle>
          <p className="text-muted-foreground">
            Track your SEO prospecting campaign performance
          </p>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="border border-border/50 rounded-xl p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-3">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
                <Skeleton className="h-6 w-16" />
              </div>
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-border/50">
                <div className="text-center">
                  <Skeleton className="h-4 w-8 mx-auto mb-1" />
                  <Skeleton className="h-3 w-12 mx-auto" />
                </div>
                <div className="text-center">
                  <Skeleton className="h-4 w-8 mx-auto mb-1" />
                  <Skeleton className="h-3 w-12 mx-auto" />
                </div>
                <div className="text-center">
                  <Skeleton className="h-4 w-8 mx-auto mb-1" />
                  <Skeleton className="h-3 w-12 mx-auto" />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="glass hover-lift border border-border/50">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="gradient-primary rounded-lg p-2">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Recent Campaigns
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <AlertCircle className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Failed to load campaigns</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const campaigns = campaignData || [];

  if (campaigns.length === 0) {
    return (
      <Card className="glass hover-lift border border-border/50">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="gradient-primary rounded-lg p-2">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Recent Campaigns
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <TrendingUp className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-2">No campaigns yet</p>
            <p className="text-xs text-muted-foreground">Create your first SEO prospecting campaign to get started</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass hover-lift border border-border/50">
      <CardHeader className="pb-6">
        <CardTitle className="flex items-center gap-3 text-xl">
          <div className="gradient-primary rounded-lg p-2">
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
          <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Recent Campaigns
          </span>
        </CardTitle>
        <p className="text-muted-foreground">
          Track your SEO prospecting campaign performance
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {campaigns.map((campaign, index) => (
          <div
            key={campaign.id}
            className="border border-border/50 rounded-xl p-5 space-y-4 hover:bg-accent/30 hover:border-primary/30 transition-all duration-300 hover-lift group"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  {getStatusIcon(campaign.status)}
                  <p className="font-medium line-clamp-2 group-hover:text-primary transition-colors">
                    {campaign.name}
                  </p>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>Campaign #{campaign.id}</span>
                  <span>•</span>
                  <span>{format(new Date(campaign.created_at), "MMM dd, yyyy")}</span>
                </div>
                
                {campaign.status === "active" && campaign.total_prospects > 0 && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Progress</span>
                      <span>{Math.round((campaign.contacted_prospects / campaign.total_prospects) * 100)}%</span>
                    </div>
                    <Progress 
                      value={Math.round((campaign.contacted_prospects / campaign.total_prospects) * 100)} 
                      className="h-2" 
                    />
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-3">
                {getStatusBadge(campaign.status)}
                <Button variant="ghost" size="sm" className="hover-scale">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-border/50">
              <div className="text-center group/stat hover:scale-105 transition-transform">
                <div className="flex items-center justify-center gap-2 text-base font-semibold mb-1">
                  <Eye className="h-4 w-4 text-primary" />
                  {campaign.total_prospects}
                </div>
                <p className="text-xs text-muted-foreground">Prospects</p>
              </div>
              
              <div className="text-center group/stat hover:scale-105 transition-transform">
                <div className="flex items-center justify-center gap-2 text-base font-semibold mb-1">
                  <Mail className="h-4 w-4 text-warning" />
                  {campaign.contacted_prospects}
                </div>
                <p className="text-xs text-muted-foreground">Contacted</p>
              </div>
              
              <div className="text-center group/stat hover:scale-105 transition-transform">
                <div className="flex items-center justify-center gap-2 text-base font-semibold text-success mb-1">
                  <CheckCircle className="h-4 w-4" />
                  {campaign.qualified_prospects}
                </div>
                <p className="text-xs text-muted-foreground">Qualified</p>
              </div>
            </div>
            
            {/* Performance Metrics */}
            <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
              <span>Response Rate: {campaign.response_rate}%</span>
              <span>Conversion Rate: {campaign.conversion_rate}%</span>
            </div>
          </div>
        ))}
        
        <Button variant="outline" className="w-full mt-6 hover-scale border-primary/20 hover:border-primary/50 hover:bg-primary/5">
          View All Campaigns
        </Button>
      </CardContent>
    </Card>
  );
}