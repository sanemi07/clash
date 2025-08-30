import React from 'react'
import Image from 'next/image'
import { Button } from "@/components/ui/button"
import Link from 'next/link'

const HeroSection = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="mb-8">
        <Image
          src="/banner_img.svg"
          alt="Banner"
          width={500}
          height={300}
          className="rounded-lg shadow-lg"
          priority
        />
      </div>
      <h1
        className="text-5xl font-extrabold mb-4 text-center bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow"
        style={{ lineHeight: 1.1 }}
      >
        Clash
      </h1>
      <p className="text-lg text-gray-600 mb-8 text-center max-w-xl">
        The ultimate platform to connect, compete, and collaborate. Join now and experience the next level of community engagement!
      </p>
      <Link href="/login">
      <Button size="lg" className="px-8 py-4 text-lg shadow-md">
        Start Free
      </Button></Link>
    </section>
  )
}

export default HeroSection
