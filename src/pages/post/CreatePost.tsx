
import {useState} from "react"
import Navbar from "../../components/layout/Navbar"

export default function CreatePost(){

const [text,setText]=useState("")

function publish(){

if(text){
alert("Post publicado: "+text)
setText("")
}

}

return(

<div className="page">

<h2>Criar Post</h2>

<textarea value={text} onChange={e=>setText(e.target.value)}
placeholder="O que está acontecendo na faculdade?"/>

<button onClick={publish}>Publicar</button>

<Navbar/>

</div>

)

}
