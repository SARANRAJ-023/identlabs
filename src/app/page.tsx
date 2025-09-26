import TopNav from "@/components/top-nav"
import Footer from "@/components/footer"
import BottomNav from "@/components/bottom-nav"
import SectionHeading from "@/components/section-heading"
import VideoCard from "@/components/video-card"
import ImageCard from "@/components/image-card"

export default function HomePage() {
  const videos = [
    {
      id: "coolie",
      thumb: "/coolie-teaser-thumb.jpg",
      title: "COOLIE - #Thalaivar171 Title Teaser",
      meta: "Superstar Rajinikanth | Sun Pictures | Lokesh Kanagaraj | Anirudh",
    },
    {
      id: "orum-blood",
      thumb: "/oorum-blood-thumb.jpg",
      title: "Oorum Blood | Dude",
      meta: "Pradeep Ranganathan | Mamitha | Sai Abhyankkar | Keerthiswaran | Paal Dabba | Mythri",
    },
  ]

  const designs = [
    { id: "premalu", src: "/premalu-poster.jpg", title: "Premalu", tag: "Poster Design" },
    { id: "coolie-logo", src: "/coolie-logo.jpg", title: "Coolie", tag: "Logo Design" },
    { id: "jananayagan", src: "/jananayagan-motion.jpg", title: "Jananayagan", tag: "Motion Poster" },
  ]

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <TopNav title="Ident Labs" />
      <section className="px-5 pt-4">
        <div className="overflow-hidden rounded-2xl border border-border">
          <img
            src="/images/home-hero.jpg"
            alt="Ident Labs showcase hero"
            className="h-40 w-full object-cover md:h-56"
          />
        </div>

        <div className="mt-6 space-y-3">
          <h2 className="text-pretty text-2xl font-semibold">
            We are <span className="text-brand">Ident Labs</span>
          </h2>
          <p className="leading-6 text-muted-foreground">
            Our mission is to empower media for good by driving digitalization forward. We are a group of dynamic
            designers with 25+ years of combined experience, striving to achieve innovative notions.
          </p>
        </div>
      </section>

      <section className="mt-8 px-5">
        <SectionHeading normal="Recent" accent="Videos" href="/videos" />
        <div className="mt-4 gap-3">
          {videos.map((v) => (
            <VideoCard key={v.id} thumb={v.thumb} title={v.title} meta={v.meta} />
          ))}
        </div>
      </section>

      <section className="mt-10 px-5 pb-24">
        <SectionHeading normal="Recent" accent="Designs" href="/images" />
        <div className="mt-5 grid grid-cols-3 gap-4">
          {designs.map((d) => (
            <ImageCard key={d.id} src={d.src || "/placeholder.svg"} title={d.title} tag={d.tag} />
          ))}
        </div>
      </section>

      <Footer />
      <BottomNav />
    </main>
  )
}
