"use client"

import React, { useState } from 'react'
import { aiMatchStrategist, type AIMatchStrategistOutput } from '@/ai/flows/ai-match-strategist-flow'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { BrainCircuit, Loader2, Zap, Target, BarChart3, ShieldCheck } from 'lucide-react'

export const MatchStrategist: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AIMatchStrategistOutput | null>(null)
  const [formData, setFormData] = useState({
    historicalMatchData: '',
    tournamentDetails: '',
    teamContext: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const output = await aiMatchStrategist(formData)
      setResult(output)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="strategist" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 border-primary text-primary px-4 py-1">AI-POWERED ANALYTICS</Badge>
          <h2 className="text-4xl md:text-5xl font-headline font-bold neon-text-primary mb-4">MATCH STRATEGIST</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Harness quantum-grade neural networks to analyze historical patterns and dominate your next tournament.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="glass-card neon-border border-white/10 bg-black/40">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-headline">
                <BrainCircuit className="text-secondary w-6 h-6" />
                NEURAL INPUT
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Team Name & Roster</label>
                  <Input 
                    placeholder="e.g. Team Nova, Players: Alpha, Bravo, Charlie"
                    className="bg-white/5 border-white/10 focus:border-primary transition-all"
                    value={formData.teamContext}
                    onChange={(e) => setFormData({...formData, teamContext: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Tournament Details</label>
                  <Input 
                    placeholder="e.g. Grand Esports Championship 2024, Best of 5"
                    className="bg-white/5 border-white/10 focus:border-primary transition-all"
                    value={formData.tournamentDetails}
                    onChange={(e) => setFormData({...formData, tournamentDetails: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Historical Context (Match History)</label>
                  <Textarea 
                    placeholder="Paste recent match statistics, scores, and composition data here..."
                    className="min-h-[150px] bg-white/5 border-white/10 focus:border-primary transition-all"
                    value={formData.historicalMatchData}
                    onChange={(e) => setFormData({...formData, historicalMatchData: e.target.value})}
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-12 bg-primary hover:bg-primary/80 neon-breathe text-lg font-headline font-bold transition-all"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      CALCULATING TRAJECTORIES...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-2 h-5 w-5 fill-current" />
                      GENERATE STRATEGY
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {!result && !loading && (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center glass-card border-dashed border-white/10 opacity-50">
                <Target className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-headline mb-2">Awaiting Intelligence</h3>
                <p className="text-sm text-muted-foreground">Submit match data to receive AI-driven outcome predictions and draft strategies.</p>
              </div>
            )}

            {loading && (
              <div className="h-full flex flex-col items-center justify-center p-8 glass-card">
                <div className="relative">
                    <div className="w-20 h-20 border-4 border-primary/20 rounded-full animate-ping" />
                    <BrainCircuit className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-primary animate-pulse" />
                </div>
                <p className="mt-8 text-secondary font-headline animate-pulse tracking-widest uppercase text-sm">Synthesizing Gameplay Patterns...</p>
              </div>
            )}

            {result && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Card className="glass-card neon-border bg-primary/10 border-primary/30">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm uppercase tracking-widest text-secondary flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Predicted Outcome
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <h4 className="text-2xl font-headline font-bold text-white mb-2">{result.predictedWinner}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{result.predictedOutcomeDetails}</p>
                  </CardContent>
                </Card>

                <Card className="glass-card border-white/10 bg-white/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm uppercase tracking-widest text-primary flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" />
                      Tactical Draft Suggestions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {result.draftStrategySuggestions.map((strat, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex gap-2">
                          <span className="text-primary font-bold">»</span> {strat}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="glass-card border-white/10 bg-white/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm uppercase tracking-widest text-accent flex items-center gap-2">
                      <BarChart3 className="w-4 h-4" />
                      Analytical Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {result.keyInsights.map((insight, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex gap-2">
                          <span className="text-secondary font-bold">•</span> {insight}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

const Badge = ({ children, variant, className }: any) => (
    <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
        {children}
    </div>
)