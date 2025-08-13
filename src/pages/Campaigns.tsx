import { useState } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Search, 
  MapPin, 
  Building2, 
  Users, 
  Mail, 
  Play, 
  Pause, 
  Settings,
  Target,
  Star,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Filter,
  Activity,
  ArrowLeft
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { CampaignDetail } from "@/components/CampaignDetail";

// Dummy campaign data
const dummyCampaigns = [
  {
    id: "1",
    title: "Dentists in Pune",
    description: "Local SEO campaign targeting dental practices in Pune for competitive analysis and lead generation",
    status: "active" as const,
    location: "Pune, Maharashtra",
    industry: "Healthcare - Dental",
    target_business_type: "Dental Clinics",
    total_prospects: 45,
    scraping_progress: 78,
    emails_found: 34,
    websites_audited: 28,
    reviews_analyzed: 156,
    created_at: "2024-12-20T10:00:00Z",
    last_updated: "2024-12-22T15:30:00Z",
    findings: {
      avg_rating: 4.2,
      common_issues: ["Slow website loading", "Missing local SEO", "Poor mobile optimization"],
      opportunities: ["Google My Business optimization", "Local directory listings", "Review management"]
    },
    metrics: {
      sent: 24,
      delivered: 23,
      opened: 12,
      clicked: 4,
      replied: 2
    }
  },
  {
    id: "2", 
    title: "Coaching Centers in New Market, Bhopal",
    description: "Educational services campaign focusing on coaching institutes and training centers in Bhopal's New Market area",
    status: "running" as const,
    location: "New Market, Bhopal, MP",
    industry: "Education - Coaching",
    target_business_type: "Coaching Centers",
    total_prospects: 32,
    scraping_progress: 45,
    emails_found: 18,
    websites_audited: 15,
    reviews_analyzed: 89,
    created_at: "2024-12-18T08:15:00Z", 
    last_updated: "2024-12-22T11:20:00Z",
    findings: {
      avg_rating: 3.8,
      common_issues: ["Outdated content", "Poor social media presence", "Limited online visibility"],
      opportunities: ["Content marketing", "Social media optimization", "Online course offerings"]
    },
    metrics: {
      sent: 12,
      delivered: 12,
      opened: 6,
      clicked: 2,
      replied: 1
    }
  },
  {
    id: "3",
    title: "Restaurants in Connaught Place, Delhi", 
    description: "F&B sector analysis targeting restaurants and cafes in Delhi's prime commercial area",
    status: "completed" as const,
    location: "Connaught Place, Delhi",
    industry: "Food & Beverage",
    target_business_type: "Restaurants & Cafes",
    total_prospects: 67,
    scraping_progress: 100,
    emails_found: 54,
    websites_audited: 67,
    reviews_analyzed: 234,
    created_at: "2024-12-10T14:30:00Z",
    last_updated: "2024-12-20T16:45:00Z", 
    findings: {
      avg_rating: 4.1,
      common_issues: ["Inconsistent online presence", "Poor delivery integration", "Limited digital marketing"],
      opportunities: ["Online ordering systems", "Delivery platform optimization", "Customer loyalty programs"]
    },
    metrics: {
      sent: 54,
      delivered: 52,
      opened: 31,
      clicked: 18,
      replied: 9
    }
  },
  {
    id: "4",
    title: "Fitness Centers in Bangalore",
    description: "Health & fitness campaign targeting gyms and fitness studios across Bangalore for market analysis",
    status: "paused" as const,
    location: "Bangalore, Karnataka", 
    industry: "Health & Fitness",
    target_business_type: "Gyms & Fitness Studios",
    total_prospects: 28,
    scraping_progress: 60,
    emails_found: 19,
    websites_audited: 17,
    reviews_analyzed: 112,
    created_at: "2024-12-15T09:00:00Z",
    last_updated: "2024-12-21T10:15:00Z",
    findings: {
      avg_rating: 4.3,
      common_issues: ["Limited class scheduling online", "Poor membership management", "Weak social proof"],
      opportunities: ["Online booking systems", "Virtual class offerings", "Member testimonials"]
    },
    metrics: {
      sent: 8,
      delivered: 8,
      opened: 3,
      clicked: 1,
      replied: 0
    }
  },
  {
    id: "5",
    title: "Beauty Salons in Mumbai Suburbs",
    description: "Beauty & wellness campaign targeting salons and spas in Mumbai's suburban areas",
    status: "draft" as const,
    location: "Mumbai Suburbs, Maharashtra",
    industry: "Beauty & Wellness", 
    target_business_type: "Beauty Salons",
    total_prospects: 38,
    scraping_progress: 25,
    emails_found: 12,
    websites_audited: 8,
    reviews_analyzed: 67,
    created_at: "2024-12-22T16:00:00Z",
    last_updated: "2024-12-22T16:00:00Z",
    findings: {
      avg_rating: 4.0,
      common_issues: ["Poor online booking systems", "Limited social media presence", "Inconsistent pricing display"],
      opportunities: ["Online appointment booking", "Social media marketing", "Customer review management"]
    },
    metrics: {
      sent: 0,
      delivered: 0,
      opened: 0,
      clicked: 0,
      replied: 0
    }
  }
];

const getStatusIcon = (status: string) => {
  const iconClasses = "h-5 w-5";
  switch (status) {
    case "active":
    case "running":
      return <Activity className={`${iconClasses} text-green-500`} />;
    case "completed":
      return <CheckCircle2 className={`${iconClasses} text-blue-500`} />;
    case "paused":
      return <Clock className={`${iconClasses} text-yellow-500`} />;
    default:
      return <AlertTriangle className={`${iconClasses} text-gray-500`} />;
  }
};

const getStatusBadge = (status: string) => {
  const colors = {
    active: "bg-green-500/10 text-green-700 border-green-200 dark:text-green-400",
    completed: "bg-blue-500/10 text-blue-700 border-blue-200 dark:text-blue-400",
    running: "bg-blue-500/10 text-blue-700 border-blue-200 dark:text-blue-400",
    paused: "bg-yellow-500/10 text-yellow-700 border-yellow-200 dark:text-yellow-400", 
    draft: "bg-gray-500/10 text-gray-700 border-gray-200 dark:text-gray-400"
  };
  
  return (
    <Badge className={colors[status]} variant="outline">
      {status === "running" ? "Running" : status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
};

const Campaigns = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list');

  const filteredCampaigns = dummyCampaigns.filter(campaign =>
    campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCampaignClick = (campaignId: string) => {
    setSelectedCampaign(campaignId);
    setViewMode('detail');
  };

  const handleBackToList = () => {
    setViewMode('list');
    setSelectedCampaign(null);
  };

  const handleStartCampaign = (campaignId: string) => {
    toast.success(`Campaign ${campaignId} started successfully`);
  };

  const handlePauseCampaign = (campaignId: string) => {
    toast.success(`Campaign ${campaignId} paused successfully`);
  };

  const selectedCampaignData = selectedCampaign ? dummyCampaigns.find(c => c.id === selectedCampaign) : null;

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-background via-background/95 to-muted/10">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 border-border/40 flex-shrink-0">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="hover-scale hover:bg-muted/50 rounded-xl border border-border/40 transition-all duration-200" />
            <div className="animate-fade-in">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text">
                Campaigns
              </h1>
              <p className="text-sm text-muted-foreground font-medium">
                Automated local business analysis & outreach
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button 
              size="sm" 
              className="hover-scale bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 border border-primary/20 shadow-lg shadow-primary/20"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Campaign
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="px-6 py-8">
          <div className="max-w-7xl mx-auto">
            {viewMode === 'list' ? (
              <>
                {/* Search & Filter Section */}
                <Card className="mb-8 border border-border/40 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex gap-4 items-center">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search by business type, location, or industry..."
                          className="pl-10 border-border/40 bg-background/50 backdrop-blur-sm"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="border-border/40 bg-background/50 backdrop-blur-sm hover:bg-muted/50"
                      >
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  <Card className="border border-border/40 bg-gradient-to-br from-blue-500/5 to-blue-500/2 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-500/10 rounded-xl border border-blue-500/20">
                          <Target className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">Total Campaigns</p>
                          <p className="text-2xl font-bold">{dummyCampaigns.length}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-border/40 bg-gradient-to-br from-green-500/5 to-green-500/2 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-500/10 rounded-xl border border-green-500/20">
                          <Activity className="h-4 w-4 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-green-700 dark:text-green-400">Active</p>
                          <p className="text-2xl font-bold">
                            {dummyCampaigns.filter(c => c.status === 'active' || c.status === 'running').length}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-border/40 bg-gradient-to-br from-purple-500/5 to-purple-500/2 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-500/10 rounded-xl border border-purple-500/20">
                          <Building2 className="h-4 w-4 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-purple-700 dark:text-purple-400">Prospects</p>
                          <p className="text-2xl font-bold">{dummyCampaigns.reduce((acc, c) => acc + c.total_prospects, 0)}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-border/40 bg-gradient-to-br from-orange-500/5 to-orange-500/2 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-500/10 rounded-xl border border-orange-500/20">
                          <Mail className="h-4 w-4 text-orange-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-orange-700 dark:text-orange-400">Emails Sent</p>
                          <p className="text-2xl font-bold">{dummyCampaigns.reduce((acc, c) => acc + c.metrics.sent, 0)}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Campaigns List */}
                <Card className="border border-border/40 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Target className="h-5 w-5 text-primary" />
                      Campaign Analytics ({filteredCampaigns.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {filteredCampaigns.length === 0 ? (
                      <div className="text-center py-12 text-muted-foreground">
                        <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg mb-2">No campaigns found</p>
                        <p className="text-sm">Create your first campaign to start analyzing local businesses</p>
                      </div>
                    ) : (
                      filteredCampaigns.map((campaign) => (
                        <div
                          key={campaign.id}
                          onClick={() => handleCampaignClick(campaign.id)}
                          className="border-2 rounded-2xl p-6 transition-all duration-300 cursor-pointer group hover:shadow-xl border-border/40 hover:border-primary/30 bg-gradient-to-r from-white/10 to-white/5 hover:bg-gradient-to-r hover:from-white/15 hover:to-white/10"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                {getStatusIcon(campaign.status)}
                                <h3 className="font-bold text-xl bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text group-hover:from-primary group-hover:to-purple-600 transition-colors">
                                  {campaign.title}
                                </h3>
                                {getStatusBadge(campaign.status)}
                              </div>
                              
                              <p className="text-muted-foreground text-sm mb-4 max-w-2xl leading-relaxed">
                                {campaign.description}
                              </p>
                              
                              <div className="flex items-center gap-6 text-sm">
                                <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 rounded-lg border border-blue-500/20">
                                  <MapPin className="h-4 w-4 text-blue-600" />
                                  <span className="font-medium">{campaign.location}</span>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1 bg-purple-500/10 rounded-lg border border-purple-500/20">
                                  <Building2 className="h-4 w-4 text-purple-600" />
                                  <span className="font-medium">{campaign.target_business_type}</span>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded-lg border border-green-500/20">
                                  <Users className="h-4 w-4 text-green-600" />
                                  <span className="font-medium">{campaign.total_prospects} prospects</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Progress Indicators */}
                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div className="text-center p-4 bg-blue-500/5 rounded-xl border border-blue-500/20">
                              <div className="text-sm font-semibold text-blue-700 mb-2">Data Scraping</div>
                              <div className="text-2xl font-bold text-blue-600">{campaign.scraping_progress}%</div>
                              <Progress value={campaign.scraping_progress} className="mt-3 h-2" />
                            </div>
                            
                            <div className="text-center p-4 bg-green-500/5 rounded-xl border border-green-500/20">
                              <div className="text-sm font-semibold text-green-700 mb-2">Email Discovery</div>
                              <div className="text-2xl font-bold text-green-600">{campaign.emails_found}</div>
                              <div className="text-xs text-muted-foreground mt-1 font-medium">contacts found</div>
                            </div>
                            
                            <div className="text-center p-4 bg-purple-500/5 rounded-xl border border-purple-500/20">
                              <div className="text-sm font-semibold text-purple-700 mb-2">SEO Audits</div>
                              <div className="text-2xl font-bold text-purple-600">{campaign.websites_audited}</div>
                              <div className="text-xs text-muted-foreground mt-1 font-medium">sites analyzed</div>
                            </div>
                            
                            <div className="text-center p-4 bg-orange-500/5 rounded-xl border border-orange-500/20">
                              <div className="text-sm font-semibold text-orange-700 mb-2">Reviews</div>
                              <div className="text-2xl font-bold text-orange-600">{campaign.reviews_analyzed}</div>
                              <div className="text-xs text-muted-foreground mt-1 font-medium">reviews parsed</div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center justify-between pt-4 border-t-2 border-border/30">
                            <div className="flex gap-2">
                              {campaign.status === 'draft' && (
                                <Button 
                                  size="sm" 
                                  onClick={(e) => { e.stopPropagation(); handleStartCampaign(campaign.id); }}
                                  className="border border-green-500/20 bg-green-500/10 hover:bg-green-500/20 text-green-700"
                                >
                                  <Play className="h-4 w-4 mr-2" />
                                  Start Campaign
                                </Button>
                              )}
                              
                              {(campaign.status === 'active' || campaign.status === 'running') && (
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  onClick={(e) => { e.stopPropagation(); handlePauseCampaign(campaign.id); }}
                                  className="border border-yellow-500/20 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-700"
                                >
                                  <Pause className="h-4 w-4 mr-2" />
                                  Pause Campaign
                                </Button>
                              )}
                              
                              {campaign.status === 'paused' && (
                                <Button 
                                  size="sm" 
                                  onClick={(e) => { e.stopPropagation(); handleStartCampaign(campaign.id); }}
                                  className="border border-green-500/20 bg-green-500/10 hover:bg-green-500/20 text-green-700"
                                >
                                  <Play className="h-4 w-4 mr-2" />
                                  Resume Campaign
                                </Button>
                              )}

                              <Button 
                                size="sm" 
                                variant="outline"
                                className="border border-border/40 bg-background/50 hover:bg-muted/50"
                              >
                                <Settings className="h-4 w-4 mr-2" />
                                Settings
                              </Button>
                            </div>
                            
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span>Updated {new Date(campaign.last_updated).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>
              </>
            ) : (
              /* Campaign Detail View */
              selectedCampaignData && (
                <div className="space-y-4">
                  {/* Back Button */}
                  <Button
                    onClick={handleBackToList}
                    variant="outline"
                    className="mb-6"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Campaigns
                  </Button>
                  <CampaignDetail 
                    campaign={selectedCampaignData}
                    onClose={handleBackToList}
                  />
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Campaigns;
