import axios from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

const Home = () => {
  const api = 'https://test-swagger-2ph6.onrender.com/catalogs'
  const [data, setdata] = useState<any[]>([])
  const navigate = useNavigate()

  async function getUser() {
    try {
      const { data } = await axios.get(api)
      setdata(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getUser()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Catalogs</h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {data.map((el) => (
          <div key={el.id} className="bg-white p-5 rounded-xl shadow-sm border hover:shadow-md transition">
            <h2 className="text-xl font-semibold text-gray-800">{el.name}</h2>
            <p className="text-gray-500 mt-2">{el.slug}</p>

            <button
              onClick={() => navigate(`/Info/${el.id}`)}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg mt-5 hover:bg-blue-700"
            >
              Info
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home