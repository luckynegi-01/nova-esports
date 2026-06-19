"use client"

import React from 'react'
import { Calendar, PlayCircle, Radio, Clock, Target } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const matches = [
  {
    id: 'm1',
    league: 'BGIS: SERIES 2024',
    teamA: 'GODLIKE',
    teamB: 'TEAM SOUL',
    score: '12 - 8',
    status: 'LIVE',
    time: 'ERANGEL / MATCH 3'
  },
  {
    id: 'm2',
    league: 'TIER-1 DAILY SCRIMS',
    teamA: 'TEAM XSPARK',
    teamB: '8BIT',
    score: '0 - 0',
    status: 'UPCOMING',
    time: 'TODAY 21:00 IST'
  },
  {
    id: 'm3',
    league: 'BMPS: PRO SERIES',
    teamA: 'GLOBAL ESPORTS',
    teamB: 'RECKONING',
    score: '1 - 1',
    status: 'LIVE',
    time: 'MIRAMAR / MATCH 1'
  }
]

export const MatchDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-headline font-bold flex items-center gap-2">
          <Target className="text-primary w-5 h-5" />
          BATTLE CONTROL
        </h3>
        <div className="flex gap-2">
            <button className="px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary border border-primary/30 uppercase">ALL</button>
            <button className="px-3 py-1 rounded-full text-xs font-bold bg-white/5 text-muted-foreground border border-white/10 hover:border-primary/50 transition-all uppercase">LIVE</button>
        </div>
      </div>

      <div className="grid gap-4">
        {matches.map((match) => (
          <div 
            key={match.id} 
            className="glass-card rounded-xl p-5 border-white/5 relative group cursor-pointer hover:neon-border transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{match.league}</span>
              {match.status === 'LIVE' ? (
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  <span className="text-[10px] font-bold text-red-500">LIVE CAST</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">{match.time}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 mx-auto mb-2 flex items-center justify-center">
                    <span className="text-sm font-bold text-white">{match.teamA.charAt(0)}</span>
                </div>
                <div className="text-sm font-headline font-bold truncate uppercase">{match.teamA}</div>
              </div>

              <div className="flex flex-col items-center">
                <div className="text-3xl font-mono font-bold tracking-tighter text-white mb-1">
                  {match.status === 'LIVE' ? match.score : 'VS'}
                </div>
                {match.status === 'LIVE' && (
                  <Badge className="bg-primary/20 text-primary border-primary/30 text-[8px] px-1 py-0 uppercase">ERANGEL</Badge>
                )}
              </div>

              <div className="flex-1 text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary/20 to-primary/20 border border-white/10 mx-auto mb-2 flex items-center justify-center">
                    <span className="text-sm font-bold text-white">{match.teamB.charAt(0)}</span>
                </div>
                <div className="text-sm font-headline font-bold truncate uppercase">{match.teamB}</div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-center">
               <button className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-muted-foreground group-hover:text-primary transition-colors">
                  {match.status === 'LIVE' ? <><Radio className="w-3 h-3" /> WATCH ON YOUTUBE</> : <><PlayCircle className="w-3 h-3" /> GET NOTIFIED</>}
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}