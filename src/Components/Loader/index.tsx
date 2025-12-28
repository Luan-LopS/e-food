import { BarLoader } from "react-spinners"
import { ContenLoader } from "./styled"

const Loader = () =>{
    
    return(
        <ContenLoader>
            <BarLoader  color="#E66767"/>
        </ContenLoader>
    )
}

export default Loader