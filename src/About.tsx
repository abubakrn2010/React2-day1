
import axios from 'axios'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Modal from './Modal'
import { useNavigate } from 'react-router'

const userSchema = z.object({
  name: z.string().min(2, "Minimum 2 letters").max(20, "Maximum 20 letters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(4, "Minimum 4 characters"),
  role: z.string().refine((value) => value === "user" || value === "admin", "Select a valid role"),
  city: z.string().min(2, "Minimum 2 letters"),
})

interface UserForm {
  name: string
  email: string
  password: string
  role: string
  city: string
}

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
  const [elem, setelem] = useState<User>({ id: 0, name: '', email: '', role: '', city: '' })
  const [info, setinfo] = useState<User>({ id: 0, name: '', email: '', role: '', city: '' })

  const navigate = useNavigate()

  const headers = {
    Authorization: 'Bearer ' + localStorage.getItem('access_token')
  }

  const { register, handleSubmit, reset, formState: { errors } } = useForm<UserForm>({
    resolver: zodResolver(userSchema),
    defaultValues: { name: "", email: "", password: "", role: "user", city: "" },
  })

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
      const { data } = await axios.get<User>(api + '/' + id, { headers })
      setinfo(data)
      setmodalinfo(true)
    } catch (error) {
      console.log(error)
    }
  }

  async function addUser(newUser: UserForm) {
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

  const AddSubmit = (values: UserForm) => {
    const newUser = {
      name: values.name,
      email: values.email,
      password: values.password,
      role: values.role,
      city: values.city
    }

    addUser(newUser)
    setmodaladd(false)
    reset()
  }

  const EditSubmit = (e: any) => {
    e.preventDefault()

    const updateUser = {
      name: e.target.name.value,
      email: e.target.email.value,
      role: e.target.role.value,
      city: e.target.city.value
    }

    editUser(updateUser)
    setelem({ id: 0, name: '', email: '', role: '', city: '' })
    setmodaledit(false)
  }

  function handleOpenEdit(user: User) {
    setelem(user)
    setmodaledit(true)
  }

  function handleOpenAdd() {
    reset()
    setmodaladd(true)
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
            <button onClick={Logout} className="rounded-lg bg-red-600 px-5 py-3 text-white hover:bg-red-700">
              Logout
            </button>

            <button onClick={handleOpenAdd} className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700">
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
                <tr key={el.id} className="border-t hover:bg-gray-50">
                  <td className="p-4">{el.id}</td>
                  <td className="p-4 font-medium">{el.name}</td>
                  <td className="p-4">{el.email}</td>
                  <td className="p-4">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">{el.role}</span>
                  </td>
                  <td className="p-4">{el.city}</td>

                  <td className="flex gap-2 p-4">
                    <button onClick={() => getUserById(el.id)} className="rounded bg-green-600 px-3 py-2 text-white hover:bg-green-700">
                      Info
                    </button>

                    <button onClick={() => handleOpenEdit(el)} className="rounded bg-yellow-500 px-3 py-2 text-white hover:bg-yellow-600">
                      Edit
                    </button>

                    <button onClick={() => deleteUser(el.id)} className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700">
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

          <form onSubmit={handleSubmit(AddSubmit)} className="grid gap-4">
            <div>
              <input {...register("name")} className="w-full rounded-lg border p-3" type="text" placeholder="Name" />
              {errors.name && <p className="text-red-500">{errors.name.message}</p>}
            </div>

            <div>
              <input {...register("email")} className="w-full rounded-lg border p-3" type="email" placeholder="Email" />
              {errors.email && <p className="text-red-500">{errors.email.message}</p>}
            </div>

            <div>
              <input {...register("password")} className="w-full rounded-lg border p-3" type="password" placeholder="Password" />
              {errors.password && <p className="text-red-500">{errors.password.message}</p>}
            </div>

            <div>
              <select {...register("role")} className="w-full rounded-lg border p-3">
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
              {errors.role && <p className="text-red-500">{errors.role.message}</p>}
            </div>

            <div>
              <input {...register("city")} className="w-full rounded-lg border p-3" type="text" placeholder="City" />
              {errors.city && <p className="text-red-500">{errors.city.message}</p>}
            </div>

            <div className="flex gap-3">
              <button type="submit" className="flex-1 rounded-lg bg-blue-600 py-3 text-white">Add User</button>
              <button type="button" onClick={() => setmodaladd(false)} className="flex-1 rounded-lg bg-gray-200 py-3">Cancel</button>
            </div>
          </form>
        </Modal>

        <Modal open={modaledit}>
          <h2 className="mb-5 text-2xl font-bold">Edit User</h2>

          <form onSubmit={EditSubmit} className="grid gap-4">
            <input defaultValue={elem.name} name="name" className="w-full rounded-lg border p-3" type="text" placeholder="Name" required />

            <input defaultValue={elem.email} name="email" className="w-full rounded-lg border p-3" type="email" placeholder="Email" required />

            <select defaultValue={elem.role} name="role" className="w-full rounded-lg border p-3" required>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <input defaultValue={elem.city} name="city" className="w-full rounded-lg border p-3" type="text" placeholder="City" required />

            <div className="flex gap-3">
              <button type="submit" className="flex-1 rounded-lg bg-blue-600 py-3 text-white">Save Changes</button>
              <button type="button" onClick={() => setmodaledit(false)} className="flex-1 rounded-lg bg-gray-200 py-3">Cancel</button>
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
