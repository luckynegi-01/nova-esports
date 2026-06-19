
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
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12",
      scrolled 
        ? "bg-black/90 backdrop-blur-2xl border-b border-primary/30 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" 
        : "bg-transparent py-8"
    )}>
      <div className="max-w-[1800px] mx-auto flex items-center justify-between relative">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-4 group shrink-0 relative z-10">
          <div className="w-12 h-12 rounded-xl border-2 border-primary flex items-center justify-center font-headline font-black text-2xl text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] group-hover:bg-primary group-hover:scale-110 transition-all duration-500 bg-black/40 backdrop-blur-sm">
            e
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-headline font-black tracking-[0.2em] italic text-white uppercase leading-none">
              E-SPOT
            </span>
            <span className="text-[10px] tracking-[0.5em] text-primary font-bold uppercase mt-1">FORCE ELITE</span>
          </div>
        </Link>

        {/* Center: Desktop Links */}
        <div className="hidden lg:flex items-center gap-12 absolute left-1/2 -translate-x-1/2 bg-white/5 backdrop-blur-md px-10 py-3 rounded-full border border-white/10 shadow-xl">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-[12px] font-headline font-black tracking-[0.3em] text-white/70 hover:text-primary transition-all uppercase relative group/link"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover/link:scale-x-100 transition-transform origin-right group-hover/link:origin-left" />
            </Link>
          ))}
        </div>

        {/* Right: Actions (Register & Mobile Toggle) */}
        <div className="flex items-center gap-6 relative z-10">
          <Button 
            variant="outline" 
            className="hidden md:flex rounded-none border-primary/50 hover:bg-primary hover:text-white transition-all px-8 py-6 italic font-black text-sm tracking-[0.2em] bg-transparent group overflow-hidden relative"
          >
            <span className="relative z-10">REGISTER HERE</span>
            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
          </Button>

          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-primary/20 h-12 w-12 border border-white/10 rounded-xl">
                  <Menu className="w-7 h-7" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-black/98 border-l border-primary/30 p-0 w-[300px] backdrop-blur-xl">
                <div className="flex flex-col h-full pt-24 px-10 gap-10">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.name} 
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-2xl font-headline font-black italic tracking-[0.2em] text-white/80 hover:text-primary transition-all uppercase"
                    >
                      {link.name}
                    </Link>
                  ))}
                  <Button className="mt-4 rounded-none h-14 bg-primary font-black italic tracking-widest text-lg">
                    REGISTER
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
