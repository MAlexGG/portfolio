import { createHashRouter } from "react-router"
import App from "../App"
import Aboutme from "../pages/aboutme/Aboutme"
import Projects from "../pages/projects/Projects"
import Tools from "../pages/tools/Tools"
import Education from "../pages/education/Education"
import Sustainability from "../pages/sustainability/Sustainability"
import Pedagogical from "../pages/pedagogical/Pedagogical"
import Project from "../pages/project/Project"
import Professional from "../pages/professional/Professional"
import NotFound from "../pages/notfound/NotFound"
import Talks from "../pages/talks/Talks"

const router = createHashRouter([
  { path:"/", element:<App/> },
  { path:"/aboutme", element:<Aboutme/> }, 
  { path:"/projects", element:<Projects/> },
  { path:"/pedagogical", element:<Pedagogical/> },
  { path:"/professional-personal", element:<Professional/> },
  { path:"/project/:id", element:<Project/> },
  { path:"/tools", element:<Tools/> },
  { path:"/sustainability", element:<Sustainability/>},
  { path:"/outreach-community", element:<Talks/>},
  { path:"/education", element:<Education/>},
  { path:"*", element:<NotFound/> }
])
 
export default router