import { SpeedInsights } from '@vercel/speed-insights/react'
import './App.css'

function App() {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">AFIYAH Apparel</h1>
          <p className="text-muted-foreground">Welcome to AFIYAH Apparel</p>
        </div>
      </div>
      <SpeedInsights />
    </>
  )
}

export default App
