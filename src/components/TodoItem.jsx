function TodoItem(props) {

    const activityArr = props.activityArr
    const setactivityArr = props.setactivityArr

    function handleDelete(delId) {
        const temarr = activityArr.filter(function (item) {
            if (item.id == delId) {
                return false
            }
            else {
                return true
            }
        })

        setactivityArr(temarr)
    }

    return (
        <div className="flex justify-between">
            <p className="mt-1">{props.index + 1}.{props.item.activity}</p>
            <button className="text-red-600" onClick={() => handleDelete(props.id)}>Delete</button>
        </div>
    )
}

export default TodoItem