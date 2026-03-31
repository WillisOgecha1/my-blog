import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default async function Home() {
  const { data: posts } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })

  return (
    <main className="min-h-screen bg-[#f5f0e8]">

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-[#f5c518] border-b-4 border-black px-6 py-4 flex justify-between items-center">
        <span className="font-black text-3xl tracking-widest uppercase">The Journal</span>
        <div className="flex gap-6 text-sm font-medium uppercase tracking-widest">
          <Link href="/" className="hover:opacity-50 transition">Home</Link>
          <Link href="/about" className="hover:opacity-50 transition">About</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-[#e8341c] border-b-4 border-black px-8 py-20">
        <p className="text-white/70 text-xs uppercase tracking-widest mb-4">Est. 2024 — Writing that matters</p>
        <h1 className="text-6xl md:text-8xl font-black text-white leading-none mb-6">
          Words worth<br /><em className="font-light italic">reading</em>
        </h1>
        <p className="text-white/80 text-lg max-w-xl mb-8">
          A personal space for ideas, observations, and stories from everyday life.
        </p>
        <Link href="#posts" className="inline-block bg-black text-[#f5c518] px-8 py-3 font-black uppercase tracking-widest text-sm hover:bg-[#f5c518] hover:text-black transition border-4 border-black">
          Read the Latest
        </Link>
      </section>

      {/* Posts grid */}
      <section id="posts" className="p-6">
        <div className="flex justify-between items-center mb-6 border-b-4 border-black pb-4">
          <h2 className="text-3xl font-black uppercase tracking-widest">Recent Posts</h2>
          <span className="text-sm text-gray-500 uppercase tracking-widest">{posts?.length} entries</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l-4 border-t-4 border-black">
          {posts?.map((post, i) => {
            const colors = ['bg-[#1a4dcc]', 'bg-[#f5f0e8]', 'bg-[#f0437a]', 'bg-[#f5f0e8]', 'bg-[#00a88f]', 'bg-[#f5f0e8]']
            const textColors = ['text-white', 'text-black', 'text-white', 'text-black', 'text-white', 'text-black']
            const bg = colors[i % colors.length]
            const tc = textColors[i % textColors.length]
            return (
              <Link href={`/posts/${post.slug}`} key={post.id}
                className={`${bg} ${tc} border-r-4 border-b-4 border-black p-6 flex flex-col gap-3 hover:brightness-90 transition min-h-[200px]`}>
                <span className={`text-xs uppercase tracking-widest border px-2 py-1 self-start ${tc} border-current opacity-60`}>
                  {post.category}
                </span>
                <h3 className="text-xl font-black leading-tight flex-1">{post.title}</h3>
                <p className="text-sm opacity-70 line-clamp-2">{post.excerpt}</p>
                <div className="flex justify-between text-xs opacity-50 mt-auto font-mono">
                  <span>{new Date(post.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  <span>Read →</span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#f5c518] border-t-4 border-black px-6 py-4 flex justify-between items-center mt-12">
        <span className="font-black text-xl tracking-widest uppercase">The Journal</span>
        <p className="text-sm opacity-60">© 2026 — Made with words & coffee</p>
      </footer>

    </main>
  )
}