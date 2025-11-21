import { useState } from "react"
import TodoItem from "./TodoItem"

function TodoList(props) {

    const activityArr = props.activityArr
    const setactivityArr = props.setactivityArr

    return (
        <div className="bg-[#BDB4EA] p-2 rounded-md flex-grow">
            <h1 className="text-2xl font-semibold">Today's Activity</h1>
            {activityArr.length == 0 ? <p className="mt-1">You haven't add any Activity</p> : ""}
            {
                activityArr.map(function (item, index) {
                    return (
                        <TodoItem id={item.id} item={item} index={index} activityArr={activityArr} setactivityArr={setactivityArr} />
                    )
                })
            }
        </div>
    )
}

export default TodoList