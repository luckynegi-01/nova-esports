
"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu } from 'lucide-react'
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
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-8",
      scrolled 
        ? "bg-black/90 backdrop-blur-xl border-b border-primary/30 py-4" 
        : "bg-black/20 backdrop-blur-md border-b border-white/5 py-8"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between lg:justify-center lg:gap-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center font-headline font-black text-lg text-white shadow-[0_0_15px_rgba(168,85,247,0.5)] group-hover:bg-primary transition-all duration-300">
            e
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-headline font-black tracking-widest italic text-white uppercase leading-none">
              E-SPOT
            </span>
            <span className="text-[8px] tracking-[0.4em] text-primary font-bold uppercase">FORCE ELITE</span>
          </div>
        </Link>

        {/* Desktop Links - Centered */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-[11px] font-headline font-black tracking-[0.25em] text-white/80 hover:text-primary transition-all uppercase relative group/link py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover/link:scale-x-100 transition-transform origin-right group-hover/link:origin-left" />
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-primary/20 h-10 w-10">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black/95 border-l border-primary/20 p-0 w-[280px]">
              <div className="flex flex-col h-full pt-20 px-10 gap-8">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-headline font-black italic tracking-[0.15em] text-white/70 hover:text-primary transition-all uppercase"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
