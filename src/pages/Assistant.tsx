import { useState } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bell, User, Bot, Send, Sparkles, MessageCircle, Lightbulb } from "lucide-react";

const Assistant = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm your SEO AI Assistant. I can help you with campaign strategies, analyze prospects, suggest email templates, and provide SEO advice. What would you like to know?"
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const suggestions = [
    "How can I improve my email response rates?",
    "What are the best keywords for dental clinics?",
    "Create an email template for restaurants",
    "Analyze the SEO potential of this prospect"
  ];

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = message;
    setMessage("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    // Simulate AI response
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const responses = [
      "Based on your campaign data, I recommend focusing on businesses with 3-star Google ratings or lower, as they typically have the highest conversion rates for SEO services.",
      "For better email response rates, try personalizing your subject lines with the business name and mention a specific SEO issue you identified on their website.",
      "Here's a proven email template that has shown 24% higher response rates for restaurant prospects...",
      "I've analyzed your prospect data and identified that dental clinics in suburban areas respond 40% better than those in downtown locations."
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    setMessages(prev => [...prev, { role: "assistant", content: randomResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="hover-scale" />
            <div className="animate-fade-in">
              <h1 className="text-xl font-semibold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">AI Assistant</h1>
              <p className="text-sm text-muted-foreground">Get intelligent insights and recommendations</p>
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
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 animate-fade-in mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-purple-600 to-primary bg-clip-text text-transparent">
                SEO AI Assistant
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Get expert advice, campaign strategies, and personalized recommendations powered by AI
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          <Card className="glass hover-lift border border-border/50 h-[600px] flex flex-col">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="flex items-center gap-3">
                <div className="gradient-primary rounded-lg p-2">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                  SEO Expert AI
                </span>
                <div className="ml-auto flex items-center gap-2 text-sm text-success">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  Online
                </div>
              </CardTitle>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-lg ${
                    msg.role === 'user' 
                      ? 'bg-primary text-primary-foreground ml-12' 
                      : 'bg-muted text-muted-foreground mr-12'
                  }`}>
                    {msg.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-2">
                        <Bot className="h-4 w-4" />
                        <span className="text-xs font-medium">AI Assistant</span>
                      </div>
                    )}
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted text-muted-foreground max-w-[80%] p-4 rounded-lg mr-12">
                    <div className="flex items-center gap-2 mb-2">
                      <Bot className="h-4 w-4" />
                      <span className="text-xs font-medium">AI Assistant</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>

            {/* Quick Suggestions */}
            {messages.length === 1 && (
              <div className="px-6 pb-4">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="h-4 w-4 text-warning" />
                    <span className="text-sm font-medium">Quick suggestions:</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {suggestions.map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="justify-start text-left h-auto p-3 hover:bg-primary/5 hover:border-primary/30"
                        onClick={() => setMessage(suggestion)}
                      >
                        <MessageCircle className="h-3 w-3 mr-2 flex-shrink-0" />
                        <span className="text-xs">{suggestion}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Input */}
            <div className="border-t border-border/50 p-6">
              <form onSubmit={handleSendMessage} className="flex gap-4">
                <div className="relative flex-1">
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about SEO strategies, campaign optimization, or get email templates..."
                    className="resize-none min-h-[60px] pr-12"
                    disabled={isLoading}
                  />
                  <Button
                    type="submit"
                    size="sm"
                    className="absolute bottom-2 right-2 gradient-primary hover-scale"
                    disabled={!message.trim() || isLoading}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Assistant;