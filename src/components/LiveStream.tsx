"use client"

import React from 'react'
import { Play, Users, MessageSquare, Shield, Share2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export const LiveStream: React.FC = () => {
  return (
    <div className="grid lg:grid-cols-4 gap-6">
      {/* Video Player */}
      <div className="lg:col-span-3">
        <div className="relative aspect-video rounded-3xl overflow-hidden glass-card border border-primary/20 group">
          {/* Simulated Player UI */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary flex items-center justify-center backdrop-blur-sm cursor-pointer hover:scale-110 transition-transform">
              <Play className="text-primary fill-primary ml-2 w-8 h-8" />
            </div>
          </div>
          
          <img 
            src="https://picsum.photos/seed/bgmilive/1200/675" 
            alt="Live Stream Thumbnail"
            className="w-full h-full object-cover opacity-80"
          />

          {/* Live Badge Overlay */}
          <div className="absolute top-6 left-6 flex items-center gap-3 z-20">
            <Badge className="bg-red-600 hover:bg-red-700 text-white border-none rounded-none px-4 py-1 animate-pulse font-black italic tracking-widest">
              LIVE
            </Badge>
            <div className="glass-card px-3 py-1 rounded-none flex items-center gap-2 border-l-2 border-primary">
              <Users className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-black italic uppercase tracking-widest">12.4K WATCHING</span>
            </div>
          </div>

          {/* Player Controls Bar */}
          <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/80 to-transparent p-6 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span className="text-[10px] font-black italic uppercase tracking-[0.2em]">BGIS 2024: FINALS DAY 2</span>
            </div>
            <div className="flex items-center gap-4">
               <Share2 className="w-4 h-4 text-white/50 hover:text-primary cursor-pointer transition-colors" />
               <Shield className="w-4 h-4 text-white/50 hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
        
        {/* Stream Meta */}
        <div className="mt-6 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-primary/50 overflow-hidden">
               <img src="https://picsum.photos/seed/bgmi-ch/200/200" alt="Channel" />
            </div>
            <div>
              <h3 className="text-xl font-headline font-black italic uppercase tracking-tight">BGMI PRO SERIES OFFICIAL</h3>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mt-0.5">Official Stream for National Scrims & Majors</p>
            </div>
          </div>
          <button className="bg-primary hover:bg-primary/80 text-black px-8 py-3 rounded-none font-black italic uppercase tracking-widest text-xs transition-all">
            SUPPORT CAUSE
          </button>
        </div>
      </div>

      {/* Live Chat Simulation */}
      <div className="lg:col-span-1 hidden lg:flex flex-col h-[500px] glass-card rounded-3xl border border-white/5 overflow-hidden">
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-black uppercase tracking-widest italic">INTEL FEED</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {[
            { user: 'CYBER_WOLF', msg: 'GODLIKE ROTATION IS INSANE!', color: 'text-primary' },
            { user: 'NEON_SOUL', msg: 'Team XSpark is holding Pochinki hard.', color: 'text-white' },
            { user: 'MOTAL_OP', msg: 'That sniper shot was wild! 🎯', color: 'text-primary' },
            { user: 'BGMI_FAN_12', msg: 'Where is Team Soul landing?', color: 'text-white' },
            { user: 'TACTICAL_REX', msg: 'Pochinki drop confirmed!', color: 'text-secondary' },
          ].map((chat, i) => (
            <div key={i} className="text-[11px] leading-relaxed">
              <span className={cn("font-black italic uppercase mr-2", chat.color)}>{chat.user}:</span>
              <span className="text-muted-foreground">{chat.msg}</span>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-white/5">
          <input 
            placeholder="SEND INTEL..." 
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-[10px] italic font-black uppercase tracking-widest focus:border-primary outline-none transition-all"
          />
        </div>
      </div>
    </div>
  )
}
