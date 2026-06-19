"use client"

import React from 'react'
import Image from 'next/image'
import { Radio, Clock, Target, Map as MapIcon, Shield, Zap } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { PlaceHolderImages } from '@/lib/placeholder-images'

const matches = [
  {
    id: 'm1',
    league: 'BGIS: SERIES 2024',
    teamA: 'GODLIKE',
    teamB: 'TEAM SOUL',
    score: '12 - 8',
    status: 'LIVE',
    map: 'ERANGEL',
    location: 'POCHINKI',
    time: 'MATCH 3'
  },
  {
    id: 'm2',
    league: 'TIER-1 DAILY SCRIMS',
    teamA: 'TEAM XSPARK',
    teamB: '8BIT',
    score: '0 - 0',
    status: 'UPCOMING',
    map: 'ERANGEL',
    location: 'MILITARY BASE',
    time: 'TODAY 21:00 IST'
  },
  {
    id: 'm3',
    league: 'BMPS: PRO SERIES',
    teamA: 'GLOBAL ESPORTS',
    teamB: 'RECKONING',
    score: '1 - 1',
    status: 'LIVE',
    map: 'MIRAMAR',
    location: 'PECADO',
    time: 'MATCH 1'
  }
]

export const MatchDashboard: React.FC = () => {
  const mapImage = PlaceHolderImages.find(img => img.id === 'erangel-tactical-map')?.imageUrl || ''

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
            <Target className="text-primary w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-2xl font-headline font-black italic uppercase tracking-tight">BATTLE CONTROL</h3>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Live Tactical Intelligence Feed</p>
          </div>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-1.5 rounded-none text-[10px] font-black bg-primary text-black italic uppercase tracking-widest">LIVE DATA</button>
            <button className="px-4 py-1.5 rounded-none text-[10px] font-black border border-white/10 text-muted-foreground hover:border-primary/50 transition-all italic uppercase tracking-widest">ARCHIVES</button>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Tactical Map View */}
        <div className="lg:col-span-3">
          <div className="glass-card rounded-[2rem] overflow-hidden border-white/5 relative aspect-[16/10] group">
            <Image 
              src={mapImage}
              alt="Erangel Tactical Map"
              fill
              className="object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700"
              data-ai-hint="erangel map tactical"
            />
            
            {/* Map Overlay Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:40px_40px] pointer-events-none" />
            
            {/* Hotzone Markers */}
            <div className="absolute top-[40%] left-[45%] group/pin">
               <div className="w-4 h-4 bg-red-500 rounded-full animate-ping absolute inset-0" />
               <div className="w-4 h-4 bg-red-600 rounded-full border-2 border-white relative z-10 shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
               <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md px-3 py-1 border border-white/10 rounded-md whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity">
                  <p className="text-[8px] font-black text-white italic uppercase">LIVE: POCHINKI CLASH</p>
               </div>
            </div>

            <div className="absolute top-[75%] left-[60%] group/pin">
               <div className="w-3 h-3 bg-primary rounded-full animate-pulse absolute inset-0" />
               <div className="w-3 h-3 bg-primary rounded-full border-2 border-white relative z-10" />
               <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md px-3 py-1 border border-white/10 rounded-md whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity">
                  <p className="text-[8px] font-black text-white italic uppercase">UPCOMING: MILITARY DROP</p>
               </div>
            </div>

            {/* Map Controls UI */}
            <div className="absolute bottom-6 left-6 flex items-center gap-4">
               <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-3 border-l-4 border-l-primary">
                  <MapIcon className="text-primary w-4 h-4" />
                  <span className="text-[10px] font-black italic uppercase tracking-widest">MAP: ERANGEL</span>
               </div>
               <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-3 border-l-4 border-l-secondary">
                  <Shield className="text-secondary w-4 h-4" />
                  <span className="text-[10px] font-black italic uppercase tracking-widest">ZONE: PHASE 4</span>
               </div>
            </div>

            <div className="absolute top-6 right-6">
               <Badge className="bg-red-500 text-white border-none rounded-none px-4 py-1 animate-pulse font-black italic tracking-widest">RECOGNITION ACTIVE</Badge>
            </div>
          </div>
        </div>

        {/* Match Feed */}
        <div className="lg:col-span-2 space-y-4">
          {matches.map((match) => (
            <div 
              key={match.id} 
              className="glass-card rounded-2xl p-6 border-white/5 relative group cursor-pointer hover:neon-border transition-all overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 -rotate-45 translate-x-12 -translate-y-12" />
              
              <div className="flex items-center justify-between mb-4 relative z-10">
                <span className="text-[9px] font-black tracking-[0.2em] text-primary uppercase">{match.league}</span>
                {match.status === 'LIVE' ? (
                  <div className="flex items-center gap-2">
                    <Zap className="w-3 h-3 text-red-500 animate-pulse" />
                    <span className="text-[9px] font-black text-red-500 uppercase">ACTIVE BATTLE</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-[9px] font-black text-muted-foreground uppercase">{match.time}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 relative z-10">
                <div className="text-center">
                  <div className="text-sm font-headline font-black italic text-white group-hover:text-primary transition-colors">{match.teamA}</div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="text-2xl font-mono font-black italic text-white">
                    {match.status === 'LIVE' ? match.score : 'VS'}
                  </div>
                  <div className="text-[8px] text-muted-foreground font-black uppercase tracking-widest mt-1">
                    {match.location}
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-sm font-headline font-black italic text-white group-hover:text-primary transition-colors">{match.teamB}</div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between relative z-10">
                 <div className="flex items-center gap-2">
                    <Badge variant="outline" className="rounded-none border-white/10 text-[8px] font-black uppercase py-0 group-hover:border-primary/50 transition-colors">{match.map}</Badge>
                 </div>
                 <button className="flex items-center gap-2 text-[9px] font-black tracking-widest uppercase text-muted-foreground group-hover:text-primary transition-colors">
                    {match.status === 'LIVE' ? <><Radio className="w-3 h-3" /> INTEL FEED</> : 'PRE-MATCH'}
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
