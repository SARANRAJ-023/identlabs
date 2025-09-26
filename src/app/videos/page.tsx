import TopNav from "@/components/top-nav"
import Footer from "@/components/footer"
import BottomNav from "@/components/bottom-nav"
import SectionHeading from "@/components/section-heading"
import VideoCard from "@/components/video-card"
import CategoryCarousel from "@/components/category-carousel"

export default function VideosPage() {
  const categories = [
    { id: "titles", name: "Title Design" },
    { id: "lyrics", name: "Lyric Videos" },
    { id: "design-lab", name: "Design Lab" },
    { id: "vfx", name: "VFX Videos" },
  ]

  const videos = [
    {
      id: "coolie",
      thumb: "/coolie-thumb.jpg",
      title: "COOLIE - #Thalaivar171 Title Teaser",
      meta: "Superstar Rajinikanth | Sun Pictures | Lokesh Kanagaraj | Anirudh",
    },
    {
      id: "oorum",
      thumb: "/oorum-blood-thumb.jpg",
      title: "Oorum Blood | Dude",
      meta: "Pradeep Ranganathan | Mamitha | Sai Abhyankkar",
    },
    {
      id: "kantara",
      thumb: "/kantara-thumb.jpg",
      title: "Kantara Chapter 1 Trailer - Tamil",
      meta: "Rishab Shetty | Hombale Films",
    },
    {
      id: "idli",
      thumb: "/idli-kadai-thumb.jpg",
      title: "Idli Kadai - Official Trailer",
      meta: "Dhanush | GV Prakash Kumar",
    },
  ]

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <TopNav title="Ident Labs" />
      <section className="px-5 pt-4">
        <div className="overflow-hidden rounded-2xl border border-border">
          <img src="/images/videos-page.jpg" alt="Videos page banner" className="h-36 w-full object-cover md:h-48" />
        </div>
      </section>

      <section className="mt-6 px-5">
        <SectionHeading normal="" accent="Videos" />
        <CategoryCarousel items={categories} />
        <div className="mt-5 gap-3 pb-24">
          {videos.map((v) => (
            <VideoCard key={v.id} thumb={v.thumb} title={v.title} meta={v.meta} />
          ))}
        </div>
      </section>

      <Footer />
      <BottomNav />
    </main>
  )
}
