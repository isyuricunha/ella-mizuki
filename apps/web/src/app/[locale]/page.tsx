import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

import { About } from '@/components/sections/About'
import { Hero } from '@/components/sections/Hero'
import { HowIWork } from '@/components/sections/HowIWork'
import { SelectedWork } from '@/components/sections/SelectedWork'
import { WhatIDo } from '@/components/sections/WhatIDo'
import { WhereILive } from '@/components/sections/WhereILive'
import { isLocale } from '@ellamizuki/i18n'
import { pageAlternates } from '@/lib/metadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return { alternates: pageAlternates(locale) }
}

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
