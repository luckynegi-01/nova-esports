
"use client"

import React from 'react'
import Image from 'next/image'
import { Navbar } from '@/components/Navbar'
import { Hero3DLogo } from '@/components/Hero3DLogo'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { 
  Trophy, 
  Users, 
  Globe, 
  ChevronDown, 
  Sword, 
  Target, 
  Medal, 
  Star,
  Instagram,
  Twitter,
  Youtube,
  Disc as Discord,
  Mail,
  Phone,
  MapPin,
  ExternalLink
} from 'lucide-react'
import { CyberneticBackground } from '@/components/CyberneticBackground'

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <CyberneticBackground />
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-32 px-6 overflow-hidden">
        {/* Centered Typography layout */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col md:flex-row items-center gap-12 w-full max-w-7xl z-10">
          <div className="flex-1 text-center md:text-right">
             <h1 className="heading-xl text-white">NOVA</h1>
             <p className="text-[10px] tracking-[0.5em] text-muted-foreground mt-2 uppercase">Innovate. Inspire.</p>
          </div>
          <div className="flex-none scale-110">
             <Hero3DLogo />
          </div>
          <div className="flex-1 text-center md:text-left">
             <h1 className="heading-xl text-white">FORCE</h1>
             <p className="text-[10px] tracking-[0.5em] text-muted-foreground mt-2 uppercase">Impact. Lead.</p>
          </div>
        </div>

        {/* Soldier Silhouette Mockup in background */}
        <div className="relative z-0 mt-80 w-full max-w-5xl h-[300px] flex items-end justify-center gap-4">
           {[1, 2, 3, 4].map((i) => (
             <div key={i} className="relative w-40 h-64 grayscale contrast-125 opacity-20 hover:opacity-100 hover:grayscale-0 transition-all duration-500 cursor-pointer">
                <Image 
                  src={PlaceHolderImages.find(img => img.id === 'about-soldier')?.imageUrl || ''}
                  alt="character"
                  fill
                  className="object-contain object-bottom"
                  data-ai-hint="esports soldier silhouette"
                />
             </div>
           ))}
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
           <p className="text-[10px] font-headline font-bold tracking-[0.5em] text-muted-foreground uppercase italic">E-Spot Organisation</p>
           <ChevronDown className="animate-bounce text-primary" />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section-container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-2">
              <Badge variant="outline" className="border-primary text-primary px-4 rounded-none italic font-black uppercase tracking-widest">ABOUT US</Badge>
              <h2 className="heading-lg">E-Spot <span className="text-primary">Organisation</span></h2>
            </div>
            <p className="text-muted-foreground leading-relaxed text-lg">
              E-Spot is more than just a team, it's a family. A platform for gamers to compete, create and grow together. We believe in discipline, passion and respect. Join the elite force where technology meets talent.
            </p>
            <Button variant="outline" className="rounded-none border-primary/50 hover:bg-primary transition-all px-8 py-6 italic font-black text-lg">READ MORE</Button>
            
            <div className="grid grid-cols-3 gap-6 pt-8">
               <div className="glass-card p-8 rounded-2xl border-l-4 border-l-primary">
                  <Trophy className="text-primary mb-3 w-6 h-6" />
                  <div className="text-3xl font-headline font-black">50+</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Tournaments</div>
               </div>
               <div className="glass-card p-8 rounded-2xl border-l-4 border-l-primary">
                  <Users className="text-primary mb-3 w-6 h-6" />
                  <div className="text-3xl font-headline font-black">200+</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Players</div>
               </div>
               <div className="glass-card p-8 rounded-2xl border-l-4 border-l-primary">
                  <Globe className="text-primary mb-3 w-6 h-6" />
                  <div className="text-3xl font-headline font-black">15K+</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Community</div>
               </div>
            </div>
          </div>
          <div className="relative h-[600px] w-full group">
             <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full group-hover:scale-110 transition-transform duration-700" />
             <Image 
               src={PlaceHolderImages.find(img => img.id === 'about-soldier')?.imageUrl || ''}
               alt="about-us"
               fill
               className="object-contain relative z-10"
               data-ai-hint="esports warrior portrait"
             />
          </div>
        </div>
      </section>

      {/* EVENTS SECTION */}
      <section id="events" className="section-container">
         <div className="mb-16 text-center">
            <Badge variant="outline" className="border-primary text-primary mb-6 italic font-black uppercase px-6 py-1">OUR EVENTS</Badge>
            <h2 className="heading-lg text-5xl">UPCOMING <span className="text-primary">BATTLES</span></h2>
         </div>
         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'DAILY SCRIMS', desc: 'Every Day', icon: Sword },
              { title: 'WEEKLY TOURNEY', desc: 'Every Sunday', icon: Target },
              { title: 'MONTHLY CHAMP', desc: 'Once a Month', icon: Medal },
              { title: 'SPECIAL EVENTS', desc: 'Stay Tuned', icon: Star }
            ].map((event, i) => (
              <div key={i} className="glass-card p-10 rounded-3xl text-center group hover:neon-border transition-all cursor-pointer">
                 <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:bg-primary/30 transition-all">
                    <event.icon className="text-primary w-10 h-10" />
                 </div>
                 <h3 className="text-xl font-headline font-black uppercase tracking-tight mb-3 italic">{event.title}</h3>
                 <p className="text-xs text-muted-foreground uppercase tracking-widest">{event.desc}</p>
              </div>
            ))}
         </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 px-6 border-t border-white/5 bg-black/50 backdrop-blur-sm">
         <div className="max-w-7xl mx-auto flex flex-col gap-16">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="flex flex-col items-center md:items-start gap-2">
                  <p className="text-[12px] text-white tracking-[0.4em] font-black uppercase">E-SPOT ORGANISATION</p>
                  <p className="text-[10px] text-muted-foreground tracking-[0.2em] font-medium uppercase">© 2024. ALL RIGHTS RESERVED.</p>
               </div>
               
               {/* Consolidated Social Media Icons */}
               <div className="flex items-center gap-6">
                  <a href="#" className="w-12 h-12 glass-card rounded-2xl flex items-center justify-center hover:bg-primary/20 hover:text-primary hover:neon-border transition-all group">
                     <Instagram size={24} className="group-hover:scale-110 transition-transform" />
                  </a>
                  <a href="#" className="w-12 h-12 glass-card rounded-2xl flex items-center justify-center hover:bg-primary/20 hover:text-primary hover:neon-border transition-all group">
                     <Twitter size={24} className="group-hover:scale-110 transition-transform" />
                  </a>
                  <a href="#" className="w-12 h-12 glass-card rounded-2xl flex items-center justify-center hover:bg-primary/20 hover:text-primary hover:neon-border transition-all group">
                     <Youtube size={24} className="group-hover:scale-110 transition-transform" />
                  </a>
                  <a href="#" className="w-12 h-12 glass-card rounded-2xl flex items-center justify-center hover:bg-primary/20 hover:text-primary hover:neon-border transition-all group">
                     <Discord size={24} className="group-hover:scale-110 transition-transform" />
                  </a>
               </div>

               <p className="text-[10px] text-muted-foreground tracking-[0.3em] font-black uppercase flex items-center gap-3">
                  DESIGNED FOR LEGENDS <ExternalLink size={12} className="text-primary" />
               </p>
            </div>
            
            <div className="flex items-center justify-center pt-10 border-t border-white/5">
               <p className="text-[11px] text-muted-foreground tracking-[0.5em] font-black uppercase italic animate-pulse">
                  INNOVATE. INSPIRE. IMPACT.
               </p>
            </div>
         </div>
      </footer>
    </main>
  )
}
