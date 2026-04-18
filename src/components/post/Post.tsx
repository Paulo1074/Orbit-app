import { useState } from "react"
import { FiHeart, FiMessageCircle, FiShare2, FiTrash2, FiSend } from "react-icons/fi"

type Props = {
  id: number
  user: string
  text: string
  image?: string
  isOwner?: boolean
  onDelete?: (id: number) => void
}

type Comment = {
  id: number
  user: string
  text: string
}

export default function Post({ id, user, text, image, isOwner, onDelete }: Props) {
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(0)
  const [comments, setComments] = useState<Comment[]>([])
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState("")
  const [shared, setShared] = useState(false)

  const loggedUser = localStorage.getItem("orbitUser") ?? "Você"

  function handleLike() {
    setLikes(l => liked ? l - 1 : l + 1)
    setLiked(!liked)
  }

  function handleComment() {
    if (!commentText.trim()) return
    setComments([...comments, {
      id: Date.now(),
      user: loggedUser,
      text: commentText.trim()
    }])
    setCommentText("")
  }

  function handleShare() {
    const shareText = `${user}: ${text}`
    if (navigator.share) {
      navigator.share({ text: shareText })
    } else {
      navigator.clipboard.writeText(shareText)
      setShared(true)
      setTimeout(() => setShared(false), 2000)
    }
  }

  return (
    <div className="post">

      {/* HEADER */}
      <div className="post-header">
        <div className="avatar" />
        <strong>{user}</strong>
        {isOwner && (
          <button className="delete-btn" onClick={() => onDelete?.(id)}>
            <FiTrash2 />
          </button>
        )}
      </div>

      {/* TEXTO */}
      {text && <p>{text}</p>}

      {/* IMAGEM */}
      {image && <img src={image} className="post-image" alt="post" />}

      {/* AÇÕES */}
      <div className="post-actions">
        <button onClick={handleLike} className={liked ? "liked" : ""}>
          <FiHeart /> {likes > 0 && likes}
        </button>

        <button onClick={() => setShowComments(!showComments)}>
          <FiMessageCircle /> {comments.length > 0 && comments.length}
        </button>

        <button onClick={handleShare} className={shared ? "shared" : ""}>
          <FiShare2 /> {shared ? "Copiado!" : ""}
        </button>
      </div>

      {/* COMENTÁRIOS */}
      {showComments && (
        <div className="comments-section">
          {comments.map(c => (
            <div key={c.id} className="comment">
              <strong>{c.user}</strong>
              <span>{c.text}</span>
            </div>
          ))}

          <div className="comment-input">
            <input
              placeholder="Escreva um comentário..."
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleComment()}
            />
            <button onClick={handleComment} disabled={!commentText.trim()}>
              <FiSend />
            </button>
          </div>
        </div>
      )}

    </div>
  )
}