import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Shield, 
  Heart, 
  MessageCircle, 
  LineChart, 
  Users, 
  ArrowRight,
  Sparkles,
  Lock,
  Search
} from "lucide-react";
import { MobileNav } from "@/components/mobile/MobileNav";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#050505]">
      {/* Cinematic Navigation */}
      <header className="fixed top-0 w-full z-50 glass border-b-0 px-6 py-4 sm:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">MindBridge</span>
        </Link>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-white/70">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-white transition-colors">How it Works</Link>
          <Link href="/resources" className="hover:text-white transition-colors">Resources</Link>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-white/70 hover:text-white px-4 py-2">Sign In</Link>
          </div>
          <Button className="rounded-full px-6 bg-primary text-white hover:bg-primary/90 hidden sm:flex" >
            <Link href="/register">Get Started</Link>
          </Button>
          <MobileNav />
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section - Cinematic */}
        <section className="relative pt-32 pb-20 px-6 sm:pt-48 sm:pb-32 flex flex-col items-center text-center overflow-hidden">
          <div className="absolute top-0 -z-10 h-full w-full">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/20 blur-[120px] rounded-full" />
          </div>
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-bold mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
            <Sparkles className="h-3 w-3" />
            AI-POWERED MENTAL WELLNESS
          </div>
          
          <h1 className="max-w-4xl text-5xl sm:text-7xl font-extrabold tracking-tight text-white mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Bridging the gap between <span className="text-gradient">thought and support.</span>
          </h1>
          
          <p className="max-w-2xl text-lg sm:text-xl text-white/60 mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Experience a new standard of mental health care. Monitor your patterns, receive AI insights, and connect with licensed professionals in a secure, cinematic environment.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <Button size="lg" className="rounded-full px-10 h-14 text-lg font-bold shadow-2xl shadow-primary/20 group" asChild>
              <Link href="/register">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg font-bold glass text-white border-white/10" asChild>
              <Link href="#how-it-works">How it Works</Link>
            </Button>
          </div>

          <div className="mt-20 w-full max-w-5xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/5 animate-in zoom-in-95 duration-1000">
            <div className="glass-dark aspect-video flex items-center justify-center relative group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
              <div className="z-20 text-center">
                <Button size="icon" className="h-20 w-20 rounded-full bg-white text-black hover:scale-110 transition-transform shadow-2xl">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-black border-b-[10px] border-b-transparent ml-1" />
                </Button>
                <p className="mt-4 font-bold text-white tracking-widest uppercase text-xs">Watch Overview</p>
              </div>
              <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=2000" alt="MindBridge Preview" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000" />
            </div>
          </div>
        </section>

        {/* Feature Grid - Cinematic Cards */}
        <section id="features" className="py-32 px-6 sm:px-12 bg-[#080808]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">Designed for your <span className="text-gradient">well-being.</span></h2>
              <p className="text-white/50 max-w-2xl mx-auto">MindBridge combines clinical science with modern AI to provide a comprehensive support ecosystem.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={LineChart} 
                title="Trend Analytics" 
                desc="Identify patterns in your mood, sleep, and triggers with high-fidelity visual reports."
              />
              <FeatureCard 
                icon={MessageCircle} 
                title="AI Companion" 
                desc="Talk to our compassionate AI assistant anytime for support and evidence-based coping strategies."
              />
              <FeatureCard 
                icon={Users} 
                title="Therapist Connect" 
                desc="Seamlessly transition to human care by booking sessions with verified licensed professionals."
              />
              <FeatureCard 
                icon={Lock} 
                title="Private & Secure" 
                desc="Your data is encrypted and HIPAA compliant. You control who sees your mental health history."
              />
              <FeatureCard 
                icon={Heart} 
                title="Personalized Care" 
                desc="The platform adapts to your goals—whether it's reducing anxiety, managing stress, or building resilience."
              />
              <FeatureCard 
                icon={Search} 
                title="Resource Library" 
                desc="Access a curated selection of articles, mindfulness exercises, and meditations."
              />
            </div>
          </div>
        </section>
      </main>

      {/* Cinematic Footer */}
      <footer className="py-20 px-6 sm:px-12 border-t border-white/5 bg-[#050505]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-1.5 rounded-lg">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">MindBridge</span>
            </Link>
            <p className="text-white/40 text-sm max-w-xs mb-6 leading-relaxed">
              Leading the future of digital mental health support with empathy and high-performance technology.
            </p>
            <div className="flex gap-4">
              <SocialIcon />
              <SocialIcon />
              <SocialIcon />
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link href="#" className="hover:text-primary transition-colors">Features</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">API</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link href="#" className="hover:text-primary transition-colors">Crisis Info</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-white/5 text-center text-white/20 text-xs tracking-widest uppercase">
          © 2026 MindBridge AI. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: any) {
  return (
    <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all duration-300 group hover:scale-[1.02]">
      <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
      <p className="text-white/40 leading-relaxed text-sm">{desc}</p>
    </div>
  );
}

function SocialIcon() {
  return <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer border border-white/5" />;
}
