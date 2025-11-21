import { useLocation } from "react-router-dom"
import Header from "../components/Header"
import Card from "../components/Card"
import TodoContainer from "../components/TodoContainer"

function Landing(){
    const data = useLocation()

    return(
        <div className="bg-black p-16">
      <div className="bg-[#EFEFEF] p-8 border rounded-md">

        {/*Header Section*/}
        <Header name={data.state.user}/>

        {/*Card Section*/}
        <div className="flex justify-between gap-7 my-5 flex-wrap">
          <Card bgcolor={"#8272DA"} title={"23°"} subtitle={"Cuddalore"} />
          <Card bgcolor={"#FD6663"} title={"November"} subtitle={"8:18:06"} />
          <Card bgcolor={"#FCA201"} title={"Built Using"} subtitle={"React"} />
        </div>

        {/*Todo Container Section*/}
        <TodoContainer/>
        
      </div>
    </div>
    )
}

export default Landing