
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
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center font-headline font-black text-xl text-white shadow-[0_0_20px_rgba(168,85,247,0.3)] group-hover:bg-primary transition-all duration-300">
            e
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-headline font-black tracking-widest italic text-white uppercase leading-none">
              E-SPOT
            </span>
            <span className="text-[8px] tracking-[0.3em] text-primary font-bold uppercase">FORCE ELITE</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-[10px] font-headline font-black tracking-widest text-white/60 hover:text-primary transition-all uppercase relative group/link py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover/link:scale-x-100 transition-transform origin-right group-hover/link:origin-left" />
            </Link>
          ))}
          <Button variant="outline" className="rounded-none border-primary/50 hover:bg-primary transition-all px-6 italic font-black text-xs">
            JOIN NOW
          </Button>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-primary/20">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black/95 border-l border-white/10 p-0 w-[300px]">
              <div className="flex flex-col h-full pt-20 px-10 gap-8">
                <div className="mb-8">
                  <span className="text-[10px] tracking-[0.5em] text-primary font-bold uppercase">NAVIGATION</span>
                </div>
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
                <div className="mt-auto pb-10">
                   <p className="text-[10px] text-muted-foreground tracking-widest font-black italic">INNOVATE. INSPIRE. IMPACT.</p>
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
