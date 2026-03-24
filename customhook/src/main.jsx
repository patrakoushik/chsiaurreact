import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import Home from './Home/Home.jsx'
import About from './components/About/About.jsx'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import Connect from './components/Conect/Connect.jsx'
import User from './components/User/User.jsx'

const Applayout=()=>{
  return(
      <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
const  Approuter=createBrowserRouter([{
  path:'/',
  element:<Applayout/>,
  children:[{
    path:'/',
    element:<Home/>
  },{
    path:"/about",
    element:<About/>,
  },{
    path:'/Contact',
    element:<Connect/>
  },
  {
    path:"/user/:id",
    element:<User/>
  }
]
}])
createRoot(document.getElementById('root')).render(
  <StrictMode>
<RouterProvider router={Approuter}/>
  </StrictMode>,
)
