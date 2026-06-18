"use client"

import React from 'react'
import { Instagram, Youtube, Twitter, Disc as Discord } from 'lucide-react'

export const SocialSidebar = () => {
  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-6">
      <a href="#" className="p-2 glass-card rounded-lg hover:bg-primary/20 hover:text-primary transition-all group">
        <Instagram size={18} />
      </a>
      <a href="#" className="p-2 glass-card rounded-lg hover:bg-primary/20 hover:text-primary transition-all group">
        <Discord size={18} />
      </a>
      <a href="#" className="p-2 glass-card rounded-lg hover:bg-primary/20 hover:text-primary transition-all group">
        <Youtube size={18} />
      </a>
      <a href="#" className="p-2 glass-card rounded-lg hover:bg-primary/20 hover:text-primary transition-all group">
        <Twitter size={18} />
      </a>
      <div className="w-[1px] h-24 bg-gradient-to-b from-white/10 to-transparent mx-auto mt-4" />
    </div>
  )
}