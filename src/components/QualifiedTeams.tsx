"use client"

import React from 'react'
import Image from 'next/image'
import { Shield, CheckCircle2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const qualifiedTeams = [
  { id: 1, name: "GODLIKE ESPORTS", region: "INDIA", rank: "INVITED", logo: "https://picsum.photos/seed/bgmi1/200/200" },
  { id: 2, name: "TEAM SOUL", region: "INDIA", rank: "INVITED", logo: "https://picsum.photos/seed/bgmi2/200/200" },
  { id: 3, name: "TEAM XSPARK", region: "INDIA", rank: "BGIS SEED", logo: "https://picsum.photos/seed/bgmi3/200/200" },
  { id: 4, name: "GLOBAL ESPORTS", region: "INDIA", rank: "QUALIFIED", logo: "https://picsum.photos/seed/bgmi4/200/200" },
  { id: 5, name: "TEAM 8BIT", region: "INDIA", rank: "QUALIFIED", logo: "https://picsum.photos/seed/bgmi5/200/200" },
  { id: 6, name: "RECKONING", region: "INDIA", rank: "WILD CARD", logo: "https://picsum.photos/seed/bgmi6/200/200" },
]

export const QualifiedTeams: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="heading-lg text-2xl uppercase">QUALIFIED <span className="text-primary">SQUADS</span></h3>
          <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">THE ELITE SIX FOR THE BGIS FINALS</p>
        </div>
        <Badge variant="outline" className="border-primary/50 text-primary px-4 py-1 italic font-black uppercase">FINALS 2024</Badge>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        {qualifiedTeams.map((team) => (
          <div key={team.id} className="glass-card p-6 rounded-2xl group hover:neon-border transition-all relative overflow-hidden">
            <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-100 transition-opacity">
               <CheckCircle2 className="text-primary w-5 h-5" />
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-white/10 bg-black/40">
                <Image 
                  src={team.logo} 
                  alt={team.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-headline font-black italic text-lg leading-tight uppercase">{team.name}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-tighter">{team.region}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
               <div className="flex items-center gap-1.5">
                  <Shield className="w-3 h-3 text-primary" />
                  <span className="text-[10px] font-bold tracking-widest text-primary uppercase">{team.rank}</span>
               </div>
               <span className="text-[9px] font-medium text-muted-foreground uppercase italic">CONFIRMED</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}