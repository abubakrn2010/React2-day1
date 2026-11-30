
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router'

const Info = () => {
  const api = 'https://to-dos-api.softclub.tj/api/to-dos'
  const imgapi = 'https://to-dos-api.softclub.tj/images/'

  const { id } = useParams()
  const [user, setuser] = useState<any>(null)

  async function getUser() {
    try {
      const { data } = await axios.get(api)
      setuser(data.data.find((el: any) => el.id == id))
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getUser()
  }, [id])

  if (!user) return <h1>Loading...</h1>

  return (
    <div className='border p-5 w-[400px]'>
      <img src={imgapi + user?.images?.[0]?.imageName} alt="" />
      <h1>{user.name}</h1>
      <h2>{user.description}</h2>
      <h2>{user.isCompleted ? 'Active' : 'Inactive'}</h2>
    </div>
  )
}

export default Info
