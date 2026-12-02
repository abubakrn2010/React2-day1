
import { saveToken } from "./token"
import axios from "axios"
import { useNavigate } from "react-router"

const api = "https://test-swagger-2ph6.onrender.com"

const Login = () => {
  const navigate = useNavigate()

  async function LoginFn(obj: any) {
    try {
      const { data } = await axios.post(api + "/auth/login", obj)

      console.log(data)

      if (data.token) {
        saveToken(data.token)
        navigate("/")
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(error.response?.data)
      }
    }
  }

  function handleSubmit(e: any) {
    e.preventDefault()

    const obj = {
      email: e.target.email.value,
      password: e.target.password.value,
    }

    LoginFn(obj)
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="grid w-[250px] mx-auto gap-5">
        <input className="rounded-2xl border-2 p-2" type="email" name="email" placeholder="Email" required />
        <input className="rounded-2xl border-2 p-2" type="password" name="password" placeholder="Password" required />
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default Login 
