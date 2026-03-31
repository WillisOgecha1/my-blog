import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'

export default async function PostPage({ params }) {
    const { slug } = await params

    const { data: post } = await supabase
        .from('posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .single()

    if (!post) return notFound()

    return (
        <main className="min-h-screen bg-[#f5f0e8]">

            {/* Nav */}
            <nav className="sticky top-0 z-50 bg-[#f5c518] border-b-4 border-black px-6 py-4 flex justify-between items-center">
                <Link href="/" className="font-black text-3xl tracking-widest uppercase">The Journal</Link>
                <div className="flex gap-6 text-sm font-medium uppercase tracking-widest">
                    <Link href="/" className="hover:opacity-50 transition">Home</Link>
                    <Link href="/about" className="hover:opacity-50 transition">About</Link>
                </div>
            </nav>

            {/* Post header */}
            <section className="bg-[#e8341c] border-b-4 border-black px-8 py-16">
                <Link href="/" className="text-white/60 text-xs uppercase tracking-widest hover:text-white transition mb-6 inline-block">
                    ← Back to all posts
                </Link>
                <span className="block text-white/60 text-xs uppercase tracking-widest mb-3">{post.category}</span>
                <h1 className="text-4xl md:text-6xl font-black text-white leading-tight max-w-3xl mb-6">
                    {post.title}
                </h1>
                <p className="text-white/70 text-sm font-mono">
                    {new Date(post.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
            </section>

            {/* Post content */}
            <section className="max-w-3xl mx-auto px-6 py-16">
                <p className="text-xl text-gray-600 leading-relaxed mb-8 font-medium border-l-4 border-[#e8341c] pl-6">
                    {post.excerpt}
                </p>
                <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed whitespace-pre-wrap">
                    {post.content}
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