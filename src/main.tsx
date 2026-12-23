import {createRoot} from "react-dom/client"
import {Jobs} from "./Jobs"
import "./style.css"
import "./experience.css"
createRoot(document.getElementById("root")!).render(<div><main><header>Compass NZ</header><article><Jobs es={false} radar={false}/></article></main></div>)