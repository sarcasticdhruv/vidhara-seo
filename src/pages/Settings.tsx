import { SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Bell, User, Settings as SettingsIcon, Save, Shield, Mail, Globe, Palette } from "lucide-react";

const Settings = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="hover-scale" />
            <div className="animate-fade-in">
              <h1 className="text-xl font-semibold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">Settings</h1>
              <p className="text-sm text-muted-foreground">Configure your account and application preferences</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button className="gradient-primary hover-scale gap-2" size="sm">
              <Save className="h-4 w-4" />
              Save Changes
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
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 animate-fade-in mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-purple-600 to-primary bg-clip-text text-transparent">
                Account Settings
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Customize your SEO Compass experience and manage your preferences
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Content */}
      <div className="px-6 pb-12">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Profile Settings */}
          <Card className="glass hover-lift border border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="gradient-primary rounded-lg p-2">
                  <User className="h-5 w-5 text-white" />
                </div>
                Profile Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="john.doe@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input id="company" placeholder="SEO Agency Inc." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea id="bio" placeholder="Tell us about yourself and your SEO expertise..." />
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="glass hover-lift border border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="gradient-primary rounded-lg p-2">
                  <Bell className="h-5 w-5 text-white" />
                </div>
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive email updates about campaign progress</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Campaign Alerts</Label>
                  <p className="text-sm text-muted-foreground">Get notified when campaigns complete</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Prospect Updates</Label>
                  <p className="text-sm text-muted-foreground">Alerts for new prospect responses</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Weekly Reports</Label>
                  <p className="text-sm text-muted-foreground">Receive weekly performance summaries</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Email Configuration */}
          <Card className="glass hover-lift border border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="gradient-primary rounded-lg p-2">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                Email Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="emailSignature">Email Signature</Label>
                <Textarea 
                  id="emailSignature" 
                  placeholder="Best regards,&#10;[Your Name]&#10;SEO Specialist&#10;[Company Name]"
                  className="min-h-[100px]"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fromName">From Name</Label>
                  <Input id="fromName" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="replyTo">Reply-To Email</Label>
                  <Input id="replyTo" type="email" placeholder="john@seoagency.com" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Auto-follow up</Label>
                  <p className="text-sm text-muted-foreground">Automatically send follow-up emails</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* API & Integrations */}
          <Card className="glass hover-lift border border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="gradient-primary rounded-lg p-2">
                  <Globe className="h-5 w-5 text-white" />
                </div>
                API & Integrations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="googleMapsApi">Google Maps API Key</Label>
                <Input id="googleMapsApi" type="password" placeholder="Enter your Google Maps API key" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emailService">Email Service API</Label>
                <Input id="emailService" type="password" placeholder="Enter your email service API key" />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Enable Google My Business Integration</Label>
                  <p className="text-sm text-muted-foreground">Connect to fetch business data</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card className="glass hover-lift border border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="gradient-primary rounded-lg p-2">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                Security & Privacy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input id="currentPassword" type="password" placeholder="Enter current password" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" placeholder="Enter new password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input id="confirmPassword" type="password" placeholder="Confirm new password" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Appearance */}
          <Card className="glass hover-lift border border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="gradient-primary rounded-lg p-2">
                  <Palette className="h-5 w-5 text-white" />
                </div>
                Appearance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Dark Mode</Label>
                  <p className="text-sm text-muted-foreground">Switch to dark theme</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Compact Mode</Label>
                  <p className="text-sm text-muted-foreground">Show more data in less space</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
};

export default Settings;