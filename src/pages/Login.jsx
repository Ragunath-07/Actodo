import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Navigate } from "react-router-dom"

function Login(props) {

    const users = props.users
    const setusers = props.setusers
    const navigate = useNavigate()

    const [eusername, setEusername] = useState("")
    const [epassword, setEpassword] = useState("")
    const [ruser, setRuser] = useState(true)

    function handleUsername(evt) {
        setEusername(evt.target.value)
    }

    function handlePassword(evt) {
        setEpassword(evt.target.value)
    }

    function handleLogin() {

        var userfound = false

        users.forEach(function (item) {
            if (item.username === eusername && item.password === epassword) {
                console.log("Login Sucessfully")
                userfound = true
                navigate("/landing",{state:{user:eusername}})
            }
        })
        if (userfound == false) {
            console.log("Login Failed")
            setRuser(false)
        }
    }


    return (
        <div className="bg-black p-16">
            <div className="bg-[#EFEFEF] p-6 rounded-md">
                <h1 className="text-3xl font-semibold">Hey Hi 👋</h1>
                {ruser ? <p className="mt-1">I help you manage your Activities after you login :)</p> : <p className="text-red-600 mt-1">Entered Username or Password is Wrong</p>}
                <div className="flex flex-col gap-3 my-3">
                    <input type="text"
                        className="border rounded-md border-black p-1 bg-transparent w-56"
                        placeholder="username" onChange={handleUsername} />
                    <input type="text"
                        className="border rounded-md border-black p-1 bg-transparent w-56"
                        placeholder="password" onChange={handlePassword} />
                    <button className="bg-[#8272DA] w-24 p-1 rounded-md" onClick={handleLogin}>Login</button>
                </div>
                <h1>Don't have an account? <Link to={"/signup"} className="underline">Sign Up</Link></h1>
            </div>
        </div>
    )
}

export default Login