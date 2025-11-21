function Card(props) {
    return (
            <div className="px-10 py-5 border rounded-md text-center flex-grow" style={{backgroundColor:props.bgcolor}}>
                <h1 className="text-2xl font-semibold">{props.title}</h1>
                <p className="font-semibold">{props.subtitle}</p>
            </div>
    )
}

export default Card