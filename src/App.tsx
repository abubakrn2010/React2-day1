import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Layout";

const Home = lazy(() => import("./Home"));
const Reviy = lazy(() => import("./Components/Figma/Info"));
const Info = lazy(() => import("./Components/Figma/Info"));
const UserRev = lazy(() => import("./Components/Figma/UserRev"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "revi",
        element: <Reviy />,
      },
      {
        path: "revi/:id",
        element: <Info />,
      },
      {
        path: "UserRev",
        element: <UserRev />,
      },
    ],
  },
]);

const App = () => {
  return (
    <Suspense fallback={<h1 className="mt-72 text-center text-3xl">Loading Page...</h1>}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;




// import React, { useRef, useState } from 'react'

// const App = () => {
//   const inputRef=useRef(null)
//   const [str,setstr]=useState('')
//   console.log(inputRef.current)
//   return (
//     <div>
//       <button className='border' onClick={()=> setstr(inputRef.current.value)}>click</button>
//       <button className='border' onClick={()=> inputRef.current.focus()}>focus</button><br /><br />
//       <h1>The input current value: {str}</h1><br />
//       <input className='border' ref={inputRef} type="text" />
//     </div>
//   )
// }

// export default App




// import React, { useRef, useState } from 'react'

// const App = () => {
//   const nameRef = useRef<HTMLInputElement>(null)
//   const emailRef = useRef<HTMLInputElement>(null)
//   const passwordRef = useRef<HTMLInputElement>(null)

//   const [str, setstr] = useState('')

//   return (
//     <div>
//       <input className="border" ref={nameRef} placeholder="Name" />
//       <br /><br />

//       <input className="border" ref={emailRef} placeholder="Email" />
//       <br /><br />

//       <input className="border" ref={passwordRef} placeholder="Password" />
//       <br /><br />

//       <button onClick={() => setstr(nameRef.current?.value || '')}>
//         Get Name
//       </button> <br />

//       <button onClick={() => setstr(emailRef.current?.value || '')}>
//         Get Email
//       </button><br />

//       <button onClick={() => setstr(passwordRef.current?.value || '')}>
//         Get Password
//       </button><br />

//       <button onClick={() => nameRef.current?.focus()}>
//         Focus Name
//       </button>

//       <h1>{str}</h1>
//     </div>
//   )
// }

// export default App
