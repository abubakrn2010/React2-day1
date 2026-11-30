// import { lazy, Suspense } from "react";
// import { createBrowserRouter, RouterProvider } from "react-router";
// import Layout from "./Layout";

// import { useState } from "react"

// const Home = lazy(() => import("./Home"));

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Layout />,
//     children: [
//       {
//         index: true,
//         element: <Home />,
//       },
//     ],
//   },
// ]);

// const App = () => {
//   return (
//     <Suspense fallback={<h1 className="mt-72 text-center text-3xl">Loading Page...</h1>}>
//       <RouterProvider router={router} />
//     </Suspense>
//   );
// };

// export default App;













// import  { createContext, useState } from 'react'

// import A from './Components/Figma/A'

// export const CntContext=createContext(0)

// const App = () => {
//   const [cnt,setcnt]=useState(10)
//   return (
//     <div>
//       <CntContext.Provider value={cnt}>
// <A/>

//       </CntContext.Provider>
//       <button onClick={()=>setcnt(cnt+1                                                                                                                              )}>+</button>
//     </div>
//   )
// }

// export default App

// import { useMemo, useState } from 'react'
// import A from './Components/Figma/A'

// const App = () => {
//   const [cnt,setcnt]=useState(0)
//   const [cnt2,setcnt2]=useState(0)
//   console.log('App Re-Renders')

//   const obj=useMemo(()=>({id:1}),[])
//   return (
//     <div>
//       <button className='border' onClick={()=>setcnt(cnt+1)}>{cnt}</button>
//       <br />
//       <button className='border' onClick={()=>setcnt2(cnt2+1)}>{cnt2} OBJ</button>
//       <A cnt={obj}/>
//     </div>
//   )
// }

// export default App





 import { useEffect, useState } from 'react'
 import axios from "axios";
 import { useNavigate } from 'react-router'

const App = () => {
  const api='https://to-dos-api.softclub.tj/api/to-dos'
  const imgapi='https://to-dos-api.softclub.tj/images/'

  const navigate = useNavigate()
  const [todo,settodo]=useState([])
  const [modaladd,setmodaladd]=useState(false)

  async function getUser() {
    try {
      const {data}=await axios.get(api)
      settodo(data.data)
    } catch (error) {
      console.error(error)
    }
  }

  async function deluser(id:number) {
    try {
      await axios.delete(api+'?id='+id)
      getUser()
    } catch (error) {
      console.error(error)
    }
  }

   async function handlesubmit(e:any) {
     e.preventDefault()

    const form = new FormData()
    form.append('name', e.target.name.value)
    form.append('description', e.target.description.value)
    form.append('images', e.target.images.files[0])

    adduser(form)
    }

    async function adduser(newuser:any) {
      try {
        await axios.post(api,newuser)
        getUser()
      } catch (error) {
        console.error(error)
      }
    }

  useEffect(()=>{
    getUser()
  },[])
  return (
    <div>
      <button onClick={()=>setmodaladd(true)}>Add</button>


 {modaladd && (
   <div className='border p-5 w-[400px] mt-5'>
          <h1>Add Todo</h1>

          <form onSubmit={handlesubmit}>
      <input className='border p-2 w-full mb-2' name='name' placeholder='Name' required />

            <input className='border p-2 w-full mb-2' name='description' placeholder='Description' required />

            <input className='border p-2 w-full mb-2' type='file' name='images' required />

            <button className='border p-2' type='submit'>Save</button>

            <button className='border p-2 ml-2' type='button' onClick={() => setmodaladd(false)}>Cancel</button>
          </form>
        </div>
      )}



{
  todo.length? todo.map((el) => {
    return <div className='border w-[700px]' key={el.id}>
      <img src={imgapi+el?.images[0]?.imageName} alt="" />
      <h1>{el.name}</h1>
      <h2>{el.description}</h2>
      <h2>{el.isCompleted?'Active':'Inactive'}</h2>
      <button className='border' onClick={()=>deluser(el.id)}>Delete</button>
      <button className='border' onClick={() => navigate('/info/' + el.id)}>Info</button>
    </div>
  }):<h1>Todo not found</h1>
}
    </div>
  )
}

export default App


