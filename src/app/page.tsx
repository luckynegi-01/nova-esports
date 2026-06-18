"use client"

import React from 'react'
import { CyberneticBackground } from '@/components/CyberneticBackground'
import { HeroGuardian } from '@/components/HeroGuardian'
import { GlitchLeaderboard } from '@/components/GlitchLeaderboard'
import { MatchDashboard } from '@/components/MatchDashboard'
import { MatchStrategist } from '@/components/MatchStrategist'
import { Button } from '@/components/ui/button'
import { MousePointer2, Shield, Activity, Cpu, Globe, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <CyberneticBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 border-b border-white/5 bg-background/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(61,99,245,0.6)]">
              <Activity className="text-white w-5 h-5" />
            </div>
            <span className="text-2xl font-headline font-bold tracking-tighter neon-text-primary">NOVA ESPORTS</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest text-muted-foreground uppercase">
            <a href="#" className="hover:text-primary transition-colors">Leaderboard</a>
            <a href="#strategist" className="hover:text-primary transition-colors">AI Strategist</a>
            <a href="#" className="hover:text-primary transition-colors">Tournaments</a>
            <a href="#" className="hover:text-primary transition-colors">Vault</a>
          </div>
          <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 font-bold uppercase tracking-widest px-8 hidden sm:flex">
            CONNECT NEURAL
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-secondary/30 bg-secondary/10 text-secondary text-xs font-bold tracking-widest uppercase">
              <Globe className="w-3 h-3" /> GLOBAL RANKED SEASON 24
            </div>
            <h1 className="text-6xl md:text-8xl font-headline font-bold leading-[0.9] neon-text-primary">
              ASCEND TO <br /> <span className="text-accent italic">DIGITAL</span> IMMORTALITY
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
              NOVA ESPORTS is the nexus of high-velocity esports. Experience a futuristic ecosystem driven by quantum analytics and celestial competition.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-10 neon-breathe group">
                ENTER THE ARENA <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 border-white/10 hover:bg-white/5 font-bold">
                VIEW TOURNAMENTS
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/5">
              <div>
                <div className="text-3xl font-headline font-bold neon-text-accent">1.2M+</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Active Guardians</div>
              </div>
              <div>
                <div className="text-3xl font-headline font-bold neon-text-accent">$50M</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Prize Pool Vault</div>
              </div>
              <div>
                <div className="text-3xl font-headline font-bold neon-text-accent">0.2ms</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Neural Latency</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <HeroGuardian />
            {/* Floating labels around mascot */}
            <div className="absolute top-1/4 -left-4 glass-card p-3 rounded-lg border-primary/30 animate-bounce delay-75">
               <Shield className="w-4 h-4 text-primary mb-1" />
               <div className="text-[8px] font-bold text-muted-foreground uppercase tracking-wider">DEFENSE_UP</div>
            </div>
            <div className="absolute bottom-1/4 right-0 glass-card p-3 rounded-lg border-accent/30 animate-bounce">
               <Cpu className="w-4 h-4 text-accent mb-1" />
               <div className="text-[8px] font-bold text-muted-foreground uppercase tracking-wider">QUANTUM_SYNC</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-20 px-6 bg-white/[0.02] asymmetric-break border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <GlitchLeaderboard />
            </div>
            <div className="md:col-span-1">
              <MatchDashboard />
            </div>
          </div>
        </div>
      </section>

      {/* AI Strategist Section */}
      <MatchStrategist />

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <Activity className="text-primary w-8 h-8" />
              <span className="text-3xl font-headline font-bold tracking-tighter">NOVA ESPORTS</span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              The evolution of competitive gaming. Powered by neural networks and cosmic energy.
            </p>
            <div className="flex gap-4">
              <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-all">
                <Globe className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-all">
                <Activity className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-all">
                <Shield className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-headline font-bold uppercase tracking-[0.2em] mb-6">PROTOCOL</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Guardian Rules</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Neural Fair Play</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Synapse</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Module</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-headline font-bold uppercase tracking-[0.2em] mb-6">TRANSMISSION</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Signal Support</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Neural Community</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Alliance Program</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Developer Core</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-muted-foreground tracking-widest uppercase">
          <span>© 2024 NOVA ESPORTS PROTOCOL. ALL RIGHTS SYNCHRONIZED.</span>
          <div className="flex gap-8">
            <span>UPTIME: 99.99%</span>
            <span>PING: 0.1MS</span>
            <span>STATUS: STABLE</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
