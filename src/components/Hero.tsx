import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { WalletConnect } from '@/components/WalletConnect';
import { ArrowRight, Zap, Brain, Search } from 'lucide-react';
import heroImage from '@/assets/hero-bg.jpg';

export const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-background/90" />
      
      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-8 animate-pulse">
          <Zap className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-foreground/80">
            AI-Powered Web3 Talent Matching
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Match{" "}
          <span className="gradient-text">AI</span>
          <br />
          <span className="text-3xl md:text-5xl font-medium text-foreground/80">
            The Future of Talent Discovery
          </span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
          Harness the power of artificial intelligence to discover, connect, and collaborate 
          with top-tier talent in the Web3 ecosystem. Where innovation meets opportunity.
        </p>

        {/* Search Section */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto mb-8">
          <div className="relative flex-1 w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Enter skills/companies/"
              className="pl-10 glass-card border-primary/30 focus:border-primary/60"
            />
          </div>
          <Select>
            <SelectTrigger className="w-full sm:w-48 glass-card border-primary/30 focus:border-primary/60">
              <SelectValue placeholder="Experience" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 20 }, (_, i) => i + 1).map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year} year{year > 1 ? 's' : ''}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <WalletConnect />
          
          <Button 
            variant="outline" 
            size="xl"
            className="group border-primary/30 hover:border-primary/60 transition-all duration-300"
          >
            <Brain className="w-5 h-5" />
            Learn More
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="glass-card p-6 rounded-xl hover:glow-primary transition-all duration-300">
            <div className="text-3xl font-bold gradient-text mb-2">Coming Soon</div>
            <div className="text-muted-foreground">Verified Talents</div>
          </div>
          <div className="glass-card p-6 rounded-xl hover:glow-accent transition-all duration-300">
            <div className="text-3xl font-bold gradient-text mb-2">Coming Soon</div>
            <div className="text-muted-foreground">Match Accuracy</div>
          </div>
          <div className="glass-card p-6 rounded-xl hover:glow-primary transition-all duration-300">
            <div className="text-3xl font-bold gradient-text mb-2">Coming Soon</div>
            <div className="text-muted-foreground">Web3 Companies</div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-20 w-16 h-16 bg-primary-glow/20 rounded-full blur-lg animate-pulse delay-500" />
    </div>
  );
};