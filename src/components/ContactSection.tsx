
"use client"

import React, { useState } from 'react'
import { Send, Mail, MessageSquare, MapPin, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'

export const ContactSection: React.FC = () => {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "SIGNAL TRANSMITTED",
        description: "Your message has been encrypted and sent to Nova Force HQ.",
      })
      const form = e.target as HTMLFormElement
      form.reset()
    }, 1500)
  }

  return (
    <section id="contact" className="section-container relative">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <div className="space-y-2">
            <Badge variant="outline" className="border-primary text-primary px-4 py-1 italic font-black uppercase tracking-widest">HQ COMMS</Badge>
            <h2 className="heading-lg text-5xl">ESTABLISH <span className="text-primary">CONTACT</span></h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
              Ready to join the elite? Whether you're a player looking for a team or a partner looking to collaborate, our channels are open.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="glass-card p-6 rounded-2xl flex items-center gap-6 border-l-4 border-l-primary group hover:bg-primary/5 transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1">Electronic Mail</p>
                <p className="text-xl font-headline font-bold italic uppercase">HQ@NOVAFORCE.GG</p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-center gap-6 border-l-4 border-l-secondary group hover:bg-secondary/5 transition-all">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                <MessageSquare size={24} />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1">Direct Comms</p>
                <p className="text-xl font-headline font-bold italic uppercase">DISCORD.GG/NOVAFORCE</p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-center gap-6 border-l-4 border-l-accent group hover:bg-accent/5 transition-all">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1">Base of Operations</p>
                <p className="text-xl font-headline font-bold italic uppercase">GLOBAL • DECENTRALIZED</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-8 md:p-12 rounded-[2rem] border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Send size={120} className="rotate-12" />
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground ml-1">Agent Name</label>
                <Input 
                  placeholder="IDENTIFY YOURSELF" 
                  className="bg-black/40 border-white/10 focus:border-primary h-14 rounded-xl font-headline italic"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground ml-1">Comm Channel (Email)</label>
                <Input 
                  type="email"
                  placeholder="EMAIL@DOMAIN.COM" 
                  className="bg-black/40 border-white/10 focus:border-primary h-14 rounded-xl font-headline italic"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground ml-1">Subject</label>
              <Input 
                placeholder="RECRUITMENT / SPONSORSHIP / OTHER" 
                className="bg-black/40 border-white/10 focus:border-primary h-14 rounded-xl font-headline italic"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground ml-1">Transmission Data</label>
              <Textarea 
                placeholder="ENTER YOUR MESSAGE..." 
                className="bg-black/40 border-white/10 focus:border-primary min-h-[150px] rounded-xl font-headline italic resize-none"
                required
              />
            </div>

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/80 h-16 rounded-xl font-headline font-black italic text-lg uppercase tracking-widest group transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  TRANSMITTING...
                </>
              ) : (
                <>
                  ESTABLISH LINK
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
