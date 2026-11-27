
import axios from "axios"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import Modal from "../../Modal"
import Crud from "../../Crud"

const userSchema = z.object({
  name: z.string().min(2, "Minimum 2 letters").max(20, "Maximum 20 letters"),
  description: z.string().min(5, "Minimum 5 letters").max(100, "Maximum 100 letters"),
  file: z.custom<FileList>((files) => typeof FileList !== "undefined" && files instanceof FileList && files.length > 0, "Image is required"),
})

type UserForm = z.infer<typeof userSchema>

type User = {
  id: number
  name: string
  description: string
  images: { imageName: string }[]
}

const Reviy = () => {
  const api = "https://to-dos-api.softclub.tj/api/to-dos"
  const imgapi = "https://to-dos-api.softclub.tj/images/"

  const [data, setdata] = useState<User[]>([])
  const [modaladd, setmodaladd] = useState(false)
  const [modaledit, setmodaledit] = useState(false)
  const [elem, setelem] = useState({ id: null, name: "", description: "" })

  const { register, handleSubmit, reset, formState: { errors } } = useForm<UserForm>({
    resolver: zodResolver(userSchema),
    defaultValues: { name: "", description: "" },
  })

  async function getUsers() {
    try {
      const { data } = await axios.get(api)
      setdata(data.data)
    } catch (error) {
      console.log(error)
    }
  }

  async function adduser(newuser: FormData) {
    try {
      await axios.post(api, newuser)
       getUsers()
    } catch (error) {
      console.log(error)
    }
  }

  async function edituser(upuser: any) {
    try {
      await axios.put(api, upuser)
      getUsers()
    } catch (error) {
      console.log(error)
    }
  }

  async function handleDelete(id: number) {
    try {
      await axios.delete(`${api}?id=${id}`)
       getUsers()
    } catch (error) {
      console.log(error)
    }
  }

  const AddSubmit = (values: UserForm) => {
    const formdata = new FormData()
    formdata.append("Name", values.name)
    formdata.append("Description", values.description)
    formdata.append("Images", values.file[0])
    adduser(formdata)
    setmodaladd(false)
    reset()
  }

  const EditSubmit = (e: any) => {
    e.preventDefault()
    const upuser = {
      id: elem.id,
      name: e.target.name.value,
      description: e.target.description.value
    }
    edituser(upuser)
    setelem({ id: null, name: "", description: "" })
    setmodaledit(false)
  }

  function hendleopenedit(user: User) {
  setelem({
    id: user.id,
    name: user.name,
    description: user.description
  })
  setmodaledit(true)
}

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex justify-between">
          <button onClick={() => setmodaladd(true)} className="rounded-lg bg-green-600 px-5 py-3 text-white">+ Add User</button>
        </div>

        <Modal open={modaladd}>
          <h2 className="mb-5 text-xl font-bold">Add New User</h2>
          <form onSubmit={handleSubmit(AddSubmit)} className="grid gap-4">
            <div>
              <input {...register("name")} className="w-full rounded-lg border px-4 py-3" type="text" placeholder="Name" />
              {errors.name && <p className="text-red-500">{errors.name.message}</p>}
            </div>
            

            <div>
              <input {...register("description")} className="w-full rounded-lg border px-4 py-3" type="text" placeholder="Description" />
              {errors.description && <p className="text-red-500">{errors.description.message}</p>}
            </div>

            <div>
              <input {...register("file")} className="w-full rounded-lg border px-4 py-3" type="file" accept="image/*" />
              {errors.file && <p className="text-red-500">{errors.file.message}</p>}
            </div>

            <div className="flex gap-3">
              <button type="submit" className="flex-1 rounded-lg bg-green-600 py-3 text-white">Add User</button>
              <button type="button" onClick={() => { setmodaladd(false)  }} className="flex-1 rounded-lg bg-gray-200 py-3">Cancel</button>
            </div>
          </form>
        </Modal>

        <Modal open={modaledit}>
          <h2 className="mb-5 text-xl font-bold">Edit User</h2>
          <form onSubmit={EditSubmit} className="grid gap-4">
            <input defaultValue={elem.name} name="name" className="w-full rounded-lg border px-4 py-3" type="text" placeholder="Name" required />
            <input defaultValue={elem.description} name="description" className="w-full rounded-lg border px-4 py-3" type="text" placeholder="Description" required />

            <div className="flex gap-3">
              <button type="submit" className="flex-1 rounded-lg bg-green-600 py-3 text-white">Save Changes</button>
              <button type="button" onClick={() => { setmodaledit(false) }} className="flex-1 rounded-lg bg-gray-200 py-3">Cancel</button>
            </div>
          </form>
        </Modal>

        <Crud data={data} imgapi={imgapi} del={handleDelete} hendleopenedit={hendleopenedit} />
      </div>
    </div>
  )
}

export default Reviy
