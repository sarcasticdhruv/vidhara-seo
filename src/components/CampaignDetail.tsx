import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Building2, 
  Users, 
  Mail, 
  TrendingUp,
  Calendar,
  Target,
  Star,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Globe,
  BarChart3,
  Activity,
  Search,
  PhoneCall,
  Award,
  Zap,
  FileText,
  Link,
  Eye,
  MousePointer,
  Reply,
  Send,
  ExternalLink,
  Phone,
  MessageSquare,
  DollarSign,
  TrendingDown
} from "lucide-react";

interface CampaignDetailProps {
  campaign: any;
  onClose?: () => void;
}

// Mock prospect data - in real app this would come from the campaign
const mockProspects = [
  {
    id: 1,
    businessName: "Smile Care Dental Clinic",
    contactPerson: "Dr. Sarah Johnson",
    email: "sarah@smilecare.com",
    phone: "(555) 123-4567",
    website: "www.smilecare.com",
    address: "123 Health Street, Pune",
    googleRating: 4.2,
    seoScore: 68,
    estimatedRevenue: "$280K",
    emailStatus: "opened",
    lastContact: "2024-12-20",
    issues: ["Slow loading website", "Missing local SEO", "Poor mobile optimization"],
    opportunities: ["Google My Business optimization", "Local directory listings", "Review management"],
    emailHistory: [
      { date: "2024-12-20", action: "sent", subject: "Free SEO Audit for Your Dental Practice" },
      { date: "2024-12-20", action: "opened", subject: "Free SEO Audit for Your Dental Practice" },
      { date: "2024-12-21", action: "clicked", subject: "Free SEO Audit for Your Dental Practice" }
    ]
  },
  {
    id: 2,
    businessName: "Perfect Smile Dentistry",
    contactPerson: "Dr. Michael Chen",
    email: "info@perfectsmile.com",
    phone: "(555) 987-6543",
    website: "www.perfectsmile.com",
    address: "456 Dental Plaza, Pune",
    googleRating: 3.8,
    seoScore: 45,
    estimatedRevenue: "$150K",
    emailStatus: "replied",
    lastContact: "2024-12-19",
    issues: ["No Google My Business", "Outdated website", "Limited online presence"],
    opportunities: ["Complete digital makeover", "Social media setup", "Online appointment booking"],
    emailHistory: [
      { date: "2024-12-19", action: "sent", subject: "Increase Your Patient Base with SEO" },
      { date: "2024-12-19", action: "opened", subject: "Increase Your Patient Base with SEO" },
      { date: "2024-12-20", action: "replied", subject: "RE: Increase Your Patient Base with SEO" }
    ]
  },
  {
    id: 3,
    businessName: "Family Dental Care",
    contactPerson: "Dr. Priya Sharma",
    email: "contact@familydental.com",
    phone: "(555) 456-7890",
    website: "www.familydental.com",
    address: "789 Family Avenue, Pune",
    googleRating: 4.5,
    seoScore: 72,
    estimatedRevenue: "$320K",
    emailStatus: "sent",
    lastContact: "2024-12-22",
    issues: ["Limited social proof", "Weak content marketing", "Poor conversion rates"],
    opportunities: ["Patient testimonials", "Blog content", "Conversion optimization"],
    emailHistory: [
      { date: "2024-12-22", action: "sent", subject: "Transform Your Dental Practice with Advanced SEO" }
    ]
  }
];

// Mock email campaigns data
const mockEmailCampaigns = [
  {
    id: 1,
    name: "Initial Outreach - Free SEO Audit",
    subject: "Free SEO Audit for Your Dental Practice",
    sent: 15,
    delivered: 15,
    opened: 8,
    clicked: 3,
    replied: 1,
    bounced: 0,
    unsubscribed: 0,
    sentDate: "2024-12-20"
  },
  {
    id: 2,
    name: "Follow-up - Patient Acquisition",
    subject: "Increase Your Patient Base with SEO",
    sent: 12,
    delivered: 12,
    opened: 6,
    clicked: 2,
    replied: 1,
    bounced: 0,
    unsubscribed: 0,
    sentDate: "2024-12-19"
  },
  {
    id: 3,
    name: "Advanced Services Pitch",
    subject: "Transform Your Dental Practice with Advanced SEO",
    sent: 8,
    delivered: 8,
    opened: 2,
    clicked: 0,
    replied: 0,
    bounced: 0,
    unsubscribed: 0,
    sentDate: "2024-12-22"
  }
];

export function CampaignDetail({ campaign }: CampaignDetailProps) {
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
    const colors: Record<string, string> = {
      active: "bg-green-500/10 text-green-700 border-green-200 dark:text-green-400",
      completed: "bg-blue-500/10 text-blue-700 border-blue-200 dark:text-blue-400",
      running: "bg-blue-500/10 text-blue-700 border-blue-200 dark:text-blue-400",
      paused: "bg-yellow-500/10 text-yellow-700 border-yellow-200 dark:text-yellow-400", 
      draft: "bg-gray-500/10 text-gray-700 border-gray-200 dark:text-gray-400"
    };
    
    return (
      <Badge className={colors[status] || colors.draft} variant="outline">
        {status === "running" ? "Running" : status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getEmailStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      sent: "bg-blue-500/10 text-blue-700 border-blue-200",
      opened: "bg-green-500/10 text-green-700 border-green-200",
      clicked: "bg-purple-500/10 text-purple-700 border-purple-200",
      replied: "bg-orange-500/10 text-orange-700 border-orange-200",
      bounced: "bg-red-500/10 text-red-700 border-red-200"
    };
    
    return (
      <Badge className={colors[status] || colors.sent} variant="outline">
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const emailOpenRate = campaign.metrics?.sent > 0 ? (campaign.metrics.opened / campaign.metrics.sent * 100).toFixed(1) : 0;
  const emailClickRate = campaign.metrics?.sent > 0 ? (campaign.metrics.clicked / campaign.metrics.sent * 100).toFixed(1) : 0;
  const emailReplyRate = campaign.metrics?.sent > 0 ? (campaign.metrics.replied / campaign.metrics.sent * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      {/* Campaign Header */}
      <Card className="border border-border/40 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm shadow-lg">
        <CardContent className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                {getStatusIcon(campaign.status)}
                <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                  {campaign.title}
                </h1>
                {getStatusBadge(campaign.status)}
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">{campaign.description}</p>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-semibold">{campaign.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-purple-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Industry</p>
                    <p className="font-semibold">{campaign.industry}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Target Type</p>
                    <p className="font-semibold">{campaign.target_business_type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Created</p>
                    <p className="font-semibold">{new Date(campaign.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Campaign Progress */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">Overall Campaign Progress</span>
                <span className="text-muted-foreground">{campaign.scraping_progress}%</span>
              </div>
              <Progress value={campaign.scraping_progress} className="h-3" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics Dashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border border-border/40 bg-gradient-to-br from-blue-500/5 to-blue-500/2">
          <CardContent className="p-6 text-center">
            <Users className="h-10 w-10 text-blue-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-blue-600 mb-2">{campaign.total_prospects}</div>
            <div className="text-sm text-muted-foreground">Total Prospects</div>
            <div className="text-xs text-blue-600 mt-2">+12 this week</div>
          </CardContent>
        </Card>
        
        <Card className="border border-border/40 bg-gradient-to-br from-green-500/5 to-green-500/2">
          <CardContent className="p-6 text-center">
            <Mail className="h-10 w-10 text-green-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-green-600 mb-2">{campaign.emails_found}</div>
            <div className="text-sm text-muted-foreground">Emails Found</div>
            <div className="text-xs text-green-600 mt-2">{((campaign.emails_found/campaign.total_prospects)*100).toFixed(1)}% success rate</div>
          </CardContent>
        </Card>
        
        <Card className="border border-border/40 bg-gradient-to-br from-purple-500/5 to-purple-500/2">
          <CardContent className="p-6 text-center">
            <Globe className="h-10 w-10 text-purple-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-purple-600 mb-2">{campaign.websites_audited}</div>
            <div className="text-sm text-muted-foreground">Websites Audited</div>
            <div className="text-xs text-purple-600 mt-2">Avg score: 58/100</div>
          </CardContent>
        </Card>
        
        <Card className="border border-border/40 bg-gradient-to-br from-orange-500/5 to-orange-500/2">
          <CardContent className="p-6 text-center">
            <Star className="h-10 w-10 text-orange-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-orange-600 mb-2">{campaign.reviews_analyzed}</div>
            <div className="text-sm text-muted-foreground">Reviews Analyzed</div>
            <div className="text-xs text-orange-600 mt-2">Avg: {campaign.findings?.avg_rating}/5.0</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="prospects">Prospects</TabsTrigger>
          <TabsTrigger value="email-tracking">Email Tracking</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Email Performance Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border border-border/40 bg-gradient-to-r from-white/5 to-white/2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  Email Campaign Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-500/5 rounded-lg">
                    <Send className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-600">{campaign.metrics?.sent || 0}</div>
                    <div className="text-sm text-muted-foreground">Emails Sent</div>
                  </div>
                  <div className="text-center p-4 bg-green-500/5 rounded-lg">
                    <Eye className="h-6 w-6 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-600">{emailOpenRate}%</div>
                    <div className="text-sm text-muted-foreground">Open Rate</div>
                  </div>
                  <div className="text-center p-4 bg-purple-500/5 rounded-lg">
                    <MousePointer className="h-6 w-6 text-purple-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-purple-600">{emailClickRate}%</div>
                    <div className="text-sm text-muted-foreground">Click Rate</div>
                  </div>
                  <div className="text-center p-4 bg-orange-500/5 rounded-lg">
                    <Reply className="h-6 w-6 text-orange-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-orange-600">{emailReplyRate}%</div>
                    <div className="text-sm text-muted-foreground">Reply Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/40 bg-gradient-to-r from-white/5 to-white/2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Key Business Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      <span className="font-medium">Average Google Rating</span>
                    </div>
                    <div className="text-3xl font-bold">{campaign.findings?.avg_rating || 'N/A'}/5.0</div>
                    <Progress value={(campaign.findings?.avg_rating / 5) * 100} className="mt-2" />
                  </div>
                  <div>
                    <div className="text-sm font-medium mb-3">Most Common Issues</div>
                    <div className="space-y-2">
                      {campaign.findings?.common_issues?.slice(0, 3).map((issue: string, index: number) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          <span>{issue}</span>
                        </div>
                      )) || <div className="text-sm text-muted-foreground">No issues identified</div>}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="prospects" className="space-y-6">
          <Card className="border border-border/40 bg-gradient-to-r from-white/5 to-white/2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Prospect Database ({mockProspects.length} prospects)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockProspects.map((prospect) => (
                  <Card key={prospect.id} className="border border-border/40">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Building2 className="h-5 w-5 text-blue-500" />
                            <h3 className="text-lg font-bold">{prospect.businessName}</h3>
                            {getEmailStatusBadge(prospect.emailStatus)}
                          </div>
                          <p className="text-muted-foreground mb-3">{prospect.contactPerson}</p>
                          
                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                            <div className="flex items-center gap-2">
                              <Mail className="h-4 w-4 text-green-500" />
                              <span className="text-sm">{prospect.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="h-4 w-4 text-blue-500" />
                              <span className="text-sm">{prospect.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Globe className="h-4 w-4 text-purple-500" />
                              <a href={`https://${prospect.website}`} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                                {prospect.website}
                              </a>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-orange-500" />
                              <span className="text-sm">{prospect.address}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">{prospect.estimatedRevenue}</div>
                          <div className="text-sm text-muted-foreground">Est. Revenue</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center p-3 bg-yellow-500/5 rounded-lg">
                          <Star className="h-5 w-5 text-yellow-500 mx-auto mb-1" />
                          <div className="font-bold">{prospect.googleRating}</div>
                          <div className="text-xs text-muted-foreground">Google Rating</div>
                        </div>
                        <div className="text-center p-3 bg-blue-500/5 rounded-lg">
                          <BarChart3 className="h-5 w-5 text-blue-500 mx-auto mb-1" />
                          <div className="font-bold">{prospect.seoScore}</div>
                          <div className="text-xs text-muted-foreground">SEO Score</div>
                        </div>
                        <div className="text-center p-3 bg-green-500/5 rounded-lg">
                          <Calendar className="h-5 w-5 text-green-500 mx-auto mb-1" />
                          <div className="font-bold">{prospect.lastContact}</div>
                          <div className="text-xs text-muted-foreground">Last Contact</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                            Identified Issues
                          </h4>
                          <ul className="space-y-1">
                            {prospect.issues.map((issue, index) => (
                              <li key={index} className="text-sm text-muted-foreground">• {issue}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-green-500" />
                            Growth Opportunities
                          </h4>
                          <ul className="space-y-1">
                            {prospect.opportunities.map((opportunity, index) => (
                              <li key={index} className="text-sm text-muted-foreground">• {opportunity}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4 pt-4 border-t">
                        <Button size="sm" variant="outline">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Send Follow-up
                        </Button>
                        <Button size="sm" variant="outline">
                          <PhoneCall className="h-4 w-4 mr-2" />
                          Schedule Call
                        </Button>
                        <Button size="sm" variant="outline">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Website
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="email-tracking" className="space-y-6">
          <Card className="border border-border/40 bg-gradient-to-r from-white/5 to-white/2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Email Campaign Tracking
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockEmailCampaigns.map((emailCampaign) => (
                  <Card key={emailCampaign.id} className="border border-border/40">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold mb-2">{emailCampaign.name}</h3>
                          <p className="text-muted-foreground mb-2">Subject: {emailCampaign.subject}</p>
                          <p className="text-sm text-muted-foreground">Sent on {new Date(emailCampaign.sentDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 lg:grid-cols-7 gap-4">
                        <div className="text-center p-3 bg-blue-500/5 rounded-lg">
                          <Send className="h-5 w-5 text-blue-500 mx-auto mb-1" />
                          <div className="font-bold">{emailCampaign.sent}</div>
                          <div className="text-xs text-muted-foreground">Sent</div>
                        </div>
                        <div className="text-center p-3 bg-green-500/5 rounded-lg">
                          <CheckCircle2 className="h-5 w-5 text-green-500 mx-auto mb-1" />
                          <div className="font-bold">{emailCampaign.delivered}</div>
                          <div className="text-xs text-muted-foreground">Delivered</div>
                        </div>
                        <div className="text-center p-3 bg-purple-500/5 rounded-lg">
                          <Eye className="h-5 w-5 text-purple-500 mx-auto mb-1" />
                          <div className="font-bold">{emailCampaign.opened}</div>
                          <div className="text-xs text-muted-foreground">Opened</div>
                        </div>
                        <div className="text-center p-3 bg-orange-500/5 rounded-lg">
                          <MousePointer className="h-5 w-5 text-orange-500 mx-auto mb-1" />
                          <div className="font-bold">{emailCampaign.clicked}</div>
                          <div className="text-xs text-muted-foreground">Clicked</div>
                        </div>
                        <div className="text-center p-3 bg-yellow-500/5 rounded-lg">
                          <Reply className="h-5 w-5 text-yellow-500 mx-auto mb-1" />
                          <div className="font-bold">{emailCampaign.replied}</div>
                          <div className="text-xs text-muted-foreground">Replied</div>
                        </div>
                        <div className="text-center p-3 bg-red-500/5 rounded-lg">
                          <TrendingDown className="h-5 w-5 text-red-500 mx-auto mb-1" />
                          <div className="font-bold">{emailCampaign.bounced}</div>
                          <div className="text-xs text-muted-foreground">Bounced</div>
                        </div>
                        <div className="text-center p-3 bg-gray-500/5 rounded-lg">
                          <AlertTriangle className="h-5 w-5 text-gray-500 mx-auto mb-1" />
                          <div className="font-bold">{emailCampaign.unsubscribed}</div>
                          <div className="text-xs text-muted-foreground">Unsubscribed</div>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-purple-600">
                            {((emailCampaign.opened / emailCampaign.sent) * 100).toFixed(1)}%
                          </div>
                          <div className="text-sm text-muted-foreground">Open Rate</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-orange-600">
                            {((emailCampaign.clicked / emailCampaign.sent) * 100).toFixed(1)}%
                          </div>
                          <div className="text-sm text-muted-foreground">Click Rate</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-yellow-600">
                            {((emailCampaign.replied / emailCampaign.sent) * 100).toFixed(1)}%
                          </div>
                          <div className="text-sm text-muted-foreground">Reply Rate</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Individual Prospect Email History */}
          <Card className="border border-border/40 bg-gradient-to-r from-white/5 to-white/2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Individual Email Tracking
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockProspects.slice(0, 2).map((prospect) => (
                  <div key={prospect.id}>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-blue-500" />
                      {prospect.businessName} ({prospect.contactPerson})
                    </h3>
                    <div className="space-y-3">
                      {prospect.emailHistory.map((history, index) => (
                        <div key={index} className="flex items-center gap-4 p-3 bg-muted/20 rounded-lg">
                          <div className="flex items-center gap-2">
                            {history.action === 'sent' && <Send className="h-4 w-4 text-blue-500" />}
                            {history.action === 'opened' && <Eye className="h-4 w-4 text-green-500" />}
                            {history.action === 'clicked' && <MousePointer className="h-4 w-4 text-purple-500" />}
                            {history.action === 'replied' && <Reply className="h-4 w-4 text-orange-500" />}
                            <Badge variant="outline" className="capitalize">{history.action}</Badge>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{history.subject}</p>
                            <p className="text-sm text-muted-foreground">{new Date(history.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border border-border/40 bg-gradient-to-r from-white/5 to-white/2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Campaign ROI Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Estimated Revenue Potential</span>
                    <span className="text-2xl font-bold text-green-600">$750K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Campaign Investment</span>
                    <span className="text-2xl font-bold text-blue-600">$2.5K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Expected ROI</span>
                    <span className="text-2xl font-bold text-purple-600">30,000%</span>
                  </div>
                  <Progress value={85} className="mt-4" />
                  <p className="text-sm text-muted-foreground">Based on industry averages and prospect quality</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/40 bg-gradient-to-r from-white/5 to-white/2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Conversion Funnel
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>Prospects Identified</span>
                      <span className="font-bold">{campaign.total_prospects}</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>Emails Found</span>
                      <span className="font-bold">{campaign.emails_found}</span>
                    </div>
                    <Progress value={(campaign.emails_found/campaign.total_prospects)*100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>Emails Sent</span>
                      <span className="font-bold">{campaign.metrics.sent}</span>
                    </div>
                    <Progress value={(campaign.metrics.sent/campaign.emails_found)*100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>Responses</span>
                      <span className="font-bold">{campaign.metrics.replied}</span>
                    </div>
                    <Progress value={(campaign.metrics.replied/campaign.metrics.sent)*100} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <Card className="border border-border/40 bg-gradient-to-r from-white/5 to-white/2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Business Intelligence & Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Market Analysis</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-blue-500/5 rounded-lg">
                      <span>Average SEO Score</span>
                      <span className="font-bold">58/100</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-500/5 rounded-lg">
                      <span>Market Opportunity</span>
                      <span className="font-bold text-green-600">High</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-purple-500/5 rounded-lg">
                      <span>Competition Level</span>
                      <span className="font-bold">Medium</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-4">Common Issues Found</h3>
                  <div className="space-y-2">
                    {campaign.findings?.common_issues?.map((issue: string, index: number) => (
                      <div key={index} className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-500 mt-1" />
                        <span className="text-sm">{issue}</span>
                      </div>
                    )) || <div className="text-sm text-muted-foreground">No issues identified</div>}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-4">Growth Opportunities</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {campaign.findings?.opportunities?.map((opportunity: string, index: number) => (
                    <Card key={index} className="p-4 border border-border/40">
                      <div className="flex items-start gap-3">
                        <TrendingUp className="h-5 w-5 text-green-500 mt-1" />
                        <div>
                          <h4 className="font-semibold mb-1">{opportunity}</h4>
                          <p className="text-sm text-muted-foreground">High impact potential for local businesses</p>
                        </div>
                      </div>
                    </Card>
                  )) || <div className="text-sm text-muted-foreground">No specific opportunities identified</div>}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
