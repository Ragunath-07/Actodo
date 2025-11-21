import { useState } from "react"
import TodoAddform from "./TodoAddform"
import TodoList from "./TodoList"


function TodoContainer() {

    const [activityArr, setactivityArr] = useState([{
        id: 1,
        activity: "Wake up at 7"
    },
    {
        id: 2,
        activity: "Have a shower"

    }
    ])

    return (
        <div>
            <div className="flex gap-5 flex-wrap">
            <TodoAddform activityArr={activityArr} setactivityArr={setactivityArr}/>
            <TodoList activityArr={activityArr} setactivityArr={setactivityArr}/>
            </div>
        </div>
    )
}

export default TodoContainer