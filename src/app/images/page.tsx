import TopNav from "@/components/top-nav"
import Footer from "@/components/footer"
import BottomNav from "@/components/bottom-nav"
import SectionHeading from "@/components/section-heading"
import ImageCard from "@/components/image-card"

export default function ImagesPage() {
  const items = [
    { id: "premalu", src: "/premalu-poster.jpg", title: "Premalu", tag: "Poster Design" },
    { id: "coolie-logo", src: "/coolie-logo.jpg", title: "Coolie", tag: "Logo Design" },
    { id: "jananayagan", src: "/jananayagan-motion.jpg", title: "Jananayagan", tag: "Motion Poster" },
    { id: "ordinary-man", src: "/an-ordinary-man.jpg", title: "Psycology of an...", tag: "Poster Design" },
    { id: "discover", src: "/discover-logo.png", title: "Discover 8 Kamu..", tag: "Logo Design" },
    { id: "lovely", src: "/lovely-motion.jpg", title: "Lovely", tag: "Motion Poster" },
    { id: "ponman", src: "/placeholder-34dvi.png", title: "Ponman", tag: "Poster Design" },
    { id: "koothara", src: "/koothara-poster.jpg", title: "Koothara", tag: "Logo Design" },
    { id: "varsham", src: "/varsham-motion.jpg", title: "Varsham", tag: "Motion Poster" },
  ]

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <TopNav title="Ident Labs" />
      <section className="px-5 pt-4">
        <div className="overflow-hidden rounded-2xl border border-border">
          <img src="/images/images-page.jpg" alt="Images page banner" className="h-36 w-full object-cover md:h-48" />
        </div>
      </section>

      <section className="mt-6 px-5 pb-24">
        <SectionHeading normal="" accent="Images" />
        <div className="mt-5 grid grid-cols-3 gap-4">
          {items.map((d) => (
            <ImageCard key={d.id} src={d.src || "/placeholder.svg"} title={d.title} tag={d.tag} />
          ))}
        </div>
      </section>

      <Footer />
      <BottomNav />
    </main>
  )
}
