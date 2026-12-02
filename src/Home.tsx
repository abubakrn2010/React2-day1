
import axios from 'axios'
import { useEffect, useState } from 'react'

interface Product {
  id: number
  name: string
  image: string
}

interface Catalog {
  id: number
  name: string
}

interface ProductResponse {
  data: Product[]
  totalPages: number
}

const Home = () => {
  const api = 'https://test-swagger-2ph6.onrender.com/products'
  const catalogApi = 'https://test-swagger-2ph6.onrender.com/catalogs'

  const [data, setdata] = useState<Product[]>([])
  const [catalog, setcatalog] = useState<Catalog[]>([])
  const [catalogId, setcatalogId] = useState<string>('')
  const [datatotalpage, setdatatalpage] = useState<number>(5)
  const [datapage, setdatapage] = useState<number>(1)
  const [datalimit, setdatalimit] = useState<number>(5)

  async function getUser() {
    try {
      const { data } = await axios.get<ProductResponse>(api + `?page=${datapage}&limit=${datalimit}${catalogId ? `&catalogId=${catalogId}` : ''}`, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('access_token')
        }
      })

      setdata(data.data)
      setdatatalpage(data.totalPages)

      if (datapage > data.totalPages) {
        setdatapage(data.totalPages)
      }
    } catch (error) {
      console.error(error)
    }
  }

  async function getCatalog() {
    try {
      const { data } = await axios.get<Catalog[]>(catalogApi)
      setcatalog(data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getUser()
  }, [datapage, datalimit, catalogId])

  useEffect(() => {
    getCatalog()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-6 text-3xl font-bold text-gray-800">Products</h1>

        <div className="mb-6 flex flex-wrap items-center gap-4 p-4">
          <select value={catalogId} onChange={(e) => { setcatalogId(e.target.value); setdatapage(1) }} className="rounded-lg border p-3">
            <option value="">All Catalogs</option>
            {catalog.map((el) => <option key={el.id} value={el.id}>{el.name}</option>)}
          </select>

          <select value={datalimit} onChange={(e) => { setdatalimit(Number(e.target.value)); setdatapage(1) }} className="rounded-lg border p-3">
            <option value="5">5 Products</option>
            <option value="10">10 Products</option>
            <option value="20">20 Products</option>
            <option value="50">50 Products</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.map((el) => (
            <div key={el.id} className="rounded-lg bg-white p-5 shadow">
              <img src={el.image} alt={el.name} className="mb-4 h-48 w-full rounded-lg object-cover" />
              <h2 className="mb-3 text-xl font-bold text-gray-800">{el.name}</h2>
              <p className="text-gray-500">Product ID: {el.id}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button onClick={() => setdatapage(datapage - 1)} className="rounded-lg bg-white px-4 py-2 shadow">Previous</button>

          {Array(datatotalpage).fill(0).map((_, i) => i + 1).map((el) => (
            <button key={el} onClick={() => setdatapage(el)} className={`rounded-lg px-4 py-2 ${datapage === el ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 shadow'}`}>{el}</button>
          ))}

          <button onClick={() => setdatapage(datapage + 1)} className="rounded-lg bg-white px-4 py-2 shadow">Next</button>
        </div>

      </div>
    </div>
  )
}

export default Home
