import { Card } from '@/components/ui/card';
import { Brain, Shield, Zap, Users, Globe, Coins } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Matching',
    description: 'Advanced machine learning algorithms analyze skills, experience, and cultural fit to find perfect matches.',
    color: 'text-primary',
  },
  {
    icon: Shield,
    title: 'Blockchain Verified',
    description: 'All credentials and achievements are verified on-chain, ensuring trust and transparency.',
    color: 'text-accent',
  },
  {
    icon: Zap,
    title: 'Instant Connections',
    description: 'Real-time matching and communication tools to connect talent with opportunities instantly.',
    color: 'text-primary-glow',
  },
  {
    icon: Users,
    title: 'Global Network',
    description: 'Access a worldwide network of Web3 professionals, developers, and creative talent.',
    color: 'text-accent',
  },
  {
    icon: Globe,
    title: 'Decentralized Platform',
    description: 'Built on decentralized infrastructure ensuring data ownership and privacy.',
    color: 'text-primary',
  },
  {
    icon: Coins,
    title: 'Token Incentives',
    description: 'Earn tokens for successful matches, referrals, and platform contributions.',
    color: 'text-primary-glow',
  },
];

export const Features = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose{" "}
            <span className="gradient-text">Match AI?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the next generation of talent matching with cutting-edge AI 
            and blockchain technology working together.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="glass-card p-8 hover:glow-primary transition-all duration-500 hover:scale-105 group cursor-pointer"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 rounded-full bg-secondary/50 group-hover:bg-secondary/80 transition-colors">
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground group-hover:gradient-text transition-all">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Transform Your{" "}
              <span className="gradient-text">Career Journey?</span>
            </h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of Web3 professionals who have already discovered 
              their perfect opportunities through Match AI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};