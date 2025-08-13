import { SidebarTrigger } from "@/components/ui/sidebar";
import { CampaignInput } from "@/components/CampaignInput";
import { PastCampaigns } from "@/components/PastCampaigns";
import { DashboardStats } from "@/components/DashboardStats";
import { Bell, User, TrendingUp, Target, Users, Activity, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDashboardOverview, useRealtimeStats } from "@/hooks/useDashboard";

const Index = () => {
  const { data: dashboardData, isLoading: dashboardLoading } = useDashboardOverview();
  const { data: realtimeData, isLoading: realtimeLoading } = useRealtimeStats();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="hover:bg-accent transition-colors" />
            <div>
              <h1 className="text-xl font-semibold">Dashboard</h1>
              <p className="text-sm text-muted-foreground">Overview of your SEO campaigns</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Live Status */}
            {!realtimeLoading && realtimeData && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-green-700 dark:text-green-300">Live</span>
              </div>
            )}
            
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Campaign
            </Button>
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Quick Stats */}
      {!realtimeLoading && realtimeData && (
        <div className="px-6 py-6 border-b bg-muted/30">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30 border-blue-200 dark:border-blue-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500 rounded-lg">
                      <Users className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-blue-900 dark:text-blue-100">New Prospects</p>
                      <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{realtimeData.new_prospects_today}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-300">Today</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100/50 dark:from-green-950/50 dark:to-green-900/30 border-green-200 dark:border-green-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-500 rounded-lg">
                      <Target className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-green-900 dark:text-green-100">New Campaigns</p>
                      <p className="text-2xl font-bold text-green-700 dark:text-green-300">{realtimeData.new_campaigns_today}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-300">Today</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30 border-purple-200 dark:border-purple-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-500 rounded-lg">
                      <Activity className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-purple-900 dark:text-purple-100">Active Campaigns</p>
                      <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">{realtimeData.active_campaigns}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700 border-purple-300">Active</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="p-6 space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 py-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Launch Your SEO Campaign
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find and convert businesses with poor search visibility into high-value clients
          </p>
        </div>
        
        {/* Campaign Input */}
        <div className="max-w-2xl mx-auto">
          <CampaignInput />
        </div>

        {/* Stats Section */}
        <DashboardStats />

        {/* Past Campaigns */}
        <PastCampaigns />
      </div>
    </div>
  );
};

export default Index;
