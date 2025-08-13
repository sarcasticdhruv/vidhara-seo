import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { useLoginForm } from "@/hooks/useAuth";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { authService } from "@/lib/api";

const Login = () => {
  const [email, setEmail] = useState("admin");
  const [password, setPassword] = useState("admin");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  
  const { login, isLoading, error } = useLoginForm();

  // Check authentication status on mount
  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      console.log("Starting login process...");
      const response = await login({ email, password, remember_me: rememberMe });
      console.log("Login response:", response);
      
      // Check if login was successful and token was set
      if (response.success && response.data && response.data.access_token) {
        console.log("Token set successfully, checking authentication...");
        // Give a small delay to ensure localStorage is updated
        setTimeout(() => {
          if (authService.isAuthenticated()) {
            console.log("Authentication confirmed, navigating to dashboard...");
            toast.success("Login successful!");
            navigate('/dashboard', { replace: true });
          } else {
            console.error("Authentication check failed after successful login");
            toast.error("Login failed - authentication not established");
          }
        }, 100);
      } else {
        console.error("Login failed - invalid response:", response);
        toast.error("Login failed - invalid response from server");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      toast.error(error?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400/30 to-indigo-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-cyan-400/25 to-blue-400/25 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Brand Header */}
        <div className="text-center mb-8 pt-4">
          {/* Vidhira Brand Name */}
          <h1 className="text-6xl font-black mb-2 relative" style={{ 
            fontFamily: 'Space Grotesk, Exo 2, system-ui, sans-serif',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            backgroundSize: '300% 300%',
            animation: 'gradient 8s ease infinite',
            textShadow: '0 0 30px rgba(102, 126, 234, 0.3)',
            letterSpacing: '-0.02em'
          }}>
            Vidhira
          </h1>
          
          {/* Tagline with Animation */}
          {/* <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-200/30 dark:border-purple-500/30 backdrop-blur-sm mb-6">
            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI SEO Automation Platform
            </span>
          </div> */}
          
          {/* Welcome Message */}
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2" style={{ fontFamily: 'Inter, system-ui' }}>
            Welcome Back!
          </h2>
          <p className="text-slate-600 dark:text-slate-300 font-medium mb-2">
            Ready to supercharge your SEO workflow?
          </p>
        </div>

        {/* Glassmorphism Login Card */}
        <Card className="backdrop-blur-2xl bg-white/80 dark:bg-slate-900/80 border-0 shadow-2xl shadow-blue-500/20 dark:shadow-purple-500/20 rounded-2xl overflow-hidden relative">
          {/* Card Border Glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 blur-sm"></div>
          <div className="absolute inset-[1px] rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl"></div>
          
          <CardContent className="p-8 relative z-10">
            {/* Dummy Credentials Note */}
            <div className="mb-6 p-3 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/50 dark:to-yellow-950/50 border border-amber-200 dark:border-amber-800 rounded-lg">
              <p className="text-sm text-amber-800 dark:text-amber-200 font-medium">
                💡 <strong>Demo Mode:</strong> Use "admin" / "admin" for quick login
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
                  Email Address
                </Label>
                <div className="relative group">
                  <Input
                    id="email"
                    type="text"
                    placeholder="admin (demo) or your@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 px-4 bg-white/60 dark:bg-slate-800/60 border-2 border-slate-200/50 dark:border-slate-600/50 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 font-medium placeholder:text-slate-400"
                    required
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                    Password
                  </Label>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-sm font-medium text-blue-600 hover:text-purple-600 dark:text-blue-400 dark:hover:text-purple-400 transition-colors"
                  >
                    Forgot password?
                  </Button>
                </div>
                <div className="relative group">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="admin (demo password)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 px-4 pr-12 bg-white/60 dark:bg-slate-800/60 border-2 border-slate-200/50 dark:border-slate-600/50 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all duration-300 font-medium"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 rounded-lg hover:bg-slate-100/80 dark:hover:bg-slate-700/80 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-slate-500" />
                    ) : (
                      <Eye className="h-4 w-4 text-slate-500" />
                    )}
                  </Button>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-5 h-5 rounded-md border-2 border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500/30 bg-white/80"
                />
                <Label htmlFor="remember" className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Keep me signed in for 30 days
                </Label>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full h-12 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 hover:from-blue-700 hover:via-purple-700 hover:to-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:shadow-purple-500/25 transform hover:scale-[1.02] transition-all duration-200 text-base"
                style={{ backgroundSize: '200% 100%' }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Signing you in...
                  </>
                ) : (
                  <>
                    Sign In to Dashboard
                    {/* <div className="ml-2 inline-block animate-bounce">🚀</div> */}
                  </>
                )}
              </Button>

              {/* Error Display */}
              {error && (
                <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-950/50 dark:to-pink-950/50 border-l-4 border-red-500 rounded-xl">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3 animate-pulse"></div>
                    <p className="text-sm font-medium text-red-600 dark:text-red-400">
                      {error.message || "Login failed. Please try again."}
                    </p>
                  </div>
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Sign Up Link */}
        <div className="mt-8 text-center">
          <p className="text-slate-600 dark:text-slate-300 font-medium">
            New to the Vidhara?{" "}
            <Button
              variant="link"
              className="p-0 h-auto font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
              onClick={() => navigate('/register')}
            >
              Create Account →
            </Button>
          </p>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            © 2025 AI Lifebot • Powering the future of SEO automation
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
