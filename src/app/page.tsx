"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import { CyberneticBackground } from '@/components/CyberneticBackground'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Trophy, 
  Users, 
  Globe, 
  Sword, 
  Target, 
  Award, 
  Star,
  Mail,
  Phone,
  MapPin,
  Youtube,
  Twitter,
  Instagram,
  ChevronDown,
  Menu,
  Disc as Discord,
} from 'lucide-react'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { MatchStrategist } from '@/components/MatchStrategist'
import { GlitchLeaderboard } from '@/components/GlitchLeaderboard'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function Home() {
  const [isOpen, setIsOpen] = useState(false)
  const heroSoldier = PlaceHolderImages.find(img => img.id === 'hero-soldier-left')
  const aboutSoldier = PlaceHolderImages.find(img => img.id === 'about-soldier')

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Events', href: '#events' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Sponsors', href: '#sponsors' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <main className="relative min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <CyberneticBackground />
      
      {/* Floating Social Sidebar */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-6 p-4 glass-card border-white/5 rounded-full items-center">
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Discord className="w-5 h-5" /></a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Youtube className="w-5 h-5" /></a>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 border-b border-white/5 bg-background/50 backdrop-blur-xl">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 border-2 border-primary rounded-full flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-primary opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <span className="text-xl font-headline font-black italic relative z-10">e</span>
              </div>
              <span className="text-sm font-headline font-bold tracking-[0.2em] uppercase">nova core</span>
            </div>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[10px] font-black tracking-[0.3em] text-muted-foreground uppercase hover:text-primary transition-all relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Button className="hidden md:flex bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-[0.2em] px-8 h-12 rounded-lg neon-breathe">
              CONNECT
            </Button>

            {/* Mobile Menu Trigger */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden text-white">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background/95 backdrop-blur-2xl border-white/10 p-10">
                <div className="flex flex-col gap-8 mt-16">
                  {navLinks.map((link) => (
                    <a 
                      key={link.name} 
                      href={link.href} 
                      onClick={() => setIsOpen(false)}
                      className="text-3xl font-headline font-black uppercase tracking-tighter hover:text-primary transition-colors italic"
                    >
                      {link.name}
                    </a>
                  ))}
                  <Button className="bg-primary text-white font-bold uppercase tracking-widest h-14 rounded-none mt-8">
                    CONNECT
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
        <div className="max-w-[1400px] w-full px-6 flex flex-col items-center justify-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 mb-16 relative">
            
            {/* Left Content */}
            <div className="text-center md:text-right">
              <h1 className="text-7xl lg:text-[10rem] font-headline font-black tracking-tighter italic leading-none">NOVA</h1>
              <p className="text-[10px] font-black tracking-[0.5em] text-primary uppercase mt-2">DETERMINATION. POWER.</p>
            </div>

            {/* Center Logo */}
            <div className="relative group scale-110">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full flex items-center justify-center relative hero-logo-ring p-8">
                <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                <div className="absolute inset-4 border-2 border-primary/40 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                
                <div className="w-full h-full bg-black/60 backdrop-blur-lg rounded-full flex flex-col items-center justify-center relative border border-white/10 shadow-[0_0_50px_rgba(168,85,247,0.3)] overflow-hidden">
                  <span className="text-9xl lg:text-[12rem] font-headline font-black italic neon-text-primary select-none mt-[-20px]">e</span>
                  <span className="text-3xl lg:text-4xl font-headline font-bold uppercase tracking-[0.2em] mt-[-40px]">core</span>
                </div>
              </div>
              
              {/* Soldiers at the base */}
              <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex gap-4 opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-700">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-16 h-20 relative">
                    <Image 
                      src={heroSoldier?.imageUrl || ''} 
                      alt="Soldier" 
                      fill 
                      className="object-contain"
                      data-ai-hint="esports soldier warrior"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content */}
            <div className="text-center md:text-left">
              <h1 className="text-7xl lg:text-[10rem] font-headline font-black tracking-tighter italic leading-none">FORCE</h1>
              <p className="text-[10px] font-black tracking-[0.5em] text-primary uppercase mt-2">TECHNICAL. SUPREMACY.</p>
            </div>
          </div>

          <div className="text-center mt-32">
            <div className="flex flex-col items-center gap-4">
              <span className="text-[10px] font-black tracking-[1em] text-muted-foreground uppercase">SCROLL TO SYNC</span>
              <ChevronDown className="w-6 h-6 text-primary animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="inline-block px-4 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary font-black uppercase tracking-[0.4em] text-[10px]">Origin Protocol</div>
            <h2 className="text-6xl md:text-8xl font-headline font-black uppercase tracking-tighter neon-text-primary leading-[0.85] italic">
              DIGITAL <br /> EVOLUTION
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-lg text-lg font-medium border-l-2 border-primary/20 pl-6">
              We are the nexus of high-performance gaming. Nova Esports redefines the professional landscape through radical innovation and technical superiority. We don't just compete; we evolve the game.
            </p>
            <div className="flex gap-4">
              <Button className="bg-primary text-white px-10 h-16 uppercase font-black tracking-[0.3em] rounded-none hover:bg-transparent border border-primary transition-all">MANIFESTO</Button>
              <Button variant="outline" className="px-10 h-16 uppercase font-black tracking-[0.3em] rounded-none border-white/10 hover:bg-white/5">ARCHIVES</Button>
            </div>
            
            <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/5">
              <div className="space-y-2">
                <div className="text-primary text-3xl font-black font-headline italic">120+</div>
                <div className="text-[9px] text-muted-foreground uppercase tracking-widest font-black">Championships</div>
              </div>
              <div className="space-y-2">
                <div className="text-primary text-3xl font-black font-headline italic">24</div>
                <div className="text-[9px] text-muted-foreground uppercase tracking-widest font-black">Elite Squads</div>
              </div>
              <div className="space-y-2">
                <div className="text-primary text-3xl font-black font-headline italic">5M+</div>
                <div className="text-[9px] text-muted-foreground uppercase tracking-widest font-black">Global Fans</div>
              </div>
            </div>
          </div>
          <div className="relative h-[650px] overflow-hidden rounded-3xl group glass-card">
            <Image 
              src={aboutSoldier?.imageUrl || ''} 
              alt="About Soldier" 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              data-ai-hint="gaming warrior"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 p-6 glass-card border-primary/20 rounded-2xl">
              <div className="text-sm font-black tracking-[0.4em] uppercase text-primary">System Identification: UNIT_01</div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Strategist Section */}
      <section className="py-20 relative border-t border-white/5 bg-primary/[0.01]">
        <MatchStrategist />
      </section>

      {/* Events Section */}
      <section id="events" className="py-32 px-6 bg-black/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-20">
            <h2 className="section-heading font-black italic mb-0"><Sword className="text-primary w-12 h-12" /> LIVE SECTOR</h2>
            <p className="text-primary font-black uppercase tracking-widest text-xs hidden md:block">ALL SYSTEMS OPERATIONAL</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'CORE ARENA', desc: 'DAILY SCRIMS', icon: Sword },
              { title: 'VOID CUP', desc: 'WEEKEND OPEN', icon: Target },
              { title: 'NOVA PRIME', desc: 'GRAND FINALS', icon: Trophy },
              { title: 'CYBER EXPO', desc: 'ANNUAL EVENT', icon: Star },
            ].map((event, i) => (
              <Card key={i} className="glass-card border-white/5 hover:border-primary/40 transition-all p-12 group rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] font-headline font-black text-8xl">0{i+1}</div>
                <CardContent className="p-0 space-y-10 relative z-10">
                  <div className="w-20 h-20 bg-primary/5 rounded-2xl flex items-center justify-center group-hover:bg-primary transition-all duration-500 border border-white/5 group-hover:rotate-6">
                    <event.icon className="w-10 h-10 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-headline font-black mb-4 tracking-widest uppercase italic group-hover:text-primary transition-colors">{event.title}</h3>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-[0.4em] font-black">{event.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leaderboard Section */}
      <section className="py-32 px-6 relative border-t border-white/5">
        <div className="max-w-5xl mx-auto">
           <GlitchLeaderboard />
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 px-6 bg-black/20 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading font-black italic"><Globe className="text-primary w-12 h-12" /> VISUAL LOGS</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[900px]">
             <div className="md:col-span-2 md:row-span-1 relative rounded-3xl overflow-hidden group">
                <Image src={PlaceHolderImages.find(img => img.id === 'gallery-1')?.imageUrl || ''} alt="Gallery 1" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" data-ai-hint="esports stadium" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-primary/20 transition-all duration-500"></div>
             </div>
             <div className="md:col-span-2 md:row-span-1 relative rounded-3xl overflow-hidden group">
                <Image src={PlaceHolderImages.find(img => img.id === 'gallery-2')?.imageUrl || ''} alt="Gallery 2" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" data-ai-hint="gaming hardware" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-primary/20 transition-all duration-500"></div>
             </div>
             <div className="md:col-span-3 md:row-span-1 relative rounded-3xl overflow-hidden group">
                <Image src={PlaceHolderImages.find(img => img.id === 'gallery-3')?.imageUrl || ''} alt="Gallery 3" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" data-ai-hint="winner trophy" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-primary/20 transition-all duration-500"></div>
             </div>
             <div className="md:col-span-1 md:row-span-1 relative rounded-3xl overflow-hidden flex items-center justify-center bg-primary group cursor-pointer">
                <div className="text-center p-8">
                   <div className="text-8xl font-headline font-black italic mb-4 text-white">e</div>
                   <div className="text-[10px] font-black tracking-[0.4em] text-white/80 uppercase">VIEW ALL DATA</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section id="sponsors" className="py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading font-black italic"><Award className="text-primary w-12 h-12" /> ALLIANCES</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="aspect-[2/1] relative flex items-center justify-center p-8 glass-card border-white/5 rounded-3xl opacity-40 hover:opacity-100 hover:border-primary/50 transition-all duration-700 grayscale hover:grayscale-0">
                 <Image 
                    src={`https://picsum.photos/seed/sponsor_purple_${i}/300/150`} 
                    alt={`Sponsor ${i}`} 
                    width={180} 
                    height={90} 
                    className="object-contain"
                    data-ai-hint="tech logo"
                  />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative border-t border-white/5 bg-primary/[0.01]">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading font-black italic"><Mail className="text-primary w-12 h-12" /> TRANSMISSION</h2>
          <div className="grid lg:grid-cols-2 gap-20">
            <div className="space-y-12">
              {[
                { icon: Phone, label: 'PRIORITY LINE', value: '+1 (800) NOVA-CORE' },
                { icon: Mail, label: 'DIRECT SYNC', value: 'ops@nova-esports.com' },
                { icon: MapPin, label: 'BASE ALPHA', value: 'Sector 7, Neo Tokyo' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-8 group">
                  <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary shrink-0 border border-white/5 group-hover:bg-primary transition-all duration-500 group-hover:text-white group-hover:rotate-12">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.5em] text-muted-foreground mb-3">{item.label}</div>
                    <div className="text-3xl font-headline font-black italic group-hover:text-primary transition-colors">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <form className="glass-card p-12 space-y-10 rounded-3xl bg-black/40 border-white/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary/50"></div>
              <div className="grid sm:grid-cols-2 gap-10">
                 <Input placeholder="OPERATOR ID" className="bg-white/5 border-white/5 h-16 focus:border-primary transition-all rounded-xl uppercase text-[10px] tracking-widest font-black" />
                 <Input placeholder="ENCRYPTED EMAIL" className="bg-white/5 border-white/5 h-16 focus:border-primary transition-all rounded-xl uppercase text-[10px] tracking-widest font-black" />
              </div>
              <Input placeholder="TRANSMISSION SUBJECT" className="bg-white/5 border-white/5 h-16 focus:border-primary transition-all rounded-xl uppercase text-[10px] tracking-widest font-black" />
              <Textarea placeholder="DATA BURST..." className="min-h-[200px] bg-white/5 border-white/5 focus:border-primary transition-all rounded-xl uppercase text-[10px] tracking-widest font-black p-6" />
              <Button className="w-full bg-primary hover:bg-primary/90 text-white font-black h-20 uppercase tracking-[0.5em] rounded-xl text-lg italic neon-breathe group">
                INITIATE SEND
                <Sword className="ml-2 w-5 h-5 group-hover:rotate-45 transition-transform" />
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/10 bg-black/60 backdrop-blur-3xl">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-20">
          <div className="col-span-1 space-y-10">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 border-2 border-primary rounded-full flex items-center justify-center relative">
                  <span className="text-2xl font-headline font-black italic">e</span>
               </div>
               <span className="text-3xl font-headline font-black tracking-tighter italic">NOVA CORE</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed font-medium">
              The premier destination for high-energy competition and digital dominance. Established 2018. All systems active.
            </p>
          </div>
          
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.4em] mb-12 text-primary">Mission Area</h4>
            <ul className="space-y-6 text-[11px] font-black uppercase tracking-widest text-muted-foreground">
              {navLinks.map((link) => (
                <li key={link.name}><a href={link.href} className="hover:text-primary transition-colors">{link.name}</a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.4em] mb-12 text-primary">System Assets</h4>
            <ul className="space-y-6 text-[11px] font-black uppercase tracking-widest text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Combat Squads</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Press Portal</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Shield</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.4em] mb-12 text-primary">Network Sync</h4>
            <div className="flex gap-8">
               <Youtube className="w-7 h-7 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
               <Twitter className="w-7 h-7 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
               <Instagram className="w-7 h-7 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/5 text-[10px] text-muted-foreground tracking-[0.5em] uppercase flex flex-col md:flex-row justify-between items-center gap-8 font-black">
          <span>© 2024 NOVA CORE SYSTEMS. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-10">
             <span className="cursor-pointer hover:text-white transition-colors">PROTOCOLS</span>
             <span className="cursor-pointer hover:text-white transition-colors">HEARTBEAT</span>
          </div>
        </div>
      </footer>
    </main>
  )
}