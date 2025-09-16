
'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const BANNERS = [
  { id: 1, img: 'https://ik.imagekit.io/b5qewhvhb/e%20commers/Dropshipping_1305x506px_1_11zon.webp', title: 'Start Your Dropshipping Journey', link: '/search?category=All', dataAiHint: 'dropshipping business' },
  { id: 2, img: 'https://ik.imagekit.io/b5qewhvhb/e%20commers/Corporate_gifting_2401x1381px_1_11zon.webp', title: 'Corporate Gifting Solutions', link: '/search?category=Gifts', dataAiHint: 'corporate gifts' },
  { id: 3, img: 'https://ik.imagekit.io/b5qewhvhb/e%20commers/Customized_Product_2401x1381px_1_11zon.webp', title: 'Customized Products', link: '/search?category=Customized', dataAiHint: 'custom products' },
  { id: 4, img: 'https://ik.imagekit.io/b5qewhvhb/e%20commers/Car_and_Motorbike_2401x1381px.webp', title: 'Car & Motorbike Accessories', link: '/search?category=Automotive', dataAiHint: 'auto accessories' },
]

export default function BannerSlider(){
  const [idx, setIdx] = useState(0)
  useEffect(() => { const t = setInterval(()=> setIdx(i => (i+1)%BANNERS.length), 4000); return ()=>clearInterval(t) }, [])
  const b = BANNERS[idx]
  return (
    <div className="relative h-64 w-full overflow-hidden rounded-2xl md:h-[32rem] bg-gray-100">
      <AnimatePresence mode="wait">
        <motion.a 
          key={b.id} 
          href={b.link} 
          className="absolute inset-0 flex items-center justify-center"
          initial={{opacity:0, scale:1.05}} 
          animate={{opacity:1, scale:1}} 
          exit={{opacity:0, scale:1.05}}
          transition={{duration:0.7, ease: 'easeInOut'}}
        >
          <div className="relative w-full h-full">
            <Image 
              src={b.img} 
              alt={b.title} 
              fill 
              sizes="(max-width: 768px) 100vw, 100vw" 
              className="object-contain" 
              priority={b.id === 1}
              data-ai-hint={b.dataAiHint}
            />
          </div>
        </motion.a>
      </AnimatePresence>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      <div className="absolute bottom-4 left-4 text-white">
        <h2 className="text-2xl md:text-4xl font-bold">{b.title}</h2>
        <p className="hidden md:block mt-1">Shop the latest collection now</p>
      </div>
      <div className="absolute bottom-4 right-4 flex gap-1.5">
        {BANNERS.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} className={`h-2 w-2 rounded-full transition-all ${i === idx ? 'bg-white w-6' : 'bg-white/50'}`}></button>
        ))}
      </div>
    </div>
  )
}
