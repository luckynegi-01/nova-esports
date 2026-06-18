
"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'

const navLinks = [
  { name: 'HOME', href: '#' },
  { name: 'ABOUT', href: '#about' },
  { name: 'EVENTS', href: '#events' },
  { name: 'TEAM', href: '#team' },
  { name: 'GALLERY', href: '#gallery' },
  { name: 'SPONSORS', href: '#sponsors' },
  { name: 'CONTACT', href: '#contact' },
]

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* MOBILE TOP BAR */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border-2 border-primary flex items-center justify-center font-headline font-black text-sm text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]">
            e
          </div>
          <span className="text-[10px] font-headline font-black tracking-widest italic text-white uppercase">
            E-SPOT ORG
          </span>
        </Link>
        
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-white hover:bg-primary/20">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-black/95 border-l border-white/10 p-0">
            <div className="flex flex-col h-full py-20 px-10 gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-headline font-black italic tracking-widest text-white/60 hover:text-primary transition-all uppercase"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* DESKTOP VERTICAL NAVBAR */}
      <nav className="fixed left-0 top-0 bottom-0 w-20 z-50 bg-black/60 backdrop-blur-2xl border-r border-white/5 flex flex-col items-center py-10 gap-16 group hover:w-64 transition-all duration-500 ease-in-out overflow-hidden hidden lg:flex">
        {/* Logo Area */}
        <Link href="/" className="flex items-center gap-4 px-6 w-full">
          <div className="w-10 h-10 min-w-[40px] rounded-full border-2 border-primary flex items-center justify-center font-headline font-black text-xl text-white shadow-[0_0_20px_rgba(168,85,247,0.3)] group-hover:bg-primary transition-all duration-300">
            e
          </div>
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs font-headline font-black tracking-widest italic text-white whitespace-nowrap">
            E-SPOT ORG
          </span>
        </Link>

        {/* Vertical Navigation Links */}
        <div className="flex flex-col gap-10 w-full">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="flex items-center gap-8 px-8 py-1 w-full group/link relative"
            >
              {/* Dot Indicator */}
              <div className="w-1.5 h-1.5 min-w-[6px] rounded-full bg-primary/30 group-hover/link:bg-primary group-hover/link:scale-150 transition-all shadow-[0_0_10px_rgba(168,85,247,0)] group-hover/link:shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
              
              {/* Label */}
              <span className="text-[10px] font-headline font-bold tracking-[0.4em] text-white/40 hover:text-primary transition-all whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-4 duration-300">
                {link.name}
              </span>

              {/* Hover Background Bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary scale-y-0 group-hover/link:scale-y-100 transition-transform origin-center" />
            </Link>
          ))}
        </div>
        
        {/* Decorative vertical text */}
        <div className="mt-auto pb-10 pointer-events-none overflow-hidden h-40">
          <p className="text-[9px] font-black uppercase tracking-[1.5em] text-white/5 [writing-mode:vertical-lr] rotate-180 whitespace-nowrap">
            NOVA FORCE ELITE FORCE
          </p>
        </div>

        {/* Decorative scanline for sidebar */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(168,85,247,0.02)_1px,transparent_1px)] bg-[length:100%_4px] opacity-20" />
      </nav>
    </>
  )
}
