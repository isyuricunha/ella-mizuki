import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'

import { About } from '@/components/sections/About'
import { Hero } from '@/components/sections/Hero'
import { HowIWork } from '@/components/sections/HowIWork'
import { SelectedWork } from '@/components/sections/SelectedWork'
import { WhatIDo } from '@/components/sections/WhatIDo'
import { WhereILive } from '@/components/sections/WhereILive'
import { isLocale } from '@ellamizuki/i18n'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  return (
    <>
      <Hero />
      <About />
      <WhatIDo />
      <HowIWork />
      <WhereILive />
      <SelectedWork />
    </>
  )
}