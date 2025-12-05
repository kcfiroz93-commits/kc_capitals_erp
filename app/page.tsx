import SpeedInsightsInitializer from '@/components/SpeedInsightsInitializer'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <SpeedInsightsInitializer />
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">KC Capitals ERP</h1>
        <p className="text-xl text-gray-600 mb-8">
          Enterprise Resources Planning System
        </p>
        <div className="text-sm text-gray-500">
          <p>Vercel Speed Insights is now configured and monitoring this application.</p>
        </div>
      </div>
    </main>
  )
}
