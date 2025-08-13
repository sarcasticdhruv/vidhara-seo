import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Star,
  TrendingDown,
  AlertTriangle,
  Search,
  Filter,
  MoreHorizontal,
  ExternalLink
} from "lucide-react";

const mockProspects = [
  {
    id: 1,
    businessName: "Downtown Dental Care",
    category: "Dental Clinic",
    address: "123 Main St, Los Angeles, CA",
    phone: "(555) 123-4567",
    email: "info@downtowndental.com",
    website: "www.downtowndental.com",
    googleRating: 3.8,
    currentRanking: 8,
    seoScore: 42,
    issues: ["No Google My Business", "Poor website speed", "Missing local keywords"],
    status: "new",
    lastContact: null,
    estimatedRevenue: "$280K"
  },
  {
    id: 2,
    businessName: "Sunrise Yoga Studio",
    category: "Fitness & Wellness",
    address: "456 Ocean Ave, Santa Monica, CA",
    phone: "(555) 987-6543",
    email: "hello@sunriseyoga.com",
    website: "www.sunriseyoga.com",
    googleRating: 4.2,
    currentRanking: 12,
    seoScore: 35,
    issues: ["Inconsistent NAP", "No schema markup", "Low mobile score"],
    status: "contacted",
    lastContact: "2024-01-15",
    estimatedRevenue: "$150K"
  },
  {
    id: 3,
    businessName: "Metro Accounting Services",
    category: "Professional Services",
    address: "789 Business Blvd, Chicago, IL",
    phone: "(555) 456-7890",
    email: "contact@metroaccounting.com",
    website: null,
    googleRating: 4.0,
    currentRanking: 15,
    seoScore: 28,
    issues: ["No website", "Unclaimed GMB", "No online reviews strategy"],
    status: "interested",
    lastContact: "2024-01-16",
    estimatedRevenue: "$320K"
  },
  {
    id: 4,
    businessName: "Bella Vista Restaurant",
    category: "Restaurant",
    address: "321 Food St, Miami, FL",
    phone: "(555) 234-5678",
    email: "info@bellavista.com",
    website: "www.bellavista.com",
    googleRating: 3.5,
    currentRanking: 9,
    seoScore: 38,
    issues: ["Poor local citations", "Outdated content", "No social media integration"],
    status: "new",
    lastContact: null,
    estimatedRevenue: "$400K"
  },
  {
    id: 5,
    businessName: "TechFix Computer Repair",
    category: "Technology Services",
    address: "654 Tech Ave, Austin, TX",
    phone: "(555) 345-6789",
    email: "support@techfix.com",
    website: "www.techfix.com",
    googleRating: 4.1,
    currentRanking: 7,
    seoScore: 45,
    issues: ["Limited service pages", "No customer testimonials", "Weak backlink profile"],
    status: "follow-up",
    lastContact: "2024-01-14",
    estimatedRevenue: "$180K"
  }
];

const getStatusBadge = (status: string) => {
  const variants = {
    new: { variant: "default" as const, label: "New Lead" },
    contacted: { variant: "secondary" as const, label: "Contacted" },
    interested: { variant: "success" as const, label: "Interested" },
    "follow-up": { variant: "outline" as const, label: "Follow Up" }
  };
  
  const config = variants[status as keyof typeof variants] || variants.new;
  return (
    <Badge variant={config.variant}>
      {config.label}
    </Badge>
  );
};

const getSeoScoreColor = (score: number) => {
  if (score >= 70) return "text-success";
  if (score >= 40) return "text-warning";
  return "text-destructive";
};

export function ProspectsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProspects = mockProspects.filter(prospect => {
    const matchesSearch = prospect.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prospect.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prospect.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || 
                           prospect.category.toLowerCase().includes(selectedCategory.toLowerCase());
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card className="glass">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search prospects by name, category, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prospects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 stagger-children">
        {filteredProspects.map((prospect, index) => (
          <Card 
            key={prospect.id} 
            className="glass hover-lift group border border-border/50 overflow-hidden"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {prospect.businessName}
                  </CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {prospect.category}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(prospect.status)}
                  <Button variant="ghost" size="sm" className="hover-scale">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Business Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate">{prospect.address}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-3 w-3 text-muted-foreground" />
                    <span className="truncate">{prospect.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-3 w-3 text-muted-foreground" />
                    <span className="truncate">{prospect.email}</span>
                  </div>
                </div>

                {prospect.website && (
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className="h-3 w-3 text-muted-foreground" />
                    <a 
                      href={`https://${prospect.website}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline flex items-center gap-1 truncate"
                    >
                      {prospect.website}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 py-3 border-t border-border/50">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Star className="h-3 w-3 text-warning fill-current" />
                    <span className="text-sm font-semibold">{prospect.googleRating}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Google Rating</p>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <TrendingDown className="h-3 w-3 text-destructive" />
                    <span className="text-sm font-semibold">#{prospect.currentRanking}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Current Ranking</p>
                </div>
                
                <div className="text-center">
                  <div className={`text-sm font-semibold mb-1 ${getSeoScoreColor(prospect.seoScore)}`}>
                    {prospect.seoScore}/100
                  </div>
                  <p className="text-xs text-muted-foreground">SEO Score</p>
                </div>
              </div>

              {/* Issues */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-warning" />
                  <span className="text-sm font-medium">Key Issues</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {prospect.issues.slice(0, 2).map((issue, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {issue}
                    </Badge>
                  ))}
                  {prospect.issues.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{prospect.issues.length - 2} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Revenue & Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-border/50">
                <div className="text-sm">
                  <span className="text-muted-foreground">Est. Revenue: </span>
                  <span className="font-semibold text-success">{prospect.estimatedRevenue}</span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="hover-scale">
                    View Details
                  </Button>
                  <Button size="sm" className="gradient-primary hover-scale">
                    Contact
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProspects.length === 0 && (
        <Card className="glass">
          <CardContent className="text-center py-12">
            <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No prospects found</h3>
            <p className="text-muted-foreground">Try adjusting your search criteria or create a new campaign.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}