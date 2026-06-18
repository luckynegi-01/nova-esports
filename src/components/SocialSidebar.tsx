
"use client"

import React from 'react'
import { Instagram, Youtube, Twitter, Disc as Discord } from 'lucide-react'

export const SocialSidebar = () => {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-6">
      <a href="#" className="p-3 glass-card rounded-xl hover:bg-primary/20 hover:text-primary hover:neon-border transition-all group flex items-center justify-center">
        <Instagram size={18} />
      </a>
      <a href="#" className="p-3 glass-card rounded-xl hover:bg-primary/20 hover:text-primary hover:neon-border transition-all group flex items-center justify-center">
        <Discord size={18} />
      </a>
      <a href="#" className="p-3 glass-card rounded-xl hover:bg-primary/20 hover:text-primary hover:neon-border transition-all group flex items-center justify-center">
        <Youtube size={18} />
      </a>
      <a href="#" className="p-3 glass-card rounded-xl hover:bg-primary/20 hover:text-primary hover:neon-border transition-all group flex items-center justify-center">
        <Twitter size={18} />
      </a>
      <div className="w-[1px] h-24 bg-gradient-to-b from-primary/50 to-transparent mx-auto mt-4" />
    </div>
  )
}
