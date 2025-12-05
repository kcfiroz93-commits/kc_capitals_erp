'use client'

import { useEffect } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/next'

/**
 * SpeedInsightsInitializer Component
 * 
 * This component initializes Vercel Speed Insights for the application.
 * It must run on the client side only (marked with 'use client').
 * 
 * Speed Insights helps monitor Core Web Vitals and other performance metrics
 * to identify and fix performance issues.
 */
export default function SpeedInsightsInitializer() {
  useEffect(() => {
    // Speed Insights is automatically initialized via the import
    // Additional client-side setup can be added here if needed
  }, [])

  return <SpeedInsights />
}
