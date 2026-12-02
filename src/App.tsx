
import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Layout from './Layout'

const Home = lazy(() => import('./Home'))
const Login = lazy(() => import('./Login'))
const About = lazy(() => import('./About'))
const Product =lazy(()=> import('./Product'))

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: 'login',
          element: <Login />
        },
        {
          path: 'About',
          element: <About />
        },{
          path:'Product',
          element:<Product/>
        }
      ]
    },
    {
      path: '*',
      element: <div>NOT FOUND</div>
    }
  ])

  return (
    <Suspense fallback={<h1 className="mt-72 text-center text-3xl">Loading Page...</h1>}>
      <RouterProvider router={router} />
    </Suspense>
  )
}

export default App
