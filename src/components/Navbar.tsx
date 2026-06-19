"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'

const navLinks = [
  { name: 'HOME', href: '#home' },
  { name: 'ABOUT', href: '#about' },
  { name: 'EVENTS', href: '#events' },
  { name: 'TEAM', href: '#team' },
  { name: 'GALLERY', href: '#gallery' },
  { name: 'SPONSORS', href: '#sponsors' },
  { name: 'CONTACT', href: '#contact' },
]

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-2",
      scrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/5 py-1.5" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full border-2 border-primary flex items-center justify-center font-headline font-black text-lg text-white shadow-[0_0_15px_rgba(168,85,247,0.3)] group-hover:bg-primary transition-all duration-300">
            e
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-headline font-black tracking-widest italic text-white uppercase leading-none">
              E-SPOT
            </span>
            <span className="text-[7px] tracking-[0.3em] text-primary font-bold uppercase">FORCE ELITE</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-[9px] font-headline font-black tracking-[0.2em] text-white/60 hover:text-primary transition-all uppercase relative group/link py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-primary scale-x-0 group-hover/link:scale-x-100 transition-transform origin-right group-hover/link:origin-left" />
            </Link>
          ))}
          <Button variant="outline" size="sm" className="rounded-none border-primary/50 hover:bg-primary transition-all px-4 italic font-black text-[10px] h-8">
            JOIN NOW
          </Button>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-primary/20 h-8 w-8">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black/95 border-l border-white/10 p-0 w-[260px]">
              <div className="flex flex-col h-full pt-16 px-8 gap-6">
                <div className="mb-4">
                  <span className="text-[9px] tracking-[0.5em] text-primary font-bold uppercase">NAVIGATION</span>
                </div>
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-xl font-headline font-black italic tracking-widest text-white/60 hover:text-primary transition-all uppercase"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="mt-auto pb-8">
                   <p className="text-[9px] text-muted-foreground tracking-widest font-black italic">INNOVATE. INSPIRE. IMPACT.</p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      
      {/* Decorative Scanline */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </nav>
  )
}
