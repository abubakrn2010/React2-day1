
import axios from 'axios'
import { useEffect, useState } from 'react'
import Modal from './Modal'
import { useNavigate } from 'react-router'

interface User {
  id: number
  name: string
  email: string
  role: string
  city: string
}

const About = () => {
  const api = 'https://test-swagger-2ph6.onrender.com/users'

  const [data, setdata] = useState<User[]>([])
  const [modaladd, setmodaladd] = useState(false)
  const [modaledit, setmodaledit] = useState(false)
  const [modalinfo, setmodalinfo] = useState(false)

  const [elem, setelem] = useState<User>({id: 0,name: '',email: '',role: '',city: ''})

  const [info, setinfo] = useState<User>({id: 0,name: '',email: '',role: '',city: ''})

  const navigate = useNavigate()

  const headers = {
    Authorization: 'Bearer ' + localStorage.getItem('access_token')
  }

  function Logout() {
    localStorage.removeItem('access_token')
    navigate('/login')
  }

  async function getUsers() {
    try {
      const { data } = await axios.get<User[]>(api, { headers })
      setdata(data)
    } catch (error) {
      console.log(error)
    }
  }

  async function getUserById(id: number) {
    try {
      const { data } = await axios.get(api + '/' + id, { headers })
      setinfo(data)
      setmodalinfo(true)
    } catch (error) {
      console.log(error)
    }
  }

  async function addUser(newUser: any) {
    try {
      await axios.post(api, newUser, { headers })
      getUsers()
    } catch (error) {
      console.log(error)
    }
  }

  async function editUser(updateUser: any) {
    try {
      await axios.put(api + '/' + elem.id, updateUser, { headers })
      getUsers()
    } catch (error) {
      console.log(error)
    }
  }

  async function deleteUser(id: number) {
    try {
      await axios.delete(api + '/' + id, { headers })
      getUsers()
    } catch (error) {
      console.log(error)
    }
  }

  function AddSubmit(e: any) {
    e.preventDefault()

    const newUser = {
      name: e.target.name.value,
      email: e.target.email.value,
      password: e.target.password.value,
      role: e.target.role.value,
      city: e.target.city.value
    }

    addUser(newUser)
    e.target.reset()
    setmodaladd(false)
  }

  function EditSubmit(e: any) {
    e.preventDefault()

    const updateUser = {
      name: e.target.name.value,
      email: e.target.email.value,
      role: e.target.role.value,
      city: e.target.city.value
    }

    editUser(updateUser)
    setmodaledit(false)
  }

  function handleOpenEdit(user: User) {
    setelem(user)
    setmodaledit(true)
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
     <div className="mx-auto max-w-6xl">

   <div className="mb-6 flex items-center justify-between">
     <div>
   <h1 className="text-3xl font-bold text-gray-800">Users</h1>
   <p className="mt-1 text-gray-500">Manage all users</p>
     </div>

     <div className="flex gap-3">
   <button onClick={Logout} className="rounded-lg bg-red-600 px-5 py-3 text-white">
     Logout
   </button>

   <button onClick={() => setmodaladd(true)} className="rounded-lg bg-blue-600 px-5 py-3 text-white">
     + Add User
   </button>
     </div>
   </div>

   <div className="overflow-x-auto rounded-xl bg-white shadow">
     <table className="w-full text-left">
   <thead className="bg-gray-50 text-gray-600">
     <tr>
   <th className="p-4">ID</th>
   <th className="p-4">Name</th>
   <th className="p-4">Email</th>
   <th className="p-4">Role</th>
   <th className="p-4">City</th>
   <th className="p-4">Actions</th>
     </tr>
   </thead>

   <tbody>
     {data.map((el) => (
   <tr key={el.id} className="border-t">
     <td className="p-4">{el.id}</td>
     <td className="p-4 font-medium">{el.name}</td>
     <td className="p-4">{el.email}</td>
     <td className="p-4">
   <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
     {el.role}
   </span>
     </td>
     <td className="p-4">{el.city}</td>

     <td className="flex gap-2 p-4">
   <button onClick={() => getUserById(el.id)} className="rounded bg-green-600 px-3 py-2 text-white">
     Info
   </button>

   <button onClick={() => handleOpenEdit(el)} className="rounded bg-yellow-500 px-3 py-2 text-white">
     Edit
   </button>

   <button onClick={() => deleteUser(el.id)} className="rounded bg-red-600 px-3 py-2 text-white">
     Delete
   </button>
     </td>
   </tr>
     ))}
   </tbody>
     </table>
   </div>

   <Modal open={modaladd}>
     <h2 className="mb-5 text-2xl font-bold">Add User</h2>

     <form onSubmit={AddSubmit} className="grid gap-4">
   <input name="name" type="text" placeholder="Name" className="w-full rounded-lg border p-3" />

   <input name="email" type="email" placeholder="Email" className="w-full rounded-lg border p-3" />

   <input name="password" type="password" placeholder="Password" className="w-full rounded-lg border p-3" />

   <select name="role" className="w-full rounded-lg border p-3">
     <option value="user">User</option>
     <option value="admin">Admin</option>
   </select>

   <input name="city" type="text" placeholder="City" className="w-full rounded-lg border p-3" />

   <div className="flex gap-3">
     <button type="submit" className="flex-1 rounded-lg bg-blue-600 py-3 text-white">
   Add User
     </button>

     <button type="button" onClick={() => setmodaladd(false)} className="flex-1 rounded-lg bg-gray-200 py-3">
   Cancel
     </button>
   </div>
     </form>
   </Modal>

   <Modal open={modaledit}>
     <h2 className="mb-5 text-2xl font-bold">Edit User</h2>

     <form onSubmit={EditSubmit} className="grid gap-4">
   <input name="name" defaultValue={elem.name} type="text" placeholder="Name" className="w-full rounded-lg border p-3" />

   <input name="email" defaultValue={elem.email} type="email" placeholder="Email" className="w-full rounded-lg border p-3" />

   <select name="role" defaultValue={elem.role} className="w-full rounded-lg border p-3">
     <option value="user">User</option>
     <option value="admin">Admin</option>
   </select>

   <input name="city" defaultValue={elem.city} type="text" placeholder="City" className="w-full rounded-lg border p-3" />

   <div className="flex gap-3">
     <button type="submit" className="flex-1 rounded-lg bg-blue-600 py-3 text-white">
   Save Changes
     </button>

     <button type="button" onClick={() => setmodaledit(false)} className="flex-1 rounded-lg bg-gray-200 py-3">
   Cancel
     </button>
   </div>
     </form>
   </Modal>

   <Modal open={modalinfo}>
     <h2 className="mb-5 text-2xl font-bold">User Information</h2>

     <div className="space-y-3">
   <p>Name: {info.name}</p>
   <p>Email: {info.email}</p>
   <p>Role: {info.role}</p>
   <p>City: {info.city}</p>
     </div>

     <button onClick={() => setmodalinfo(false)} className="mt-6 rounded-lg bg-gray-200 px-4 py-2">
   Close
     </button>
   </Modal>

     </div>
    </div>
  )
}

export default About
