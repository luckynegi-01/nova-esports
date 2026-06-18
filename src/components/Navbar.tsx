
"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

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
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-black/90 backdrop-blur-xl border-b border-primary/20 py-3 shadow-[0_4px_30px_rgba(168,85,247,0.1)]" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center font-headline font-black text-xl text-white group-hover:bg-primary transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            e
          </div>
          <span className="hidden sm:block text-xs font-headline font-black tracking-widest italic text-white group-hover:text-primary transition-colors">E-SPOT</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-xs font-headline font-bold tracking-[0.2em] text-white/70 hover:text-primary hover:neon-text-primary transition-all duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button className="bg-primary hover:bg-primary/80 text-white font-headline font-black uppercase tracking-widest text-xs h-10 px-8 rounded-none skew-x-[-12deg] transition-all hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]">
            <span className="skew-x-[12deg]">JOIN US</span>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-b border-primary/20 p-6 flex flex-col gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-headline font-bold tracking-[0.3em] text-white/80 hover:text-primary text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Button className="w-full bg-primary font-headline font-black uppercase tracking-widest text-xs h-12 rounded-none">
            JOIN US
          </Button>
        </div>
      )}
    </nav>
  )
}
