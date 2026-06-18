"use client"

import React, { useState, useEffect } from 'react'
import { Trophy, ArrowUp, ArrowDown, Minus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface Player {
  id: string
  name: string
  rank: number
  points: number
  trend: 'up' | 'down' | 'stable'
  status: 'online' | 'offline'
}

const initialData: Player[] = [
  { id: '1', name: 'CYBER_WOLF', rank: 1, points: 12450, trend: 'up', status: 'online' },
  { id: '2', name: 'NEON_BLADE', rank: 2, points: 11920, trend: 'stable', status: 'online' },
  { id: '3', name: 'VOID_WALKER', rank: 3, points: 11450, trend: 'down', status: 'online' },
  { id: '4', name: 'TITAN_X', rank: 4, points: 10800, trend: 'up', status: 'offline' },
  { id: '5', name: 'GLITCH_KING', rank: 5, points: 9940, trend: 'stable', status: 'online' },
]

export const GlitchLeaderboard: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>(initialData)

  useEffect(() => {
    const interval = setInterval(() => {
      setPlayers(prev => prev.map(p => ({
        ...p,
        points: p.points + Math.floor(Math.random() * 50)
      })))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="glass-card neon-border rounded-xl p-6 overflow-hidden relative">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-headline font-bold glitch-text neon-text-primary flex items-center gap-2">
          <Trophy className="text-secondary w-6 h-6" />
          GLOBAL ELITE
        </h2>
        <Badge variant="outline" className="border-secondary text-secondary animate-pulse">LIVE FEED</Badge>
      </div>

      <div className="space-y-4">
        {players.map((player, idx) => (
          <div 
            key={player.id} 
            className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all group relative overflow-hidden"
          >
            <div className="flex items-center gap-4">
              <span className="text-xl font-headline font-bold text-muted-foreground w-8">
                #{player.rank}
              </span>
              <div className="flex flex-col">
                <span className="font-headline font-bold tracking-wider group-hover:text-primary transition-colors">
                  {player.name}
                </span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest flex items-center gap-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${player.status === 'online' ? 'bg-green-500 shadow-[0_0_5px_green]' : 'bg-gray-500'}`} />
                  {player.status}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex flex-col items-end">
                <span className="text-lg font-mono text-secondary font-bold">
                  {player.points.toLocaleString()}
                </span>
                <span className="text-[10px] text-muted-foreground">PTS</span>
              </div>
              <div className="w-6">
                {player.trend === 'up' && <ArrowUp className="text-green-500 w-4 h-4" />}
                {player.trend === 'down' && <ArrowDown className="text-destructive w-4 h-4" />}
                {player.trend === 'stable' && <Minus className="text-muted-foreground w-4 h-4" />}
              </div>
            </div>
            
            {/* Glitch Overlay on hover */}
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        ))}
      </div>
      
      {/* Decorative scanline effect */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_4px,3px_100%] opacity-20" />
    </div>
  )
}