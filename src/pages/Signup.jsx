import { Link,useNavigate} from "react-router-dom"
import { useState } from "react"
import { Navigate } from "react-router-dom"


function Signup(props) {

    const navigate = useNavigate()
    const users = props.users
    const setusers = props.setusers

    const [eusername, setEusername] = useState("")
    const [epassword, setEpassword] = useState("")

    function handleUsername(evt) {
        setEusername(evt.target.value)
    }

    function handlePassword(evt) {
        setEpassword(evt.target.value)
    }

    function handleSignup() {
        setusers([...users, { username: eusername, password: epassword }])
        navigate("/")
    }


    return (
        <div className="bg-black p-16">
            <div className="bg-[#EFEFEF] p-6 rounded-md">
                <h1 className="text-3xl font-semibold">Hey Hi 👋</h1>
                <p>You can Signup here :)</p>
                <div className="flex flex-col gap-3 my-3">
                    <input type="text"
                        className="border rounded-md border-black p-1 bg-transparent w-56"
                        placeholder="username"
                        onChange={handleUsername} />
                    <input type="text"
                        className="border rounded-md border-black p-1 bg-transparent w-56"
                        placeholder="password"
                        onChange={handlePassword} />
                    <input type="text"
                        className="border rounded-md border-black p-1 bg-transparent w-56"
                        placeholder="confirm password" />
                    <button className="bg-[#FCA201] w-24 p-1 rounded-md"
                        onClick={handleSignup}>Sign Up</button>
                </div>
                <h1>Already have an account? <Link to={"/"} className="underline">Login</Link></h1>
            </div>
        </div>
    )
}

export default Signup