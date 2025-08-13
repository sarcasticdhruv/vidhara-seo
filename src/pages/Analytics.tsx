import { SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, User, BarChart3, TrendingUp, TrendingDown, Target, Mail, Calendar, Download } from "lucide-react";

const Analytics = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="hover-scale" />
            <div className="animate-fade-in">
              <h1 className="text-xl font-semibold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">Analytics</h1>
              <p className="text-sm text-muted-foreground">Track performance and ROI of your campaigns</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="hover-scale gap-2">
              <Download className="h-4 w-4" />
              Export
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

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-animated opacity-5"></div>
        <div className="relative px-6 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 animate-fade-in mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-purple-600 to-primary bg-clip-text text-transparent">
                Campaign Analytics
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive insights into your SEO prospecting performance
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Content */}
      <div className="px-6 pb-12">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
            <Card className="glass hover-lift border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Target className="h-4 w-4" />
                  Total ROI
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-success mb-2">+247%</div>
                <div className="flex items-center gap-1 text-sm text-success">
                  <TrendingUp className="h-3 w-3" />
                  +18% vs last quarter
                </div>
              </CardContent>
            </Card>

            <Card className="glass hover-lift border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  Email Response Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">24.8%</div>
                <div className="flex items-center gap-1 text-sm text-success">
                  <TrendingUp className="h-3 w-3" />
                  +3.2% vs industry avg
                </div>
              </CardContent>
            </Card>

            <Card className="glass hover-lift border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <BarChart3 className="h-4 w-4" />
                  Conversion Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">12.5%</div>
                <div className="flex items-center gap-1 text-sm text-destructive">
                  <TrendingDown className="h-3 w-3" />
                  -1.2% vs last month
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Chart Placeholder */}
          <Card className="glass hover-lift border border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Campaign Performance Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gradient-to-br from-primary/10 to-purple-600/10 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Interactive analytics charts coming soon</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Campaign Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="glass hover-lift border border-border/50">
              <CardHeader>
                <CardTitle>Top Performing Campaigns</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "Dental Clinics - LA", prospects: 42, conversion: "18.5%" },
                  { name: "Restaurants - Miami", prospects: 38, conversion: "15.2%" },
                  { name: "Yoga Studios - NYC", prospects: 29, conversion: "13.8%" }
                ].map((campaign, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-border/50 rounded-lg">
                    <div>
                      <p className="font-medium">{campaign.name}</p>
                      <p className="text-sm text-muted-foreground">{campaign.prospects} prospects</p>
                    </div>
                    <Badge variant="success">{campaign.conversion}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="glass hover-lift border border-border/50">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { action: "Campaign completed", time: "2 hours ago", status: "success" },
                  { action: "New prospect identified", time: "4 hours ago", status: "info" },
                  { action: "Email response received", time: "6 hours ago", status: "success" },
                  { action: "Campaign started", time: "1 day ago", status: "info" }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 border border-border/50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full ${activity.status === 'success' ? 'bg-success' : 'bg-primary'}`}></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;