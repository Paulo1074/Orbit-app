import { useState, useRef } from "react"
import Navbar from "../../components/layout/Navbar"
import Post from "../../components/post/Post"
import { posts as initialPosts } from "../../data/posts"

type FeedPost = {
  id: number
  user: string
  text: string
  image?: string | null
}

export default function Feed() {
  const [posts, setPosts] = useState<FeedPost[]>(initialPosts)
  const [text, setText] = useState("")
  const [image, setImage] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const loggedUser = localStorage.getItem("orbitUser") ?? "Você"

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => setImage(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  function handlePost() {
    if (!text.trim() && !image) return
    const newPost: FeedPost = {
      id: Date.now(),
      user: loggedUser,
      text,
      image,
    }
    setPosts([newPost, ...posts])
    setText("")
    setImage(null)
    if (fileRef.current) fileRef.current.value = ""
  }

  return (
    <div className="page">

      <div className="new-post">
        <textarea
          placeholder="O que está acontecendo no campus?"
          value={text}
          onChange={e => setText(e.target.value)}
          maxLength={280}
        />

        {image && (
          <div style={{ position: "relative" }}>
            <img src={image} className="post-image" alt="preview" />
            <button
              onClick={() => { setImage(null); if (fileRef.current) fileRef.current.value = "" }}
              className="remove-image"
            >✕</button>
          </div>
        )}

        <div className="post-controls">
          <button className="attach-btn" onClick={() => fileRef.current?.click()}>
            📎 Foto
          </button>
          <span className="char-count">{text.length}/280</span>
          <button
            onClick={handlePost}
            disabled={!text.trim() && !image}
          >
            Postar
          </button>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleImage}
          style={{ display: "none" }}
        />
      </div>

      {posts.map(p => (
        <Post
          key={p.id}
          user={p.user}
          text={p.text}
          image={p.image ?? undefined}
          isOwner={p.user === loggedUser}
          onDelete={(id) => setPosts(posts.filter(post => post.id !== p.id))}
          id={p.id}
        />
      ))}

      <Navbar />
    </div>
  )
}