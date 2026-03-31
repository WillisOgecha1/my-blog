'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function AdminPage() {
    const [posts, setPosts] = useState([])
    const [form, setForm] = useState({ title: '', slug: '', excerpt: '', content: '', category: 'Essay', published: false })
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [editId, setEditId] = useState(null)

    useEffect(() => { fetchPosts() }, [])

    async function fetchPosts() {
        const { data } = await supabase.from('posts').select('*').order('created_at', { ascending: false })
        setPosts(data || [])
    }

    function handleChange(e) {
        const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
        setForm({ ...form, [e.target.name]: val })
        if (e.target.name === 'title' && !editId) {
            setForm(f => ({ ...f, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }))
        }
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setLoading(true)
        setMessage('')
        if (editId) {
            const { error } = await supabase.from('posts').update({ ...form, updated_at: new Date() }).eq('id', editId)
            setMessage(error ? '❌ Error updating post.' : '✅ Post updated!')
            setEditId(null)
        } else {
            const { error } = await supabase.from('posts').insert([form])
            setMessage(error ? '❌ Error: ' + error.message : '✅ Post published!')
        }
        setForm({ title: '', slug: '', excerpt: '', content: '', category: 'Essay', published: false })
        setLoading(false)
        fetchPosts()
    }

    function handleEdit(post) {
        setEditId(post.id)
        setForm({ title: post.title, slug: post.slug, excerpt: post.excerpt, content: post.content, category: post.category, published: post.published })
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    async function handleDelete(id) {
        if (!confirm('Delete this post?')) return
        await supabase.from('posts').delete().eq('id', id)
        fetchPosts()
    }

    async function togglePublish(post) {
        await supabase.from('posts').update({ published: !post.published }).eq('id', post.id)
        fetchPosts()
    }

    return (
        <main className="min-h-screen bg-[#f5f0e8]">

            {/* Nav */}
            <nav className="sticky top-0 z-50 bg-black border-b-4 border-[#f5c518] px-6 py-4 flex justify-between items-center">
                <span className="font-black text-2xl tracking-widest uppercase text-[#f5c518]">Admin Panel</span>
                <a href="/" className="text-white text-sm uppercase tracking-widest hover:text-[#f5c518] transition">← View Blog</a>
            </nav>

            <div className="max-w-4xl mx-auto px-6 py-10">

                {/* Form */}
                <div className="bg-white border-4 border-black p-8 mb-10">
                    <h2 className="text-2xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-3">
                        {editId ? '✏️ Edit Post' : '+ New Post'}
                    </h2>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold block mb-1">Title *</label>
                                <input name="title" value={form.title} onChange={handleChange} required
                                    className="w-full border-2 border-black px-3 py-2 font-medium focus:outline-none focus:border-[#e8341c]" />
                            </div>
                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold block mb-1">Slug *</label>
                                <input name="slug" value={form.slug} onChange={handleChange} required
                                    className="w-full border-2 border-black px-3 py-2 font-mono text-sm focus:outline-none focus:border-[#e8341c]" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold block mb-1">Category</label>
                                <select name="category" value={form.category} onChange={handleChange}
                                    className="w-full border-2 border-black px-3 py-2 focus:outline-none focus:border-[#e8341c] bg-white">
                                    {['Essay', 'Notes', 'Life', 'Thoughts'].map(c => <option key={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="flex items-end gap-3 pb-1">
                                <input type="checkbox" name="published" checked={form.published} onChange={handleChange}
                                    id="published" className="w-5 h-5 border-2 border-black" />
                                <label htmlFor="published" className="text-sm font-bold uppercase tracking-widest cursor-pointer">
                                    Publish immediately
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="text-xs uppercase tracking-widest font-bold block mb-1">Excerpt</label>
                            <textarea name="excerpt" value={form.excerpt} onChange={handleChange} rows={2}
                                className="w-full border-2 border-black px-3 py-2 focus:outline-none focus:border-[#e8341c] resize-none" />
                        </div>

                        <div>
                            <label className="text-xs uppercase tracking-widest font-bold block mb-1">Content *</label>
                            <textarea name="content" value={form.content} onChange={handleChange} required rows={10}
                                className="w-full border-2 border-black px-3 py-2 focus:outline-none focus:border-[#e8341c] resize-y font-mono text-sm" />
                        </div>

                        {message && <p className="font-bold text-sm">{message}</p>}

                        <div className="flex gap-3">
                            <button type="submit" disabled={loading}
                                className="bg-black text-[#f5c518] px-8 py-3 font-black uppercase tracking-widest text-sm hover:bg-[#e8341c] transition disabled:opacity-50">
                                {loading ? 'Saving...' : editId ? 'Update Post' : 'Publish Post'}
                            </button>
                            {editId && (
                                <button type="button" onClick={() => { setEditId(null); setForm({ title: '', slug: '', excerpt: '', content: '', category: 'Essay', published: false }) }}
                                    className="border-4 border-black px-6 py-3 font-black uppercase tracking-widest text-sm hover:bg-black hover:text-white transition">
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Posts list */}
                <div className="bg-white border-4 border-black p-8">
                    <h2 className="text-2xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-3">
                        All Posts ({posts.length})
                    </h2>
                    <div className="flex flex-col gap-3">
                        {posts.map(post => (
                            <div key={post.id} className="flex items-center justify-between border-2 border-black p-4 hover:bg-[#f5f0e8] transition">
                                <div className="flex-1 min-w-0">
                                    <p className="font-black truncate">{post.title}</p>
                                    <p className="text-xs font-mono text-gray-500">{post.slug} · {post.category}</p>
                                </div>
                                <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                                    <button onClick={() => togglePublish(post)}
                                        className={`text-xs px-3 py-1 font-bold uppercase tracking-widest border-2 border-black transition ${post.published ? 'bg-[#00a88f] text-white' : 'bg-gray-200 text-black'}`}>
                                        {post.published ? 'Live' : 'Draft'}
                                    </button>
                                    <button onClick={() => handleEdit(post)}
                                        className="text-xs px-3 py-1 font-bold uppercase tracking-widest border-2 border-black hover:bg-black hover:text-white transition">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(post.id)}
                                        className="text-xs px-3 py-1 font-bold uppercase tracking-widest border-2 border-[#e8341c] text-[#e8341c] hover:bg-[#e8341c] hover:text-white transition">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </main>
    )
}