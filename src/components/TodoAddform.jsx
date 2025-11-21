import { useState } from "react"

function TodoAddform(props){

    const activityArr = props.activityArr
    const setactivityArr = props.setactivityArr

    const [newactivity,setnewactivity] = useState("")

    function handleChange(evt){
        setnewactivity(evt.target.value)
    }

    function Add(){
        setactivityArr([...activityArr,{id:activityArr.length+1,activity:newactivity}])
    }

    return(
        <div className="flex flex-col gap-3">
                <h1 className="text-2xl font-semibold">Manage Activities</h1>
                <div>
                    <input type="text" className="border border-black p-1 bg-transparent" placeholder="Next Activity?"  onChange={handleChange}/>
                    <button className="text-white bg-black p-1 border border-black" onClick={Add}>Add</button>
                </div>
            </div>
    )
}

export default TodoAddform