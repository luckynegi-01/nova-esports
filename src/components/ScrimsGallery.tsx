
"use client"

import React from 'react'
import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { Badge } from '@/components/ui/badge'
import { Camera, Maximize2 } from 'lucide-react'

const scrimImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery-scrim-'))

export const ScrimsGallery: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <Badge variant="outline" className="border-primary text-primary px-4 py-1 italic font-black uppercase tracking-widest">SCRIM ARCHIVES</Badge>
          <h2 className="heading-lg text-4xl">BATTLE <span className="text-primary">SNAPSHOTS</span></h2>
          <p className="text-muted-foreground text-sm uppercase tracking-wider">Raw footage from the front lines of practice.</p>
        </div>
        <div className="flex items-center gap-4 text-muted-foreground">
           <Camera className="w-5 h-5 text-primary" />
           <span className="text-xs font-bold uppercase tracking-widest">LATEST UPDATES: 2 HOURS AGO</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scrimImages.map((image, index) => (
          <div 
            key={image.id} 
            className="group relative aspect-video overflow-hidden rounded-2xl glass-card border-white/5 cursor-pointer"
          >
            <Image 
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              data-ai-hint={image.imageHint}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <div className="flex items-center justify-between mb-2">
                 <Badge className="bg-primary/20 text-primary border-primary/30 backdrop-blur-sm text-[10px] italic font-black">SCRIM #{index + 104}</Badge>
                 <Maximize2 className="w-4 h-4 text-white/50 group-hover:text-primary transition-colors" />
              </div>
              <p className="text-white font-headline font-bold italic uppercase text-lg leading-tight group-hover:text-primary transition-colors">
                {image.description}
              </p>
            </div>

            {/* Neon scanner effect on hover */}
            <div className="absolute top-0 left-0 w-full h-1 bg-primary/50 shadow-[0_0_15px_rgba(168,85,247,0.8)] -translate-y-full group-hover:animate-[scan_2s_linear_infinite] opacity-0 group-hover:opacity-100" />
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
      `}</style>
    </div>
  )
}
