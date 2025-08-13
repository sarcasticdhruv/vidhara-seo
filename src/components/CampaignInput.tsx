import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Send, Sparkles, Target, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { campaignService } from "@/lib/api";
import { useCampaignMutations } from "@/hooks/useCampaigns";

const suggestedPrompts = [
  "Find dental clinics in New York not ranking in top 3",
  "Target yoga studios in Los Angeles with poor online presence", 
  "Identify accounting firms in Chicago missing Google My Business",
  "Find restaurants in Miami with low review ratings",
];

export function CampaignInput() {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { createCampaign } = useCampaignMutations();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    
    try {
      // Create campaign using the API
      const campaignData = {
        title: extractTitleFromPrompt(prompt),
        description: prompt,
        sender_name: "SEO Agent",
        sender_email: "noreply@seoagent.com",
        subject_template: "SEO Opportunity for {{business_name}}",
        email_template_id: "default",
        location: extractLocationFromPrompt(prompt),
        industry: extractBusinessTypeFromPrompt(prompt),
        ai_personalization: true,
        follow_up_enabled: true,
        follow_up_delay_days: 3,
        max_follow_ups: 2
      };

      const response = await createCampaign.mutateAsync(campaignData);
      
      toast({
        title: "Campaign Created",
        description: "Your SEO prospecting campaign has been created successfully!",
      });
      
      setPrompt("");
      console.log("Campaign created:", response);
      
    } catch (error) {
      console.error("Campaign creation error:", error);
      toast({
        title: "Campaign Failed",
        description: "Failed to create campaign. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Helper functions to extract information from prompt
  const extractTitleFromPrompt = (prompt: string): string => {
    const words = prompt.split(' ');
    return words.slice(0, 5).join(' ').replace(/[^\w\s]/gi, '');
  };

  const extractLocationFromPrompt = (prompt: string): string => {
    const locationKeywords = ['in', 'at', 'near', 'around'];
    const words = prompt.toLowerCase().split(' ');
    
    for (let i = 0; i < words.length; i++) {
      if (locationKeywords.includes(words[i]) && i + 1 < words.length) {
        return words[i + 1];
      }
    }
    return 'Unknown';
  };

  const extractBusinessTypeFromPrompt = (prompt: string): string => {
    const businessKeywords = ['clinics', 'studios', 'firms', 'restaurants', 'centres', 'centers', 'shops', 'stores'];
    const words = prompt.toLowerCase().split(' ');
    
    const businessType = words.find(word => businessKeywords.some(keyword => word.includes(keyword)));
    return businessType || 'businesses';
  };

  const useSuggestedPrompt = (suggestedPrompt: string) => {
    setPrompt(suggestedPrompt);
  };

  return (
    <Card className="w-full glass border-2 border-primary/20 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-600/5 pointer-events-none"></div>
      <CardHeader className="relative pb-6">
        <CardTitle className="flex items-center gap-3 text-xl lg:text-2xl">
          <div className="bg-gradient-to-r from-primary to-purple-600 rounded-xl p-3 hover:scale-105 transition-transform">
            <Target className="h-5 w-5 lg:h-6 w-6 text-white" />
          </div>
          <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Create New Campaign
          </span>
        </CardTitle>
        <p className="text-muted-foreground text-sm lg:text-base">
          Describe your target business type and location to find potential SEO prospects
        </p>
      </CardHeader>
      
      <CardContent className="relative space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative group">
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Find dental clinics in Los Angeles that are not ranking in the top 3 on Google Maps..."
              className="min-h-[120px] lg:min-h-[140px] resize-none border-2 border-border/50 focus:border-primary/50 transition-all duration-300 bg-background/50 backdrop-blur-sm text-sm lg:text-base"
              disabled={isLoading}
            />
            <div className="absolute bottom-4 right-4 flex items-center gap-3 opacity-60 group-hover:opacity-100 transition-opacity">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <Sparkles className="h-4 w-4 text-primary animate-pulse" />
            </div>
          </div>
          
          <Button
            type="submit"
            disabled={!prompt.trim() || isLoading}
            className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 transition-all duration-300 text-sm lg:text-base py-4 lg:py-6 hover:scale-[1.02]"
            size="lg"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 lg:h-5 w-5 border-b-2 border-white mr-3" />
                Creating Campaign...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 lg:h-5 w-5 mr-3" />
                Launch Campaign
              </>
            )}
          </Button>
        </form>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            Suggested Prompts
          </h4>
          <div className="grid gap-3">
            {suggestedPrompts.map((suggestedPrompt, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="justify-start p-3 text-left cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors border border-border/50 hover:border-primary/50"
                onClick={() => useSuggestedPrompt(suggestedPrompt)}
              >
                <Target className="h-3 w-3 mr-2 flex-shrink-0" />
                <span className="text-xs lg:text-sm">{suggestedPrompt}</span>
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
