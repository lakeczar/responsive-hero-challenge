import { Hero } from './features/hero/Hero'
import { Navbar } from './features/navigation/Navbar'

export function App() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  )
}
