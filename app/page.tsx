import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { Sections } from "@/components/sections"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <Sections />
    </main>
  )
}
