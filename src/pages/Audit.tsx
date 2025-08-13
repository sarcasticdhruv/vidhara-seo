import { useState } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { auditService } from "@/lib/api";
import type { AuditResults } from "@/lib/audit";
import { 
  Bell, 
  User, 
  Zap, 
  Globe, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  TrendingDown,
  Clock,
  Smartphone,
  Shield
} from "lucide-react";

const Audit = () => {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [auditResults, setAuditResults] = useState<AuditResults | null>(null);
  const { toast } = useToast();

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsAnalyzing(true);
    setProgress(0);
    setAuditResults(null);

    try {
      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setProgress(prev => prev < 90 ? prev + 10 : prev);
      }, 500);

      // Make API call to audit service
      const response = await auditService.auditWebsite({ 
        url: url.trim(),
        include_competitors: false 
      });

      clearInterval(progressInterval);
      setProgress(100);

      if (response.success) {
        setAuditResults(response.data);
        toast({
          title: "Audit Complete",
          description: response.message || "Website audit has been completed successfully!",
        });
      } else {
        throw new Error("Audit failed");
      }

    } catch (error) {
      console.error("Audit error:", error);
      toast({
        title: "Audit Failed",
        description: "Failed to complete website audit. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return "text-success";
    if (score >= 40) return "text-warning";
    return "text-destructive";
  };

  const getIssueIcon = (type: string) => {
    switch (type) {
      case "critical": return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case "warning": return <Clock className="h-4 w-4 text-warning" />;
      default: return <CheckCircle className="h-4 w-4 text-primary" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="hover-scale" />
            <div className="animate-fade-in">
              <h1 className="text-xl font-semibold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">SEO Audit</h1>
              <p className="text-sm text-muted-foreground">Comprehensive website analysis and optimization recommendations</p>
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
        <div className="relative px-6 py-12">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4 animate-fade-in">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-purple-600 to-primary bg-clip-text text-transparent">
                Website SEO Audit Tool
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Get instant insights into any website's SEO performance and identify opportunities for improvement
              </p>
            </div>
            
            {/* Audit Form */}
            <Card className="glass hover-lift overflow-hidden border-2 border-primary/20 animate-scale-in">
              <div className="absolute inset-0 gradient-primary opacity-5"></div>
              <CardHeader className="relative pb-6">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="gradient-primary rounded-xl p-3 hover-scale">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                    Analyze Website
                  </span>
                </CardTitle>
              </CardHeader>
              
              <CardContent className="relative space-y-6">
                <form onSubmit={handleAudit} className="space-y-6">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Globe className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <Input
                      type="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://example.com"
                      className="pl-10 h-12 text-base border-2 border-border/50 focus:border-primary/50 transition-all duration-300"
                      disabled={isAnalyzing}
                      required
                    />
                  </div>
                  
                  {isAnalyzing && (
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Analyzing website...</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-3" />
                    </div>
                  )}
                  
                  <Button
                    type="submit"
                    disabled={!url.trim() || isAnalyzing}
                    className="w-full gradient-primary hover:shadow-strong transition-all duration-300 text-base py-6 hover-scale"
                    size="lg"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Search className="h-5 w-5 mr-3" />
                        Start SEO Audit
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Audit Results */}
      {auditResults && (
        <div className="px-6 pb-12">
          <div className="max-w-7xl mx-auto space-y-8 animate-slide-up">
            {/* Overall Score */}
            <Card className="glass hover-lift border border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Audit Results for {auditResults.url}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center p-4 border border-border/50 rounded-lg">
                    <div className={`text-4xl font-bold mb-2 ${getScoreColor(auditResults.metrics.seoScore)}`}>
                      {auditResults.metrics.seoScore}
                    </div>
                    <p className="text-sm text-muted-foreground">SEO Score</p>
                  </div>
                  
                  <div className="text-center p-4 border border-border/50 rounded-lg">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <TrendingDown className="h-5 w-5 text-warning" />
                      <span className={`text-2xl font-bold ${getScoreColor(auditResults.metrics.pageSpeed)}`}>
                        {auditResults.metrics.pageSpeed}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Page Speed</p>
                  </div>
                  
                  <div className="text-center p-4 border border-border/50 rounded-lg">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Smartphone className="h-5 w-5 text-primary" />
                      <span className={`text-2xl font-bold ${getScoreColor(auditResults.metrics.mobileScore)}`}>
                        {auditResults.metrics.mobileScore}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Mobile Score</p>
                  </div>
                  
                  <div className="text-center p-4 border border-border/50 rounded-lg">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Shield className="h-5 w-5 text-success" />
                      <span className={`text-2xl font-bold ${getScoreColor(auditResults.metrics.securityScore)}`}>
                        {auditResults.metrics.securityScore}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Security</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Issues */}
            <Card className="glass hover-lift border border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  Issues & Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {auditResults.issues.map((issue: any, index: number) => (
                  <div key={index} className="flex items-start gap-4 p-4 border border-border/50 rounded-lg hover:bg-accent/30 transition-colors">
                    {getIssueIcon(issue.type)}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{issue.title}</h4>
                        <Badge 
                          variant={issue.impact === 'High' ? 'destructive' : issue.impact === 'Medium' ? 'secondary' : 'outline'}
                        >
                          {issue.impact} Impact
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{issue.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default Audit;