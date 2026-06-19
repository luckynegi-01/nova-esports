"use client"

import React from 'react'
import { Navbar } from '@/components/Navbar'
import { CyberneticBackground } from '@/components/CyberneticBackground'
import { LiveStream } from '@/components/LiveStream'
import { PastEvents } from '@/components/PastEvents'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Zap, Shield, Target, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function ScrimsPage() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <CyberneticBackground />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-6">
           <Badge variant="outline" className="border-primary text-primary px-6 py-1 italic font-black uppercase tracking-widest mb-4">TACTICAL OPS CENTER</Badge>
           <h1 className="heading-xl text-white">SCRIM <span className="text-primary">HUB</span></h1>
           <p className="text-muted-foreground uppercase text-[12px] tracking-[0.5em] font-medium max-w-2xl mx-auto leading-relaxed">
             Watch India's elite squads collide in real-time. Join the daily T1 scrims and rise through the ranks of the BGMI Pro Series.
           </p>
        </div>
      </section>

      {/* Live Stream Section */}
      <section className="section-container">
        <div className="mb-12">
           <h2 className="heading-lg text-3xl">LIVE <span className="text-primary">TRANSMISSION</span></h2>
           <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black mt-2 italic">ENCRYPTED TACTICAL FEED • POCHINKI DROPS</p>
        </div>
        <LiveStream />
      </section>

      {/* Stats & Call to Action */}
      <section className="section-container">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-card p-10 rounded-[2.5rem] border-t-4 border-t-primary text-center group hover:bg-primary/5 transition-all">
            <Zap className="text-primary w-10 h-10 mx-auto mb-6 group-hover:scale-110 transition-transform" />
            <h4 className="text-2xl font-headline font-black italic uppercase mb-2">DAILY SCRIMS</h4>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Registration opens at 4PM IST daily. Only verified squads permitted.</p>
          </div>
          <div className="glass-card p-10 rounded-[2.5rem] border-t-4 border-t-secondary text-center group hover:bg-secondary/5 transition-all">
            <Shield className="text-secondary w-10 h-10 mx-auto mb-6 group-hover:scale-110 transition-transform" />
            <h4 className="text-2xl font-headline font-black italic uppercase mb-2">T1 VERIFICATION</h4>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Submit your tournament achievements to get the Tier-1 badge.</p>
          </div>
          <div className="glass-card p-10 rounded-[2.5rem] border-t-4 border-t-accent text-center group hover:bg-accent/5 transition-all">
            <Target className="text-accent w-10 h-10 mx-auto mb-6 group-hover:scale-110 transition-transform" />
            <h4 className="text-2xl font-headline font-black italic uppercase mb-2">JOIN SQUAD</h4>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Looking for a clan? Check out our recruitment board on Discord.</p>
          </div>
        </div>
      </section>

      {/* Past Events Section */}
      <section className="section-container bg-white/[0.02] border-y border-white/5">
        <PastEvents />
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto glass-card rounded-[3rem] p-16 text-center border-primary/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 blur-[100px]" />
          <h2 className="heading-lg mb-8 relative z-10">READY FOR <span className="text-primary">DROP?</span></h2>
          <p className="text-muted-foreground text-lg mb-12 relative z-10 max-w-xl mx-auto">
            Your journey to the BGIS finals starts here. Register your squad for the upcoming open qualifiers and write your legend.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
            <Link href="/register">
              <Button className="w-full sm:w-auto h-16 bg-primary hover:bg-primary/80 text-black font-black italic uppercase tracking-widest px-12 rounded-xl text-lg">
                REGISTER NOW
              </Button>
            </Link>
            <Link href="https://discord.gg/bgmiproseries" target="_blank">
              <Button variant="outline" className="w-full sm:w-auto h-16 border-white/10 text-white font-black italic uppercase tracking-widest px-12 rounded-xl text-lg group">
                JOIN DISCORD <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 text-center">
         <p className="text-[11px] text-muted-foreground tracking-[0.5em] font-black uppercase italic animate-pulse">
            BATTLEGROUNDS MOBILE INDIA • PRO SERIES • SCRIM HUB
         </p>
      </footer>
    </main>
  )
}
