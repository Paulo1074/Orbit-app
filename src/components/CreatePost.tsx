import { useState } from "react"

type Props = {
  onPost: (text: string, image?: string) => void
}

export default function CreatePost({ onPost }: Props) {
  const [text, setText] = useState("")
  const [image, setImage] = useState<string | undefined>()

  function handleImage(e: any) {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => setImage(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  function handleSubmit() {
    if (!text.trim()) return
    onPost(text, image)
    setText("")
    setImage(undefined)
  }

  function removeImage() {
    setImage(undefined)
  }

  return (
    <div className="new-post">
      <textarea
        placeholder="Compartilhe algo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {image && (
        <div className="preview-container">
          <img src={image} className="preview" />
          <button className="remove-image" onClick={removeImage}>
            ✕
          </button>
        </div>
      )}

      <div className="post-controls">
        <input type="file" onChange={handleImage} />
        <button onClick={handleSubmit}>Postar</button>
      </div>
    </div>
  )
}