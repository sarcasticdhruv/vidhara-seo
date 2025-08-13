import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Eye, EyeOff, Check } from "lucide-react";
import { useRegisterForm } from "@/hooks/useAuth";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    contactName: "",
    email: "",
    password: "",
    confirmPassword: "",
    companyName: "",
    industry: "",
    companySize: "",
    phone: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const navigate = useNavigate();
  
  const { register, isLoading, error } = useRegisterForm();

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const validatePassword = (password: string) => {
    const minLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    return { minLength, hasUpper, hasLower, hasNumber };
  };

  const passwordValidation = validatePassword(formData.password);
  const isPasswordValid = Object.values(passwordValidation).every(Boolean);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.contactName || !formData.email || !formData.password || !formData.companyName) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }

    if (!isPasswordValid) {
      toast.error("Password doesn't meet requirements");
      return;
    }

    if (!agreedToTerms) {
      toast.error("Please agree to the Terms of Service");
      return;
    }

    try {
      await register({
        contact_name: formData.contactName,
        email: formData.email,
        password: formData.password,
        company_name: formData.companyName,
        industry: formData.industry || undefined,
        company_size: formData.companySize || undefined,
        phone: formData.phone || undefined
      });
      toast.success("Account created successfully!");
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-r from-blue-400/30 to-indigo-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-cyan-400/25 to-blue-400/25 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="w-full max-w-lg relative z-10">
        {/* Brand Header */}
        <div className="text-center mb-8 pt-4">
          <h1 className="text-5xl font-black mb-2 relative" style={{ 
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
          
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2" style={{ fontFamily: 'Inter, system-ui' }}>
            Join the Future!
          </h2>
          <p className="text-slate-600 dark:text-slate-300 font-medium mb-2">
            Start automating your SEO workflow today
          </p>
        </div>

        {/* Registration Card */}
        <Card className="backdrop-blur-2xl bg-white/80 dark:bg-slate-900/80 border-0 shadow-2xl shadow-blue-500/20 dark:shadow-purple-500/20 rounded-2xl overflow-hidden relative">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 blur-sm"></div>
          <div className="absolute inset-[1px] rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl"></div>
          
          <CardContent className="p-8 relative z-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Name Field */}
              <div className="space-y-2">
                <Label htmlFor="contactName" className="text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
                  Full Name
                </Label>
                <Input
                  id="contactName"
                  type="text"
                  placeholder="John Doe"
                  value={formData.contactName}
                  onChange={handleInputChange('contactName')}
                  className="h-11 px-4 bg-white/60 dark:bg-slate-800/60 border-2 border-slate-200/50 dark:border-slate-600/50 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 font-medium"
                  required
                />
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@yourcompany.com"
                  value={formData.email}
                  onChange={handleInputChange('email')}
                  className="h-11 px-4 bg-white/60 dark:bg-slate-800/60 border-2 border-slate-200/50 dark:border-slate-600/50 rounded-xl focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20 transition-all duration-300 font-medium"
                  required
                />
              </div>

              {/* Company Fields */}
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName" className="text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"></div>
                    Company Name
                  </Label>
                  <Input
                    id="companyName"
                    type="text"
                    placeholder="Your SEO Agency"
                    value={formData.companyName}
                    onChange={handleInputChange('companyName')}
                    className="h-11 px-4 bg-white/60 dark:bg-slate-800/60 border-2 border-slate-200/50 dark:border-slate-600/50 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-500/20 transition-all duration-300 font-medium"
                    required
                  />
                </div>
              </div>

              {/* Optional Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="industry" className="text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                    Industry <span className="text-xs text-slate-400">(optional)</span>
                  </Label>
                  <Input
                    id="industry"
                    type="text"
                    placeholder="Digital Marketing"
                    value={formData.industry}
                    onChange={handleInputChange('industry')}
                    className="h-11 px-4 bg-white/60 dark:bg-slate-800/60 border-2 border-slate-200/50 dark:border-slate-600/50 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all duration-300 font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="companySize" className="text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500"></div>
                    Company Size <span className="text-xs text-slate-400">(optional)</span>
                  </Label>
                  <Input
                    id="companySize"
                    type="text"
                    placeholder="1-10 employees"
                    value={formData.companySize}
                    onChange={handleInputChange('companySize')}
                    className="h-11 px-4 bg-white/60 dark:bg-slate-800/60 border-2 border-slate-200/50 dark:border-slate-600/50 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all duration-300 font-medium"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500"></div>
                  Phone Number <span className="text-xs text-slate-400">(optional)</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={handleInputChange('phone')}
                  className="h-11 px-4 bg-white/60 dark:bg-slate-800/60 border-2 border-slate-200/50 dark:border-slate-600/50 rounded-xl focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 transition-all duration-300 font-medium"
                />
              </div>

              {/* Password Fields */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500"></div>
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={handleInputChange('password')}
                      className="h-11 px-4 pr-12 bg-white/60 dark:bg-slate-800/60 border-2 border-slate-200/50 dark:border-slate-600/50 rounded-xl focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 transition-all duration-300 font-medium"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 h-7 w-7 rounded-lg hover:bg-slate-100/80 dark:hover:bg-slate-700/80"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  
                  {/* Password Requirements */}
                  {formData.password && (
                    <div className="mt-2 p-3 bg-slate-50/80 dark:bg-slate-800/50 rounded-lg">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className={`flex items-center gap-2 ${passwordValidation.minLength ? 'text-green-600' : 'text-slate-500'}`}>
                          <Check className={`h-3 w-3 ${passwordValidation.minLength ? 'opacity-100' : 'opacity-30'}`} />
                          8+ characters
                        </div>
                        <div className={`flex items-center gap-2 ${passwordValidation.hasUpper ? 'text-green-600' : 'text-slate-500'}`}>
                          <Check className={`h-3 w-3 ${passwordValidation.hasUpper ? 'opacity-100' : 'opacity-30'}`} />
                          Uppercase
                        </div>
                        <div className={`flex items-center gap-2 ${passwordValidation.hasLower ? 'text-green-600' : 'text-slate-500'}`}>
                          <Check className={`h-3 w-3 ${passwordValidation.hasLower ? 'opacity-100' : 'opacity-30'}`} />
                          Lowercase
                        </div>
                        <div className={`flex items-center gap-2 ${passwordValidation.hasNumber ? 'text-green-600' : 'text-slate-500'}`}>
                          <Check className={`h-3 w-3 ${passwordValidation.hasNumber ? 'opacity-100' : 'opacity-30'}`} />
                          Number
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500"></div>
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange('confirmPassword')}
                      className="h-11 px-4 pr-12 bg-white/60 dark:bg-slate-800/60 border-2 border-slate-200/50 dark:border-slate-600/50 rounded-xl focus:border-pink-500 focus:ring-4 focus:ring-pink-500/20 transition-all duration-300 font-medium"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 h-7 w-7 rounded-lg hover:bg-slate-100/80 dark:hover:bg-slate-700/80"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                    <p className="text-xs text-red-500 mt-1">Passwords don't match</p>
                  )}
                </div>
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="w-5 h-5 mt-0.5 rounded-md border-2 border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500/30 bg-white/80"
                />
                <Label htmlFor="terms" className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  I agree to the{" "}
                  <Button variant="link" className="p-0 h-auto text-sm text-blue-600 hover:text-purple-600">
                    Terms of Service
                  </Button>{" "}
                  and{" "}
                  <Button variant="link" className="p-0 h-auto text-sm text-blue-600 hover:text-purple-600">
                    Privacy Policy
                  </Button>
                </Label>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full h-12 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 hover:from-blue-700 hover:via-purple-700 hover:to-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:shadow-purple-500/25 transform hover:scale-[1.02] transition-all duration-200 text-base"
                style={{ backgroundSize: '200% 100%' }}
                disabled={isLoading || !isPasswordValid || !agreedToTerms}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Creating your account...
                  </>
                ) : (
                  <>
                    Create Account & Start Automating
                    {/* <div className="ml-2 inline-block">🚀</div> */}
                  </>
                )}
              </Button>

              {/* Error Display */}
              {error && (
                <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-950/50 dark:to-pink-950/50 border-l-4 border-red-500 rounded-xl">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3 animate-pulse"></div>
                    <p className="text-sm font-medium text-red-600 dark:text-red-400">
                      {error.message || "Registration failed. Please try again."}
                    </p>
                  </div>
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Sign In Link */}
        <div className="mt-8 text-center">
          <p className="text-slate-600 dark:text-slate-300 font-medium">
            Already have an account?{" "}
            <Button
              variant="link"
              className="p-0 h-auto font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
              onClick={() => navigate('/login')}
            >
              Sign In →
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

export default Register;
