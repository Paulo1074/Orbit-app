
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Login from "./pages/auth/Login"
import Feed from "./pages/feed/Feed"
import Explore from "./pages/explore/Explore"
import Profile from "./pages/profile/Profile"
import Chat from "./pages/chat/Chat"
import CreatePost from "./pages/post/CreatePost"

export default function App(){

return(
<BrowserRouter>

<Routes>

<Route path="/" element={<Login/>}/>
<Route path="/feed" element={<Feed/>}/>
<Route path="/explore" element={<Explore/>}/>
<Route path="/profile" element={<Profile/>}/>
<Route path="/chat" element={<Chat/>}/>
<Route path="/create" element={<CreatePost/>}/>

</Routes>

</BrowserRouter>
)

}
