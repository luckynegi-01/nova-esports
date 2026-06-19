
"use client"

import React, { useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { CyberneticBackground } from '@/components/CyberneticBackground'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { User, Mail, Gamepad2, Disc as Discord, Loader2, CheckCircle2, ArrowLeft } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import Link from 'next/link'

export default function RegisterPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API registration
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      toast({
        title: "REGISTRATION SUCCESSFUL",
        description: "Welcome to Nova Force. Check your comms for the briefing.",
      })
    }, 2000)
  }

  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <CyberneticBackground />
      <Navbar />

      <section className="pt-40 pb-20 px-6 flex flex-col items-center justify-center">
        <div className="max-w-2xl w-full">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-black uppercase tracking-widest">BACK TO BASE</span>
          </Link>

          {!submitted ? (
            <Card className="glass-card border-white/5 rounded-[2rem] overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
              
              <CardHeader className="text-center space-y-4 pt-12 pb-8">
                <Badge variant="outline" className="mx-auto border-primary text-primary px-6 py-1 italic font-black uppercase tracking-widest">JOIN THE ELITE</Badge>
                <CardTitle className="heading-lg text-5xl">AGENT <span className="text-primary">ENLISTMENT</span></CardTitle>
                <p className="text-muted-foreground uppercase text-[10px] tracking-[0.4em] font-medium">Complete your profile to join the Nova Force ecosystem</p>
              </CardHeader>

              <CardContent className="px-8 md:px-12 pb-16">
                <form onSubmit={handleRegister} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground ml-1">Agent Handle</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                        <Input 
                          placeholder="BATTLE_TAG_01" 
                          className="bg-black/40 border-white/10 focus:border-primary h-14 rounded-xl pl-12 font-headline italic"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground ml-1">Comm Channel (Email)</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                        <Input 
                          type="email"
                          placeholder="EMAIL@HQ.GG" 
                          className="bg-black/40 border-white/10 focus:border-primary h-14 rounded-xl pl-12 font-headline italic"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground ml-1">Primary Specialization</label>
                      <div className="relative">
                        <Gamepad2 className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                        <Input 
                          placeholder="VALORANT / CS2 / DOTA" 
                          className="bg-black/40 border-white/10 focus:border-primary h-14 rounded-xl pl-12 font-headline italic"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground ml-1">Discord ID</label>
                      <div className="relative">
                        <Discord className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                        <Input 
                          placeholder="AGENT#1234" 
                          className="bg-black/40 border-white/10 focus:border-primary h-14 rounded-xl pl-12 font-headline italic"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6">
                    <Button 
                      disabled={loading}
                      className="w-full h-16 bg-primary hover:bg-primary/80 font-headline font-black italic text-xl uppercase tracking-[0.2em] rounded-xl transition-all shadow-[0_0_30px_rgba(168,85,247,0.3)]"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                          PROCESSING DATA...
                        </>
                      ) : (
                        "INITIATE ENLISTMENT"
                      )}
                    </Button>
                  </div>
                  
                  <p className="text-center text-[9px] text-muted-foreground uppercase tracking-widest leading-loose max-w-sm mx-auto">
                    By enlisting, you agree to the tactical protocols and code of conduct of the Nova Force organization.
                  </p>
                </form>
              </CardContent>
            </Card>
          ) : (
            <Card className="glass-card border-primary/30 rounded-[2rem] p-12 text-center space-y-8 animate-in zoom-in-95 duration-500">
              <div className="w-24 h-24 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="text-primary w-12 h-12" />
              </div>
              <div className="space-y-4">
                <h2 className="heading-lg text-4xl">ENLISTMENT <span className="text-primary">CONFIRMED</span></h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Your profile has been encrypted and stored in our secure database. A recruitment officer will contact you shortly via Discord.
                </p>
              </div>
              <Link href="/" className="block">
                <Button className="w-full h-14 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-black italic tracking-widest rounded-xl">
                  RETURN TO HOME
                </Button>
              </Link>
            </Card>
          )}
        </div>
      </section>

      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[11px] text-muted-foreground tracking-[0.5em] font-black uppercase italic animate-pulse">
            NOVA FORCE • EST. 2024 • GLOBAL ELITE
          </p>
        </div>
      </footer>
    </main>
  )
}
