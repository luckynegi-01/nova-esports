"use client"

import React from 'react'
import { Trophy, Calendar, Target, Medal } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const pastEvents = [
  {
    id: 'e1',
    name: 'BGIS WEEKLY FINALS',
    date: 'OCT 12, 2024',
    winner: 'TEAM SOUL',
    mvp: 'SOUL_AMAN',
    prize: '₹5,00,000',
    map: 'ERANGEL'
  },
  {
    id: 'e2',
    name: 'TIER-1 ELITE SCRIMS',
    date: 'OCT 10, 2024',
    winner: 'GODLIKE',
    mvp: 'JONATHAN_OP',
    prize: '₹1,00,000',
    map: 'MIRAMAR'
  },
  {
    id: 'e3',
    name: 'BATTLEGROUNDS MASTER SERIES',
    date: 'OCT 05, 2024',
    winner: 'TEAM XSPARK',
    mvp: 'PUNKER_OP',
    prize: '₹10,00,000',
    map: 'SANHOK'
  }
]

export const PastEvents: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-headline font-black italic uppercase tracking-tight">OPERATIONAL HISTORY</h3>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Archived Battle Results & Accolades</p>
        </div>
        <Badge variant="outline" className="border-white/10 text-muted-foreground px-4 py-1 italic font-black uppercase">PAST 30 DAYS</Badge>
      </div>

      <div className="grid gap-6">
        {pastEvents.map((event) => (
          <div 
            key={event.id} 
            className="glass-card rounded-2xl p-8 border border-white/5 relative group hover:border-primary/30 transition-all overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -rotate-45 translate-x-16 -translate-y-16" />
            
            <div className="grid md:grid-cols-4 gap-8 items-center relative z-10">
              {/* Event Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Calendar size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{event.date}</span>
                </div>
                <h4 className="text-xl font-headline font-black italic uppercase group-hover:text-primary transition-colors">{event.name}</h4>
                <Badge variant="outline" className="rounded-none border-white/10 text-[8px] font-black uppercase">{event.map}</Badge>
              </div>

              {/* Champion */}
              <div className="space-y-2">
                <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">CHAMPION SQUAD</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
                    <Trophy className="text-primary w-5 h-5" />
                  </div>
                  <span className="text-lg font-headline font-black italic uppercase text-white">{event.winner}</span>
                </div>
              </div>

              {/* MVP */}
              <div className="space-y-2">
                <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">TACTICAL MVP</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center border border-secondary/30">
                    <Medal className="text-secondary w-5 h-5" />
                  </div>
                  <span className="text-lg font-headline font-black italic uppercase text-white">{event.mvp}</span>
                </div>
              </div>

              {/* Prize Pool */}
              <div className="text-right">
                <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest mb-1">TOTAL PURSE</p>
                <p className="text-2xl font-headline font-black italic text-primary">{event.prize}</p>
              </div>
            </div>
            
            {/* Decorative Link */}
            <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-end">
               <button className="text-[9px] font-black italic uppercase tracking-[0.3em] text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                 VIEW FULL STANDINGS <Target size={12} />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
