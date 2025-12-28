import { useParams } from "react-router-dom"
import Header from "../../Components/Header"
import ContainerMenu from "../../Container/MenuContainer"
import { useGetRestaurantQuery } from  '../../Models/api'
import Loader from "../../Components/Loader"

const Restaurents = () =>{
    const { id } = useParams()
    const { data: restaurants, isLoading, isError } = useGetRestaurantQuery()

    if(isLoading)return <Loader />
    if(isError ||  !restaurants)return <p>Erro</p>


    const restaurente = restaurants.find(r=>r.id=== Number(id))

    return(
        <>
            {restaurente && (
                <Header image={restaurente.capa} name={restaurente.titulo} type={restaurente.tipo}/>)}
            <ContainerMenu />
        </>
    )
}




export default Restaurents