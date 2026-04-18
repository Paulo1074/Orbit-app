import { useState, useEffect, ChangeEvent, useRef } from "react"
import Navbar from "../../components/layout/Navbar"

export default function Profile() {
  const ra = localStorage.getItem("orbitUser") || ""

  const [perfil, setPerfil] = useState({
    username: ra,
    nome: "",
    bio: "",
    avatar: "",
    seguidores: 0,
    seguindo: 0,
  })

  const [editando, setEditando] = useState(false)
  const [salvo, setSalvo] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem("orbitProfile")
    if (saved) {
      try { setPerfil(JSON.parse(saved)) }
      catch { console.log("Erro ao carregar perfil") }
    }
  }, [])

  function salvarPerfil() {
    localStorage.setItem("orbitProfile", JSON.stringify(perfil))
    setEditando(false)
    setSalvo(true)
    setTimeout(() => setSalvo(false), 2000)
  }

  function cancelar() {
    const saved = localStorage.getItem("orbitProfile")
    if (saved) setPerfil(JSON.parse(saved))
    setEditando(false)
  }

  function trocarFoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string")
        setPerfil(p => ({ ...p, avatar: reader.result as string }))
    }
    reader.readAsDataURL(file)
  }

  const initials = (perfil.nome || perfil.username || "?")
    .slice(0, 2).toUpperCase()

  return (
    <div className="page profile-page">
      <div className="profile">

        {/* AVATAR */}
        <div className="profile-avatar-wrap">
          {perfil.avatar
            ? <img src={perfil.avatar} className="profile-avatar-img" alt="avatar" />
            : <div className="profile-avatar-placeholder">{initials}</div>
          }
          {editando && (
            <button
              className="profile-avatar-edit"
              onClick={() => fileRef.current?.click()}
              title="Trocar foto"
            >✎</button>
          )}
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={trocarFoto}
          style={{ display: "none" }}
        />

        {/* NOME E RA */}
        {editando ? (
          <div className="profile-fields">
            <input
              placeholder="Seu nome"
              value={perfil.nome}
              onChange={e => setPerfil(p => ({ ...p, nome: e.target.value }))}
            />
            <input
              placeholder="Username"
              value={perfil.username}
              onChange={e => setPerfil(p => ({ ...p, username: e.target.value }))}
            />
            <textarea
              placeholder="Escreva sua bio..."
              value={perfil.bio}
              rows={3}
              onChange={e => setPerfil(p => ({ ...p, bio: e.target.value }))}
            />
          </div>
        ) : (
          <div className="profile-info">
            {perfil.nome && <h2 className="profile-nome">{perfil.nome}</h2>}
            <span className="profile-ra">@{perfil.username}</span>
            <p className="profile-bio">
              {perfil.bio || "Adicione uma bio"}
            </p>
          </div>
        )}

        {/* STATS */}
        <div className="profile-stats">
          <div className="profile-stat">
            <strong>{perfil.seguidores}</strong>
            <span>Seguidores</span>
          </div>
          <div className="profile-stat-divider" />
          <div className="profile-stat">
            <strong>{perfil.seguindo}</strong>
            <span>Seguindo</span>
          </div>
        </div>

        {/* BOTÕES */}
        {editando ? (
          <div className="profile-btn-row">
            <button className="btn-cancelar" onClick={cancelar}>Cancelar</button>
            <button className="btn-salvar" onClick={salvarPerfil}>Salvar</button>
          </div>
        ) : (
          <button className="btn-editar" onClick={() => setEditando(true)}>
            Editar Perfil
          </button>
        )}

        {salvo && <span className="profile-salvo">✓ Perfil salvo!</span>}

      </div>

      <Navbar />
    </div>
  )
}