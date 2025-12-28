import Loader from '../../Components/Loader'
import Restaurent from '../../Components/Restaurant'
import { ContainerUl } from '../../GlobalStyles'
import { useGetRestaurantQuery } from '../../Models/api'


const Container = () =>{
    const {data: restaurants, isLoading, error} = useGetRestaurantQuery()

    if(isLoading){
      return <Loader />
    }

    if(error || !restaurants){
      return <p>Erro</p>
    }

    return(
      <ContainerUl home={true}>
          {restaurants.map((item)=>(
            <Restaurent key={item.id} home descricao={item.descricao}  
            emphasis={item.destacado} id={item.id} image={item.capa} title={item.titulo}
            type={item.tipo} rating={item.avaliacao}  />))}
      </ContainerUl>
  )
}

export default Container