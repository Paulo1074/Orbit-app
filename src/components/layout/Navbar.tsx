
import {FiHome,FiSearch,FiPlusSquare,FiMessageCircle,FiUser} from "react-icons/fi"
import {useNavigate} from "react-router-dom"

export default function Navbar(){

const nav = useNavigate()

return(

<div className="navbar">

<FiHome onClick={()=>nav("/feed")}/>
<FiSearch onClick={()=>nav("/explore")}/>
<FiPlusSquare onClick={()=>nav("/create")}/>
<FiMessageCircle onClick={()=>nav("/chat")}/>
<FiUser onClick={()=>nav("/profile")}/>

</div>

)

}
