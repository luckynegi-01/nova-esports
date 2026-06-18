"use client"

import React from 'react'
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
  Activity
} from 'lucide-react'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { MatchStrategist } from '@/components/MatchStrategist'
import { GlitchLeaderboard } from '@/components/GlitchLeaderboard'

export default function Home() {
  const heroLeft = PlaceHolderImages.find(img => img.id === 'hero-soldier-left')
  const heroRight = PlaceHolderImages.find(img => img.id === 'hero-soldier-right')
  const aboutSoldier = PlaceHolderImages.find(img => img.id === 'about-soldier')

  return (
    <main className="relative min-h-screen bg-background">
      <CyberneticBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 border-b border-white/5 bg-background/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center glow-circle">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="text-xl font-headline font-bold tracking-tighter neon-text-primary">NOVA ESPORTS</span>
          </div>
          <div className="hidden lg:flex items-center gap-10 text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">
            <a href="#" className="hover:text-primary transition-colors">Home</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#events" className="hover:text-primary transition-colors">Events</a>
            <a href="#team" className="hover:text-primary transition-colors">Team</a>
            <a href="#gallery" className="hover:text-primary transition-colors">Gallery</a>
            <a href="#sponsors" className="hover:text-primary transition-colors">Sponsors</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest px-8 neon-breathe h-11">
            JOIN US
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Soldiers */}
        <div className="absolute inset-y-0 left-0 w-1/3 opacity-40 mix-blend-screen pointer-events-none hidden lg:block">
          <Image 
            src={heroLeft?.imageUrl || ''} 
            alt="Hero Left" 
            fill 
            className="object-cover object-left"
            data-ai-hint="esports soldier"
          />
        </div>
        <div className="absolute inset-y-0 right-0 w-1/3 opacity-40 mix-blend-screen pointer-events-none hidden lg:block">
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
               <div className="absolute inset-0 rounded-full border-t-4 border-primary animate-spin duration-[3000ms]" />
               <div className="w-40 h-40 md:w-56 md:h-56 bg-white/5 backdrop-blur-md rounded-full flex items-center justify-center">
                  <span className="text-6xl md:text-8xl font-headline font-black italic neon-text-primary">e</span>
               </div>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-headline font-black tracking-tighter mb-4 italic flex items-center justify-center gap-4">
            NOVA <span className="text-primary neon-text-primary">FORCE</span>
          </h1>
          <p className="text-sm md:text-lg font-bold tracking-[0.4em] text-muted-foreground uppercase mb-12">
            Innovate. Inspire. Impact.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <Button size="lg" className="bg-primary text-white h-14 px-12 rounded-none font-bold uppercase tracking-widest border border-primary hover:bg-transparent transition-all">
              EXPLORE
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-12 rounded-none font-bold uppercase tracking-widest border-white/20 bg-transparent hover:bg-white/10 transition-all">
              CONTACT US
            </Button>
          </div>
          
          <div className="mt-12 flex justify-center gap-6">
             <Youtube className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
             <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
             <Instagram className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative bg-black/40">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="text-primary font-bold uppercase tracking-widest text-sm">About Us</div>
            <h2 className="text-5xl md:text-6xl font-headline font-bold uppercase tracking-tighter neon-text-primary leading-tight">
              E-SPOT <br /> ORGANISATION
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-lg">
              E-Spot is more than just a team; it's a family. A platform for gamers to compete, create, and grow together. We believe in discipline, passion, and respect in the digital arena.
            </p>
            <Button className="bg-primary text-white px-10 h-12 uppercase font-bold tracking-widest">READ MORE</Button>
            
            <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Trophy className="w-5 h-5" />
                  <span className="text-3xl font-bold font-headline">50+</span>
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Tournaments</div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Users className="w-5 h-5" />
                  <span className="text-3xl font-bold font-headline">200+</span>
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Players</div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Globe className="w-5 h-5" />
                  <span className="text-3xl font-bold font-headline">15K+</span>
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Community</div>
              </div>
            </div>
          </div>
          <div className="relative h-[600px] rounded-2xl overflow-hidden neon-border">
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

      {/* Team Section */}
      <section id="team" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading"><Users className="text-primary" /> OUR TEAM</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group glass-card overflow-hidden p-2 transition-all hover:neon-border">
                <div className="relative h-72 rounded-lg overflow-hidden mb-6">
                  <Image 
                    src={PlaceHolderImages.find(img => img.id === `team-member-${i === 4 ? 1 : i}`)?.imageUrl || ''} 
                    alt={`Team Member ${i}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint="esports player"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-center p-4">
                  <div className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-1">
                    {i === 1 ? 'MANAGER' : i === 2 ? 'DIRECTOR' : i === 3 ? 'CO-DIRECTOR' : 'CO-DIRECTOR'}
                  </div>
                  <h3 className="text-xl font-headline font-bold uppercase mb-4">
                    {i === 1 ? 'Rohit Verma' : i === 2 ? 'Aman Singh' : i === 3 ? 'Neha Sharma' : 'Vikram Mehta'}
                  </h3>
                  <div className="flex justify-center gap-4">
                     <Twitter className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer" />
                     <Instagram className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button variant="outline" className="border-primary/40 text-primary hover:bg-primary/10 h-12 px-10 uppercase tracking-widest font-bold">VIEW ALL MEMBERS</Button>
          </div>
        </div>
      </section>

      {/* AI Strategist (Re-Integrated) */}
      <section className="bg-black/40">
        <MatchStrategist />
      </section>

      {/* Events Section */}
      <section id="events" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading"><Sword className="text-primary" /> OUR EVENTS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'DAILY SCRIMS', desc: 'Every Day', icon: Sword },
              { title: 'WEEKLY TOURNAMENT', desc: 'Every Sunday', icon: Target },
              { title: 'MONTHLY CHAMPIONSHIP', desc: 'Once a Month', icon: Trophy },
              { title: 'SPECIAL EVENTS', desc: 'Stay Tuned', icon: Star },
            ].map((event, i) => (
              <Card key={i} className="glass-card neon-border hover:bg-primary/5 transition-all text-center p-10 group">
                <CardContent className="p-0 space-y-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto group-hover:bg-primary transition-colors">
                    <event.icon className="w-8 h-8 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-headline font-black mb-2 tracking-widest uppercase">{event.title}</h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">{event.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button variant="outline" className="border-primary/40 text-primary hover:bg-primary/10 h-12 px-10 uppercase tracking-widest font-bold">VIEW ALL EVENTS</Button>
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="py-32 px-6 bg-black/40">
        <div className="max-w-7xl mx-auto">
           <GlitchLeaderboard />
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading"><Globe className="text-primary" /> GALLERY</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="md:col-span-1 h-[400px] relative rounded-xl overflow-hidden neon-border group">
                <Image src={PlaceHolderImages.find(img => img.id === 'gallery-1')?.imageUrl || ''} alt="Gallery 1" fill className="object-cover transition-transform group-hover:scale-110" data-ai-hint="esports tournament" />
             </div>
             <div className="md:col-span-2 h-[400px] relative rounded-xl overflow-hidden neon-border group">
                <Image src={PlaceHolderImages.find(img => img.id === 'gallery-2')?.imageUrl || ''} alt="Gallery 2" fill className="object-cover transition-transform group-hover:scale-110" data-ai-hint="gaming arena" />
             </div>
             <div className="md:col-span-2 h-[400px] relative rounded-xl overflow-hidden neon-border group">
                <Image src={PlaceHolderImages.find(img => img.id === 'gallery-3')?.imageUrl || ''} alt="Gallery 3" fill className="object-cover transition-transform group-hover:scale-110" data-ai-hint="esports player winning" />
             </div>
             <div className="md:col-span-1 h-[400px] relative rounded-xl overflow-hidden neon-border group flex items-center justify-center bg-primary/10">
                <div className="text-center">
                   <div className="text-6xl font-headline font-black italic mb-4 neon-text-primary">e</div>
                   <Button className="bg-primary hover:bg-primary/80 uppercase font-bold tracking-widest">EXPLORE GALLERY</Button>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section id="sponsors" className="py-32 px-6 bg-black/40">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading"><Award className="text-primary" /> OUR SPONSORS</h2>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-40 h-20 relative flex items-center justify-center glass-card border-none">
                 <Image 
                    src={`https://picsum.photos/seed/sponsor${i}/200/100`} 
                    alt={`Sponsor ${i}`} 
                    width={120} 
                    height={60} 
                    className="object-contain"
                    data-ai-hint="brand logo"
                  />
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Button variant="outline" className="border-primary/40 text-primary hover:bg-primary/10 h-10 px-8 uppercase tracking-widest text-[10px] font-bold">BECOME A SPONSOR</Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading"><Mail className="text-primary" /> CONTACT US</h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0"><Phone className="w-5 h-5" /></div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Call Us</div>
                  <div className="text-xl font-headline font-bold">+91 98765 43210</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0"><Mail className="w-5 h-5" /></div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Email Us</div>
                  <div className="text-xl font-headline font-bold">esport@nova.com</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0"><MapPin className="w-5 h-5" /></div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Visit Us</div>
                  <div className="text-xl font-headline font-bold">New Delhi, India</div>
                </div>
              </div>
              <div className="pt-8 flex gap-4">
                 <button className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary transition-colors"><Instagram className="w-5 h-5" /></button>
                 <button className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary transition-colors"><Activity className="w-5 h-5" /></button>
                 <button className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary transition-colors"><Youtube className="w-5 h-5" /></button>
              </div>
            </div>
            
            <form className="glass-card p-8 space-y-6 neon-border">
              <div className="grid sm:grid-cols-2 gap-6">
                 <Input placeholder="Your Name" className="bg-white/5 border-white/10 h-12 focus:border-primary transition-all" />
                 <Input placeholder="Email Address" className="bg-white/5 border-white/10 h-12 focus:border-primary transition-all" />
              </div>
              <Input placeholder="Subject" className="bg-white/5 border-white/10 h-12 focus:border-primary transition-all" />
              <Textarea placeholder="Message" className="min-h-[150px] bg-white/5 border-white/10 focus:border-primary transition-all" />
              <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12 uppercase tracking-[0.2em]">SEND MESSAGE</Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 relative overflow-hidden bg-black">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-1 space-y-6">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">N</span>
               </div>
               <span className="text-2xl font-headline font-bold tracking-tighter">NOVA ESPORTS</span>
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed max-w-xs">
              E-Spot Organisation. <br /> Innovate. Inspire. Impact.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-headline font-bold uppercase tracking-[0.2em] mb-6 text-primary">Quick Links</h4>
            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#events" className="hover:text-primary transition-colors">Events</a></li>
              <li><a href="#team" className="hover:text-primary transition-colors">Team</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs font-headline font-bold uppercase tracking-[0.2em] mb-6 text-primary">Support</h4>
            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Join Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-headline font-bold uppercase tracking-[0.2em] mb-6 text-primary">Community</h4>
            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Discord</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">YouTube</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-[10px] text-muted-foreground tracking-widest uppercase flex justify-between items-center">
          <span>© 2024 E-Spot Organisation. All Rights Reserved.</span>
          <div className="flex gap-4">
             <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"><ChevronRight className="w-4 h-4" /></div>
          </div>
        </div>
      </footer>
    </main>
  )
}