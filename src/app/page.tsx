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
  ChevronRight,
  Menu,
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
  const heroLeft = PlaceHolderImages.find(img => img.id === 'hero-soldier-left')
  const heroRight = PlaceHolderImages.find(img => img.id === 'hero-soldier-right')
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
    <main className="relative min-h-screen bg-background">
      <CyberneticBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 border-b border-white/10 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center glow-circle rotate-45 group hover:rotate-90 transition-transform duration-500 cursor-pointer">
              <span className="text-white font-bold text-xl -rotate-45">N</span>
            </div>
            <span className="text-xl font-headline font-black tracking-tighter neon-text-primary">NOVA ESPORTS</span>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase hover:text-primary transition-all relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-primary transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Button className="hidden md:flex bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest px-8 neon-breathe h-10 rounded-none">
              JOIN US
            </Button>

            {/* Mobile Menu Trigger */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden text-white hover:bg-white/10">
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
                    JOIN US
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-y-0 left-0 w-1/3 opacity-20 mix-blend-screen pointer-events-none hidden lg:block">
          <Image 
            src={heroLeft?.imageUrl || ''} 
            alt="Hero Left" 
            fill 
            className="object-cover object-left"
            data-ai-hint="esports soldier"
          />
        </div>
        <div className="absolute inset-y-0 right-0 w-1/3 opacity-20 mix-blend-screen pointer-events-none hidden lg:block">
          <Image 
            src={heroRight?.imageUrl || ''} 
            alt="Hero Right" 
            fill 
            className="object-cover object-right"
            data-ai-hint="esports soldier"
          />
        </div>

        <div className="relative z-10 text-center max-w-4xl px-6">
          <div className="mb-12 relative inline-block">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-[8px] border-primary/20 flex items-center justify-center relative glow-circle">
               <div className="absolute inset-0 rounded-full border-t-4 border-primary animate-spin duration-[4000ms]" />
               <div className="w-40 h-40 md:w-56 md:h-56 bg-white/5 backdrop-blur-md rounded-full flex items-center justify-center">
                  <span className="text-7xl md:text-9xl font-headline font-black italic neon-text-primary select-none">N</span>
               </div>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-headline font-black tracking-tighter mb-4 italic flex items-center justify-center gap-4">
            NOVA <span className="text-primary neon-text-primary">FORCE</span>
          </h1>
          <p className="text-sm md:text-lg font-bold tracking-[0.6em] text-muted-foreground uppercase mb-12">
            Evolution of Competition
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <Button size="lg" className="bg-primary text-white h-14 px-12 rounded-none font-black uppercase tracking-widest border border-primary hover:bg-transparent transition-all">
              EXPLORE
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-12 rounded-none font-black uppercase tracking-widest border-white/20 bg-transparent hover:bg-white/10 transition-all">
              CONTACT US
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative bg-black/40">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="text-primary font-bold uppercase tracking-[0.4em] text-xs">Origin Story</div>
            <h2 className="text-5xl md:text-7xl font-headline font-black uppercase tracking-tighter neon-text-primary leading-[0.9]">
              THE NEXT <br /> GENERATION
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-lg text-lg">
              Nova Esports is a frontier in digital athletics. We bridge the gap between raw talent and professional excellence, fostering a culture of innovation and high-energy performance.
            </p>
            <Button className="bg-primary text-white px-10 h-14 uppercase font-black tracking-widest rounded-none">OUR MISSION</Button>
            
            <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/10">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Trophy className="w-5 h-5" />
                  <span className="text-3xl font-black font-headline">72+</span>
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Victories</div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Users className="w-5 h-5" />
                  <span className="text-3xl font-black font-headline">12</span>
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Pro Teams</div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Globe className="w-5 h-5" />
                  <span className="text-3xl font-black font-headline">2M+</span>
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Reach</div>
              </div>
            </div>
          </div>
          <div className="relative h-[600px] rounded-none overflow-hidden neon-border">
            <Image 
              src={aboutSoldier?.imageUrl || ''} 
              alt="About Soldier" 
              fill 
              className="object-cover"
              data-ai-hint="gaming soldier"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* AI Strategist */}
      <MatchStrategist />

      {/* Events Section */}
      <section id="events" className="py-32 px-6 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading"><Sword className="text-primary" /> LIVE OPERATIONS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'CORE SCRIMS', desc: 'Active Daily', icon: Sword },
              { title: 'OCEAN CUP', desc: 'Weekly Open', icon: Target },
              { title: 'NOVA MASTERS', desc: 'Season Finals', icon: Trophy },
              { title: 'EXPO 2024', desc: 'Global Event', icon: Star },
            ].map((event, i) => (
              <Card key={i} className="glass-card neon-border hover:bg-primary/5 transition-all text-center p-12 group rounded-none">
                <CardContent className="p-0 space-y-6">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary transition-colors">
                    <event.icon className="w-10 h-10 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-headline font-black mb-2 tracking-widest uppercase">{event.title}</h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-[0.3em]">{event.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
           <GlitchLeaderboard />
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 px-6 bg-black/40">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading"><Globe className="text-primary" /> VISUAL LOGS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="md:col-span-1 h-[400px] relative rounded-none overflow-hidden neon-border group">
                <Image src={PlaceHolderImages.find(img => img.id === 'gallery-1')?.imageUrl || ''} alt="Gallery 1" fill className="object-cover transition-transform group-hover:scale-110" data-ai-hint="esports tournament" />
             </div>
             <div className="md:col-span-2 h-[400px] relative rounded-none overflow-hidden neon-border group">
                <Image src={PlaceHolderImages.find(img => img.id === 'gallery-2')?.imageUrl || ''} alt="Gallery 2" fill className="object-cover transition-transform group-hover:scale-110" data-ai-hint="gaming arena" />
             </div>
             <div className="md:col-span-2 h-[400px] relative rounded-none overflow-hidden neon-border group">
                <Image src={PlaceHolderImages.find(img => img.id === 'gallery-3')?.imageUrl || ''} alt="Gallery 3" fill className="object-cover transition-transform group-hover:scale-110" data-ai-hint="esports player winning" />
             </div>
             <div className="md:col-span-1 h-[400px] relative rounded-none overflow-hidden neon-border group flex items-center justify-center bg-primary/10">
                <div className="text-center">
                   <div className="text-8xl font-headline font-black italic mb-6 neon-text-primary">N</div>
                   <Button className="bg-primary hover:bg-primary/80 uppercase font-black tracking-widest rounded-none h-12 px-8">VIEW ALL</Button>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section id="sponsors" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading"><Award className="text-primary" /> ALLIANCE PARTNERS</h2>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-48 h-24 relative flex items-center justify-center glass-card border-none rounded-none">
                 <Image 
                    src={`https://picsum.photos/seed/sponsor${i}/300/150`} 
                    alt={`Sponsor ${i}`} 
                    width={140} 
                    height={70} 
                    className="object-contain"
                    data-ai-hint="brand logo"
                  />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading"><Mail className="text-primary" /> TRANSMISSION</h2>
          <div className="grid lg:grid-cols-2 gap-20">
            <div className="space-y-12">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary/10 rounded-none flex items-center justify-center text-primary shrink-0 neon-border"><Phone className="w-6 h-6" /></div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-2">Comms Line</div>
                  <div className="text-2xl font-headline font-bold">+1 (800) NOVA-HQ</div>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary/10 rounded-none flex items-center justify-center text-primary shrink-0 neon-border"><Mail className="w-6 h-6" /></div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-2">Secure Email</div>
                  <div className="text-2xl font-headline font-bold">hq@nova-esports.com</div>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary/10 rounded-none flex items-center justify-center text-primary shrink-0 neon-border"><MapPin className="w-6 h-6" /></div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-2">Base Location</div>
                  <div className="text-2xl font-headline font-bold">Cyber District, Neo Tokyo</div>
                </div>
              </div>
            </div>
            
            <form className="glass-card p-10 space-y-8 neon-border rounded-none bg-black/60">
              <div className="grid sm:grid-cols-2 gap-8">
                 <Input placeholder="OPERATOR NAME" className="bg-white/5 border-white/10 h-14 focus:border-primary transition-all rounded-none uppercase text-[10px] tracking-widest font-bold" />
                 <Input placeholder="ENCRYPTION EMAIL" className="bg-white/5 border-white/10 h-14 focus:border-primary transition-all rounded-none uppercase text-[10px] tracking-widest font-bold" />
              </div>
              <Input placeholder="SUBJECT" className="bg-white/5 border-white/10 h-14 focus:border-primary transition-all rounded-none uppercase text-[10px] tracking-widest font-bold" />
              <Textarea placeholder="MESSAGE DATA..." className="min-h-[180px] bg-white/5 border-white/10 focus:border-primary transition-all rounded-none uppercase text-[10px] tracking-widest font-bold" />
              <Button className="w-full bg-primary hover:bg-primary/90 text-white font-black h-16 uppercase tracking-[0.4em] rounded-none text-md">SEND SIGNAL</Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/10 relative overflow-hidden bg-background">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16">
          <div className="col-span-1 space-y-8">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center rotate-45">
                  <span className="text-white font-black text-lg -rotate-45">N</span>
               </div>
               <span className="text-2xl font-headline font-black tracking-tighter italic">NOVA ESPORTS</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs font-medium">
              Pushing the boundaries of competitive gaming since 2018. Join the revolution.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-primary">Navigation</h4>
            <ul className="space-y-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {navLinks.map((link) => (
                <li key={link.name}><a href={link.href} className="hover:text-primary transition-colors">{link.name}</a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-primary">Resources</h4>
            <ul className="space-y-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Apply Pro</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Media Kit</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Protocol</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-primary">Connect</h4>
            <div className="flex gap-6">
               <Youtube className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
               <Twitter className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
               <Instagram className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-white/10 text-[10px] text-muted-foreground tracking-[0.4em] uppercase flex flex-col md:flex-row justify-between items-center gap-6 font-black">
          <span>© 2024 NOVA ESPORTS OPERATIONS. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-8">
             <span className="cursor-pointer hover:text-white transition-colors">TERM_OF_USE</span>
             <span className="cursor-pointer hover:text-white transition-colors">SYSTEM_STATUS</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
