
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
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
        {/* Centered Typography layout */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col md:flex-row items-center gap-12 w-full max-w-7xl">
          <div className="flex-1 text-center md:text-right">
             <h1 className="heading-xl text-white">NOVA</h1>
             <p className="text-[10px] tracking-[0.5em] text-muted-foreground mt-2 uppercase">Innovate. Inspire.</p>
          </div>
          <div className="flex-none">
             <Hero3DLogo />
          </div>
          <div className="flex-1 text-center md:text-left">
             <h1 className="heading-xl text-white">FORCE</h1>
             <p className="text-[10px] tracking-[0.5em] text-muted-foreground mt-2 uppercase">Impact. Lead.</p>
          </div>
        </div>

        {/* Soldier Silhouette Mockup in background */}
        <div className="relative z-10 mt-64 w-full max-w-5xl h-[300px] flex items-end justify-center gap-4">
           {[1, 2, 3, 4].map((i) => (
             <div key={i} className="relative w-40 h-64 grayscale contrast-125 opacity-30 hover:opacity-100 hover:grayscale-0 transition-all duration-500 cursor-pointer">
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
            <p className="text-muted-foreground leading-relaxed">
              E-Spot is more than just a team, it's a family. A platform for gamers to compete, create and grow together. We believe in discipline, passion and respect. Join the elite force where technology meets talent.
            </p>
            <Button variant="outline" className="rounded-none border-primary/50 hover:bg-primary transition-all px-8 italic font-black">READ MORE</Button>
            
            <div className="grid grid-cols-3 gap-4 pt-8">
               <div className="glass-card p-6 rounded-xl border-l-4 border-l-primary">
                  <Trophy className="text-primary mb-2 w-5 h-5" />
                  <div className="text-2xl font-headline font-black">50+</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Tournaments</div>
               </div>
               <div className="glass-card p-6 rounded-xl border-l-4 border-l-primary">
                  <Users className="text-primary mb-2 w-5 h-5" />
                  <div className="text-2xl font-headline font-black">200+</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Players</div>
               </div>
               <div className="glass-card p-6 rounded-xl border-l-4 border-l-primary">
                  <Globe className="text-primary mb-2 w-5 h-5" />
                  <div className="text-2xl font-headline font-black">15K+</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Community</div>
               </div>
            </div>
          </div>
          <div className="relative h-[500px] w-full group">
             <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full group-hover:scale-110 transition-transform duration-700" />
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
         <div className="mb-12">
            <Badge variant="outline" className="border-primary text-primary mb-4 italic font-black">OUR EVENTS</Badge>
            <h2 className="heading-lg">UPCOMING <span className="text-primary">BATTLES</span></h2>
         </div>
         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'DAILY SCRIMS', desc: 'Every Day', icon: Sword },
              { title: 'WEEKLY TOURNEY', desc: 'Every Sunday', icon: Target },
              { title: 'MONTHLY CHAMP', desc: 'Once a Month', icon: Medal },
              { title: 'SPECIAL EVENTS', desc: 'Stay Tuned', icon: Star }
            ].map((event, i) => (
              <div key={i} className="glass-card p-8 rounded-2xl text-center group hover:neon-border transition-all cursor-pointer">
                 <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-primary/30 transition-all">
                    <event.icon className="text-primary w-8 h-8" />
                 </div>
                 <h3 className="font-headline font-black uppercase tracking-tight mb-2 italic">{event.title}</h3>
                 <p className="text-xs text-muted-foreground uppercase tracking-widest">{event.desc}</p>
              </div>
            ))}
         </div>
      </section>

      {/* TEAM SECTION */}
      <section id="team" className="section-container">
         <div className="mb-12">
            <Badge variant="outline" className="border-primary text-primary mb-4 italic font-black">OUR TEAM</Badge>
            <h2 className="heading-lg">MEET THE <span className="text-primary">FORCE</span></h2>
         </div>
         <div className="grid md:grid-cols-4 gap-8">
            {[
              { name: 'Rohit Verma', role: 'MANAGER', img: 'team-member-1' },
              { name: 'Aman Singh', role: 'DIRECTOR', img: 'team-member-2' },
              { name: 'Neha Sharma', role: 'CO-DIRECTOR', img: 'team-member-3' },
              { name: 'Vikram Mehta', role: 'CO-DIRECTOR', img: 'team-member-1' }
            ].map((member, i) => (
              <div key={i} className="glass-card p-8 rounded-3xl text-center group hover:neon-border transition-all">
                 <div className="relative w-24 h-24 mx-auto mb-6">
                    <div className="absolute inset-0 bg-primary rounded-full blur-[10px] opacity-0 group-hover:opacity-40 transition-opacity" />
                    <Image 
                      src={PlaceHolderImages.find(img => img.id === member.img)?.imageUrl || ''}
                      alt={member.name}
                      fill
                      className="rounded-full object-cover border-4 border-primary/20 group-hover:border-primary transition-all"
                      data-ai-hint="esports player portrait"
                    />
                 </div>
                 <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em] mb-1">{member.role}</p>
                 <h3 className="font-headline font-black uppercase tracking-tight italic mb-4">{member.name}</h3>
                 <div className="flex items-center justify-center gap-4">
                    <Instagram size={14} className="text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
                    <Twitter size={14} className="text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
                 </div>
              </div>
            ))}
         </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="section-container">
         <div className="mb-12 text-center">
            <Badge variant="outline" className="border-primary text-primary mb-4 italic font-black">GALLERY</Badge>
            <h2 className="heading-lg">CAPTURE THE <span className="text-primary">GLORY</span></h2>
         </div>
         <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 1, 2, 3].map((id, i) => (
              <div key={i} className={cn(
                "relative overflow-hidden group h-64 glass-card rounded-2xl",
                i === 0 || i === 4 ? "md:col-span-2" : ""
              )}>
                 <Image 
                   src={PlaceHolderImages.find(img => img.id === `gallery-${id}`)?.imageUrl || ''}
                   alt="gallery"
                   fill
                   className="object-cover group-hover:scale-110 transition-transform duration-700"
                   data-ai-hint="esports event gallery"
                 />
                 <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
         </div>
      </section>

      {/* SPONSORS SECTION */}
      <section id="sponsors" className="section-container border-y border-white/5">
         <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
               <Badge variant="outline" className="border-primary text-primary mb-4 italic font-black">OUR SPONSORS</Badge>
               <h2 className="heading-lg mb-8">POWERED <span className="text-primary">BY</span></h2>
               <div className="grid grid-cols-2 gap-4">
                  {['sponsor-redbull', 'sponsor-monster', 'sponsor-redbull', 'sponsor-monster', 'sponsor-redbull', 'sponsor-monster'].map((s, i) => (
                    <div key={i} className="glass-card h-20 rounded-xl flex items-center justify-center p-4 hover:bg-white/5 transition-colors group">
                       <Image 
                         src={PlaceHolderImages.find(img => img.id === s)?.imageUrl || ''}
                         alt="sponsor"
                         width={100}
                         height={50}
                         className="object-contain grayscale group-hover:grayscale-0 transition-all opacity-40 group-hover:opacity-100"
                         data-ai-hint="esports sponsor logo"
                       />
                    </div>
                  ))}
               </div>
            </div>
            
            <div id="contact" className="lg:w-2/3">
               <div className="flex flex-col md:flex-row gap-12">
                  <div className="flex-1 space-y-8">
                     <h2 className="heading-lg">CONTACT <span className="text-primary">US</span></h2>
                     <div className="space-y-6">
                        <div className="flex items-center gap-4 group">
                           <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center group-hover:text-primary transition-colors">
                              <Phone size={18} />
                           </div>
                           <p className="font-headline font-bold text-sm tracking-widest">+91 98765 43210</p>
                        </div>
                        <div className="flex items-center gap-4 group">
                           <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center group-hover:text-primary transition-colors">
                              <Mail size={18} />
                           </div>
                           <p className="font-headline font-bold text-sm tracking-widest">espotorganisation@gmail.com</p>
                        </div>
                        <div className="flex items-center gap-4 group">
                           <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center group-hover:text-primary transition-colors">
                              <MapPin size={18} />
                           </div>
                           <p className="font-headline font-bold text-sm tracking-widest">New Delhi, India</p>
                        </div>
                     </div>
                  </div>
                  
                  <div className="flex-1">
                     <form className="space-y-4">
                        <input placeholder="Your Name" className="w-full h-12 bg-white/5 border border-white/10 rounded-none px-4 focus:border-primary outline-none transition-all italic font-headline text-white" />
                        <input placeholder="Email Address" className="w-full h-12 bg-white/5 border border-white/10 rounded-none px-4 focus:border-primary outline-none transition-all italic font-headline text-white" />
                        <textarea placeholder="Message" className="w-full min-h-[120px] bg-white/5 border border-white/10 rounded-none p-4 focus:border-primary outline-none transition-all italic font-headline text-white" />
                        <Button className="w-full h-12 rounded-none font-black italic tracking-widest">SEND MESSAGE</Button>
                     </form>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t border-white/5">
         <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
               <p className="text-[10px] text-muted-foreground tracking-[0.2em] font-black uppercase">© 2024 E-SPOT ORGANISATION. ALL RIGHTS RESERVED.</p>
               
               {/* Consolidated Social Media Icons */}
               <div className="flex items-center gap-4">
                  <a href="#" className="w-10 h-10 glass-card rounded-xl flex items-center justify-center hover:bg-primary/20 hover:text-primary hover:neon-border transition-all">
                     <Instagram size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 glass-card rounded-xl flex items-center justify-center hover:bg-primary/20 hover:text-primary hover:neon-border transition-all">
                     <Twitter size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 glass-card rounded-xl flex items-center justify-center hover:bg-primary/20 hover:text-primary hover:neon-border transition-all">
                     <Youtube size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 glass-card rounded-xl flex items-center justify-center hover:bg-primary/20 hover:text-primary hover:neon-border transition-all">
                     <Discord size={18} />
                  </a>
               </div>

               <p className="text-[10px] text-muted-foreground tracking-[0.2em] font-black uppercase flex items-center gap-2">
                  DESIGNED FOR LEGENDS <ExternalLink size={10} />
               </p>
            </div>
            
            <div className="flex items-center justify-center pt-8 border-t border-white/5">
               <p className="text-[10px] text-muted-foreground tracking-[0.3em] font-black uppercase italic">INNOVATE. INSPIRE. IMPACT.</p>
            </div>
         </div>
      </footer>
    </main>
  )
}
