
"use client"

import React, { Suspense } from 'react'
import dynamic from 'next/dynamic'
import { Navbar } from '@/components/Navbar'
import { Hero3DLogo } from '@/components/Hero3DLogo'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import LogoImg from '@/Logo/Logo.jpeg'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Trophy, 
  Users, 
  ChevronDown, 
  ExternalLink,
  Zap,
  Instagram,
  Twitter,
  Youtube,
  Disc as Discord,
  Target,
  Sword,
  Shield
} from 'lucide-react'
import { CyberneticBackground } from '@/components/CyberneticBackground'
import Image from 'next/image'
import Link from 'next/link'

// Lazy load below-the-fold components
const MatchDashboard = dynamic(() => import('@/components/MatchDashboard').then(mod => ({ default: mod.MatchDashboard })), { ssr: false })
const QualifiedTeams = dynamic(() => import('@/components/QualifiedTeams').then(mod => ({ default: mod.QualifiedTeams })), { ssr: false })
const ScrimsGallery = dynamic(() => import('@/components/ScrimsGallery').then(mod => ({ default: mod.ScrimsGallery })), { ssr: false })
const ContactSection = dynamic(() => import('@/components/ContactSection').then(mod => ({ default: mod.ContactSection })), { ssr: false })

export default function Home() {
  const sponsors = {
    title: PlaceHolderImages.find(img => img.id === 'sponsor-krafton'),
    associates: [
      PlaceHolderImages.find(img => img.id === 'sponsor-iqoo'),
      PlaceHolderImages.find(img => img.id === 'sponsor-redbull'),
    ],
    partners: [
      PlaceHolderImages.find(img => img.id === 'sponsor-loco'),
      PlaceHolderImages.find(img => img.id === 'sponsor-youtube'),
    ]
  }

  // Using actual logo file instead of placeholder

  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <CyberneticBackground />
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-40 px-6 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col md:flex-row items-center gap-12 w-full max-w-7xl z-10">
          <div className="flex-1 text-center md:text-right">
             <h1 className="heading-xl text-white">NOVA</h1>
             <p className="text-[10px] tracking-[0.5em] text-primary mt-2 uppercase font-black">MOBILE INDIA</p>
          </div>
          <div className="flex-none scale-125">
             <Hero3DLogo />
          </div>
          <div className="flex-1 text-center md:text-left">
             <h1 className="heading-xl text-white">FORGE</h1>
             <p className="text-[10px] tracking-[0.5em] text-primary mt-2 uppercase font-black">PRO SERIES</p>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
           <p className="text-[12px] font-headline font-bold tracking-[0.6em] text-white/50 uppercase italic">INDIA'S BIGGEST ESPORTS ARENA</p>
           <ChevronDown className="animate-bounce text-primary w-8 h-8" />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section-container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-2">
              <Badge variant="outline" className="border-primary text-primary px-4 rounded-none italic font-black uppercase tracking-widest">THE ARENA</Badge>
              <h2 className="heading-lg">BEYOND THE <span className="text-primary">DROP ZONE</span></h2>
            </div>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Nova Forge Esports Pro Series is the pinnacle of tactical combat. We provide a professional platform for the finest Indian squads to transition from Tier-3 underdogs to Tier-1 legends. Experience the thrill of Erangel, the chaos of Pochinki, and the glory of the Winner Winner Chicken Dinner.
            </p>
            <Link href="/register">
              <Button variant="outline" className="rounded-none border-primary/50 hover:bg-primary transition-all px-8 py-6 italic font-black text-lg">ENLIST SQUAD</Button>
            </Link>
            
            <div className="grid grid-cols-3 gap-6 pt-8">
               <div className="glass-card p-8 rounded-2xl border-l-4 border-l-primary">
                  <Trophy className="text-primary mb-3 w-6 h-6" />
                  <div className="text-3xl font-headline font-black">BGIS</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Series 2024</div>
               </div>
               <div className="glass-card p-8 rounded-2xl border-l-4 border-l-primary">
                  <Target className="text-primary mb-3 w-6 h-6" />
                  <div className="text-3xl font-headline font-black">500+</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Verified Clans</div>
               </div>
               <div className="glass-card p-8 rounded-2xl border-l-4 border-l-primary">
                  <Users className="text-primary mb-3 w-6 h-6" />
                  <div className="text-3xl font-headline font-black">1M+</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Active Fans</div>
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
               data-ai-hint="bgmi character ghillie suit"
             />
          </div>
        </div>
      </section>

      {/* EVENTS SECTION */}
      <section id="events" className="section-container">
         <div className="mb-16 text-center">
            <Badge variant="outline" className="border-primary text-primary mb-6 italic font-black uppercase px-6 py-1">TOURNAMENT HUB</Badge>
            <h2 className="heading-lg">UPCOMING <span className="text-primary">SCRIMS & MAJORS</span></h2>
         </div>

         <div className="grid lg:grid-cols-3 gap-12 mb-24">
            <div className="lg:col-span-2">
               <MatchDashboard />
            </div>
            <div className="space-y-8">
               <div className="glass-card p-8 rounded-3xl border-t-2 border-primary/50">
                  <Zap className="text-primary w-8 h-8 mb-4 animate-pulse" />
                  <h4 className="text-xl font-headline font-black italic uppercase mb-2">TIER-1 SCRIMS</h4>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest leading-loose mb-6">Daily practice for the elite squads. Registration opens at 4:00 PM IST daily.</p>
                  <Link href="/register">
                    <Button className="w-full bg-primary hover:bg-primary/80 font-black italic tracking-widest uppercase py-6">BOOK SLOT</Button>
                  </Link>
               </div>
               <div className="glass-card p-8 rounded-3xl border-t-2 border-secondary/50">
                  <Sword className="text-secondary w-8 h-8 mb-4" />
                  <h4 className="text-xl font-headline font-black italic uppercase mb-2">BGIS POOL</h4>
                  <p className="text-3xl font-headline font-black text-white italic">₹2 CRORES</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">TOTAL PRIZE VALUATION</p>
               </div>
            </div>
         </div>
      </section>

      {/* TEAMS SECTION */}
      <section id="teams" className="section-container">
         <QualifiedTeams />
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="section-container bg-white/[0.02]">
         <ScrimsGallery />
      </section>

      {/* SPONSORS SECTION */}
      <section id="sponsors" className="section-container border-y border-white/5 bg-black/40">
        <div className="text-center mb-16">
          <Badge variant="outline" className="border-primary text-primary mb-4 italic font-black uppercase px-4 py-1">ALLIES</Badge>
          <h2 className="heading-lg text-4xl">OFFICIAL <span className="text-primary">PARTNERS</span></h2>
          <p className="text-[10px] text-muted-foreground uppercase tracking-[0.4em] mt-4">THE FORCES BEHIND THE BATTLEGROUNDS</p>
        </div>

        <div className="max-w-5xl mx-auto space-y-20">
          {/* Tier 1: Title Partner */}
          <div className="space-y-6">
            <p className="text-center text-[9px] font-black uppercase tracking-[0.5em] text-primary/60 italic">TITLE PARTNER</p>
            <div className="flex justify-center">
              <div className="glass-card p-12 rounded-[2rem] border-primary/20 hover:neon-border transition-all cursor-pointer group relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Image 
                  src={sponsors.title?.imageUrl || ''} 
                  alt="Title Sponsor" 
                  width={300} 
                  height={150} 
                  className="object-contain relative z-10 grayscale hover:grayscale-0 transition-all duration-500 scale-110"
                  data-ai-hint="official krafton logo"
                />
              </div>
            </div>
          </div>

          {/* Tier 2: Associate Partners */}
          <div className="space-y-6">
             <p className="text-center text-[9px] font-black uppercase tracking-[0.5em] text-muted-foreground italic">ASSOCIATE PARTNERS</p>
             <div className="flex flex-wrap items-center justify-center gap-8">
               {sponsors.associates.map((sponsor, i) => (
                 <div key={i} className="glass-card p-8 rounded-2xl border-white/5 hover:border-primary/30 transition-all cursor-pointer group">
                    <Image 
                      src={sponsor?.imageUrl || ''} 
                      alt="Associate Sponsor" 
                      width={200} 
                      height={100} 
                      className="object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                      data-ai-hint="company logo"
                    />
                 </div>
               ))}
             </div>
          </div>

          {/* Tier 3: Media & Tech Partners */}
          <div className="space-y-6">
             <p className="text-center text-[9px] font-black uppercase tracking-[0.5em] text-muted-foreground italic">BROADCAST & TECH PARTNERS</p>
             <div className="flex flex-wrap items-center justify-center gap-12 opacity-50 hover:opacity-100 transition-opacity">
               {sponsors.partners.map((sponsor, i) => (
                 <div key={i} className="cursor-pointer grayscale hover:grayscale-0 transition-all">
                    <Image 
                      src={sponsor?.imageUrl || ''} 
                      alt="Partner" 
                      width={150} 
                      height={75} 
                      className="object-contain"
                      data-ai-hint="media logo"
                    />
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <ContactSection />

      {/* FOOTER */}
      <footer className="py-20 px-6 border-t border-white/5 bg-black/50 backdrop-blur-sm">
         <div className="max-w-7xl mx-auto flex flex-col gap-16">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-xl border border-primary/30 overflow-hidden">
                     <Image src={LogoImg} alt="NF Logo" fill className="object-contain p-1" />
                  </div>
                  <div className="flex flex-col items-center md:items-start gap-1">
                    <p className="text-[12px] text-white tracking-[0.4em] font-black uppercase">NOVA FORGE ESPORTS</p>
                    <p className="text-[10px] text-muted-foreground tracking-[0.2em] font-medium uppercase">© 2024. KRAFTON INSPIRED.</p>
                  </div>
               </div>
               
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
                  MADE BY THE BATTLEGROUNDS ELITE <ExternalLink size={12} className="text-primary" />
               </p>
            </div>
            
            <div className="flex items-center justify-center pt-10 border-t border-white/5">
               <p className="text-[11px] text-muted-foreground tracking-[0.5em] font-black uppercase italic animate-pulse">
                  STRATEGIZE. SURVIVE. CONQUER.
               </p>
            </div>
         </div>
      </footer>
    </main>
  )
}
