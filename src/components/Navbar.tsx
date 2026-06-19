
"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { PlaceHolderImages } from '@/lib/placeholder-images'

const navLinks = [
  { name: 'HOME', href: '/#home' },
  { name: 'ABOUT', href: '/#about' },
  { name: 'EVENT', href: '/#events' },
  { name: 'TEAM', href: '/#teams' },
  { name: 'GALLERY', href: '/#gallery' },
  { name: 'SPONSORS', href: '/#sponsors' },
  { name: 'CONTACT', href: '/#contact' },
]

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const logoImage = PlaceHolderImages.find(img => img.id === 'brand-logo')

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
        ? "bg-black/90 backdrop-blur-2xl border-b border-primary/30 py-4" 
        : "bg-transparent py-8"
    )}>
      <div className="max-w-[1800px] mx-auto flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-4 group">
          <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-2xl border-2 border-primary flex items-center justify-center overflow-hidden bg-black/40 shadow-[0_0_20px_rgba(255,184,0,0.3)] group-hover:bg-primary/10 transition-all">
            <Image 
              src={logoImage?.imageUrl || ''} 
              alt="Nova Forge NF Logo" 
              fill 
              className="object-contain p-2"
              data-ai-hint="esports logo NF hexagon tactical"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-headline font-black tracking-[0.2em] italic text-white uppercase leading-none">
              NOVA FORGE
            </span>
            <span className="text-[8px] md:text-[10px] tracking-[0.5em] text-primary font-bold uppercase mt-1">PRO SERIES</span>
          </div>
        </Link>

        {/* Center: Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 bg-white/5 backdrop-blur-md px-10 py-5 rounded-full border border-white/10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-[12px] font-headline font-black tracking-[0.2em] text-white/70 hover:text-primary transition-all uppercase relative group/link"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover/link:scale-x-100 transition-transform" />
            </Link>
          ))}
        </div>

        {/* Right: Register Button */}
        <div className="flex items-center gap-6">
          <Link href="/register">
            <Button 
              className="hidden md:flex rounded-xl bg-primary hover:bg-primary/80 text-black transition-all px-10 py-8 italic font-black text-base tracking-[0.2em] shadow-[0_0_20px_rgba(255,184,0,0.4)]"
            >
              ENLIST NOW
            </Button>
          </Link>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-primary/20 h-12 w-12 border border-white/10 rounded-xl">
                  <Menu className="w-7 h-7" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-black/95 border-l border-primary/30 p-10 w-[300px]">
                <div className="flex flex-col gap-6 mt-16">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.name} 
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-xl font-headline font-black italic tracking-[0.2em] text-white/80 hover:text-primary transition-all uppercase"
                    >
                      {link.name}
                    </Link>
                  ))}
                  <Link href="/register" onClick={() => setIsOpen(false)}>
                    <Button className="w-full h-14 bg-primary text-black font-black italic tracking-widest text-lg rounded-xl">
                      REGISTER
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
