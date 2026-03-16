import { createBrowserRouter, RouterProvider } from 'react-router'
import RootLayout from './components/RootLayout'
import Home from './components/Home'
import Register from './components/Register'
import Login from './components/Login'
import AddArticle from './components/AddArticle'
import UserDashboard from './components/UserDashboard'
import AuthorDashboard from './components/AuthorDashboard'
import AdminDashboard from './components/AdminDashboard'
import {Toaster} from "react-hot-toast"

function App() {
  const routerObj=createBrowserRouter([
    {
      path:"/",
      element:<RootLayout/>,
      children:[
        {
          path:"",
          element:<Home/>,
        },
        {
          path:"register",
          element:<Register/>,
        },
        {
          path:"Login",
          element:<Login/>,
        },
        {
          path:"addarticle",
          element:<AddArticle/>,
        },
        {
          path:"userdashboard",
          element:<UserDashboard/>,
        },
        {
          path:"authordashboard",
          element:<AuthorDashboard/>,
        },
        {
          path:"admindashboard",
          element:<AdminDashboard/>,
        },
      ]
    },

  ])
  return (
  <>
    <Toaster position='top-center' reverseOrder={false}/>
    <RouterProvider router={routerObj} />
  </>
  );
}

export default App