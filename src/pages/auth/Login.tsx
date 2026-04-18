import { useState } from "react"
import { useNavigate } from "react-router-dom"
import logo from "../../assets/orbit.png"

export default function Login(){

  const [ra, setRa] = useState("")
  const [senha, setSenha] = useState("")
  const [erro, setErro] = useState("")
  const nav = useNavigate()

  function entrar(){
    const raNum = parseInt(ra)

    if (!ra || !senha) {
      setErro("Preencha o RA e a senha.")
      return
    }

    if (isNaN(raNum) || raNum < 40000 || raNum > 50000) {
      setErro("RA inválido. Use um RA Valido.")
      return
    }

    setErro("")
    localStorage.setItem("orbitUser", ra)
    nav("/feed")
  }

  return(
    <div className="login">

      <img src={logo} className="login-logo" alt="Orbit Logo"/>

      <input
        placeholder="RA da faculdade"
        value={ra}
        onChange={e => setRa(e.target.value)}
      />

      <input
        type="password"
        placeholder="Senha"
        value={senha}
        onChange={e => setSenha(e.target.value)}
      />

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <button onClick={entrar}>Entrar</button>

    </div>
  )
}