import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'

const Info = () => {
  const api = 'https://test-swagger-2ph6.onrender.com/catalogs'
  const { id } = useParams()
  const navigate = useNavigate()
  const [user, setuser] = useState<any>(null)

  async function getUser() {
    try {
      const { data } = await axios.get(`${api}/${id}`)
      setuser(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getUser()
  }, [id])

  if (!user) return <h1>NO user yet</h1>;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">
      <div className="bg-white p-8 rounded-xl shadow-md border w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
        <p className="text-gray-500 mt-3">{user.slug}</p>

        <button
          onClick={() => navigate('/')}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg mt-6 hover:bg-blue-700"
        >
          Back
        </button>
      </div>
    </div>
  )
}

export default Info