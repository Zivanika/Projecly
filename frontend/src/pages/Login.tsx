import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";
import { Layers, ArrowRight, Sparkles } from "lucide-react";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !organization.trim() || !name.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 800));

    login(email, organization, name);
    toast.success(`Logged in to ${organization}`);

    navigate("/dashboard");
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-green-200/30 to-emerald-200/30 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-teal-200/20 via-emerald-200/10 to-transparent rounded-full blur-2xl" />
      
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-20 w-3 h-3 bg-emerald-400/40 rounded-full animate-pulse" />
      <div className="absolute top-40 right-32 w-2 h-2 bg-teal-400/40 rounded-full animate-pulse delay-75" />
      <div className="absolute bottom-32 right-24 w-2.5 h-2.5 bg-green-400/40 rounded-full animate-pulse delay-150" />

      <div className="w-full max-w-md relative animate-fade-in z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 bg-clip-text text-transparent">
              Projecly
            </span>
          </h1>
          <p className="text-teal-600/70 text-base font-medium">
            Manage your projects with grace & elegance
          </p>
        </div>
      
        <div className="bg-white/80 backdrop-blur-xl border-2 border-teal-100/50 rounded-3xl p-8 shadow-2xl shadow-teal-200/30">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-semibold text-teal-900 flex items-center gap-1.5">
                Your Name
                <span className="text-emerald-400">✦</span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-12 px-4  bg-gradient-to-br from-emerald-50/50 to-teal-50/50 border-2 border-teal-100 rounded-2xl text-teal-900 placeholder:text-teal-400/60 focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-teal-900 flex items-center gap-1.5">
                Email Address
                <span className="text-emerald-400">✦</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 px-4 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 border-2 border-teal-100 rounded-2xl text-teal-900 placeholder:text-teal-400/60 focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="organization" className="text-sm font-semibold text-teal-900 flex items-center gap-1.5">
                Organization Name
                <span className="text-emerald-400">✦</span>
              </Label>
              <Input
                id="organization"
                type="text"
                placeholder="Acme Inc."
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="w-full h-12 px-4 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 border-2 border-teal-100 rounded-2xl text-teal-900 placeholder:text-teal-400/60 focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none"
              />
            </div>

            <Button
              type="submit"
              className="cursor-pointer w-full h-13 mt-6 text-base font-semibold bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 hover:from-emerald-600 hover:via-teal-600 hover:to-green-600 text-white rounded-2xl shadow-lg shadow-emerald-300/40 transition-all duration-300 hover:shadow-emerald-400/50 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-teal-100/50">
            <p className="text-center text-xs text-teal-500/70 leading-relaxed">
              By continuing, you agree to our{' '}
              <a href="#" className="text-emerald-500 hover:text-emerald-600 font-medium underline decoration-emerald-200 underline-offset-2">
                Terms of Service
              </a>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-teal-400/60 mt-6 font-medium">
          ✨ Your journey to organized success starts here ✨
        </p>
      </div>
    </div>
  );
};

export default Login;
