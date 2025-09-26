export default function Footer() {
  return (
    <footer className="mx-auto mt-10 max-w-screen-sm px-5 pb-28">
      <div className="border-t border-border pt-8">
        <p className="text-center text-sm text-muted-foreground">Connect with us</p>
        <div className="mt-4 flex justify-center gap-3">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="h-9 w-9 rounded-full border border-border" aria-hidden />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-6 text-center text-sm">
          <div>
            <p className="text-muted-foreground">Email to</p>
            <p>identlabs@gmail.com</p>
          </div>
          <div>
            <p className="text-muted-foreground">Call to</p>
            <p>0 9655 663 665</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
