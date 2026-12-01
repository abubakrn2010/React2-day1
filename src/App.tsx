import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Home from './Home'
import Layout from './Layout'
import Info from './Info'
import Login from './Login'
import Auth from './Auth'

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
          path: 'Info/:id?',
          element: (
            <Auth>
              <Info />
            </Auth>
          )
        }
      ]
    },
    {
      path: '*',
      element: <div>NOT FOUND</div>
    }
  ])

  return <RouterProvider router={router} />
}

export default App