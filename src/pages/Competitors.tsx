import { SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Bell, User, Users, Search, Globe, TrendingUp, Eye, Target, Filter } from "lucide-react";

const mockCompetitors = [
  {
    name: "Elite SEO Solutions",
    website: "www.eliteseo.com",
    ranking: 1,
    traffic: "45K/month",
    keywords: 2847,
    backlinks: "12.5K",
    domainAuthority: 68,
    contentPages: 156,
    strengths: ["Strong backlink profile", "High domain authority", "Technical SEO"],
    weaknesses: ["Limited local presence", "Slow page speed"]
  },
  {
    name: "Digital Marketing Pro",
    website: "www.digitalmarketingpro.com", 
    ranking: 2,
    traffic: "38K/month",
    keywords: 2134,
    backlinks: "8.9K",
    domainAuthority: 62,
    contentPages: 203,
    strengths: ["Content marketing", "Social media presence", "Local SEO"],
    weaknesses: ["Lower domain authority", "Limited technical content"]
  },
  {
    name: "SEO Masters Inc",
    website: "www.seomasters.com",
    ranking: 3,
    traffic: "32K/month", 
    keywords: 1876,
    backlinks: "7.2K",
    domainAuthority: 58,
    contentPages: 134,
    strengths: ["Local market focus", "Case studies", "Client testimonials"],
    weaknesses: ["Limited blog content", "Fewer backlinks"]
  }
];

const Competitors = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="hover-scale" />
            <div className="animate-fade-in">
              <h1 className="text-xl font-semibold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">Competitor Analysis</h1>
              <p className="text-sm text-muted-foreground">Analyze and track your competition in the SEO market</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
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
                Competitive Intelligence
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Monitor competitor strategies and identify opportunities to outrank them
              </p>
            </div>

            {/* Search and Add Competitor */}
            <Card className="glass mb-8">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Add competitor domain to analyze..."
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button className="gradient-primary hover-scale gap-2">
                      <Target className="h-4 w-4" />
                      Analyze
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Filter className="h-4 w-4" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Competitor Cards */}
      <div className="px-6 pb-12">
        <div className="max-w-7xl mx-auto space-y-6">
          {mockCompetitors.map((competitor, index) => (
            <Card key={index} className="glass hover-lift border border-border/50 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <CardTitle className="flex items-center gap-3">
                      <div className="gradient-primary rounded-lg p-2">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      {competitor.name}
                    </CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Globe className="h-3 w-3" />
                      {competitor.website}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">#{competitor.ranking}</div>
                    <p className="text-xs text-muted-foreground">Market Position</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  <div className="text-center p-3 border border-border/50 rounded-lg">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Eye className="h-3 w-3 text-primary" />
                      <span className="font-semibold text-sm">{competitor.traffic}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Traffic</p>
                  </div>
                  
                  <div className="text-center p-3 border border-border/50 rounded-lg">
                    <div className="font-semibold text-sm mb-1">{competitor.keywords}</div>
                    <p className="text-xs text-muted-foreground">Keywords</p>
                  </div>
                  
                  <div className="text-center p-3 border border-border/50 rounded-lg">
                    <div className="font-semibold text-sm mb-1">{competitor.backlinks}</div>
                    <p className="text-xs text-muted-foreground">Backlinks</p>
                  </div>
                  
                  <div className="text-center p-3 border border-border/50 rounded-lg">
                    <div className="font-semibold text-sm mb-1">{competitor.domainAuthority}</div>
                    <p className="text-xs text-muted-foreground">Domain Authority</p>
                  </div>
                  
                  <div className="text-center p-3 border border-border/50 rounded-lg">
                    <div className="font-semibold text-sm mb-1">{competitor.contentPages}</div>
                    <p className="text-xs text-muted-foreground">Content Pages</p>
                  </div>
                  
                  <div className="text-center p-3 border border-border/50 rounded-lg">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <TrendingUp className="h-3 w-3 text-success" />
                      <span className="font-semibold text-sm text-success">+12%</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Growth</p>
                  </div>
                </div>

                {/* Strengths & Weaknesses */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-medium text-success flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Strengths
                    </h4>
                    <div className="space-y-2">
                      {competitor.strengths.map((strength, idx) => (
                        <Badge key={idx} variant="success" className="mr-2 mb-1">
                          {strength}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium text-warning flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      Opportunities
                    </h4>
                    <div className="space-y-2">
                      {competitor.weaknesses.map((weakness, idx) => (
                        <Badge key={idx} variant="outline" className="mr-2 mb-1">
                          {weakness}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center pt-4 border-t border-border/50">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="hover-scale">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="hover-scale">
                      Track Keywords
                    </Button>
                  </div>
                  <Button size="sm" className="gradient-primary hover-scale">
                    Deep Analysis
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Competitors;