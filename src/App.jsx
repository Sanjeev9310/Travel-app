import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import Navbar from './assets/components/Navbar.jsx'
import Main from './assets/components/Main.jsx'
import Login from './assets/components/Login.jsx'

function App() {
  const router=createBrowserRouter(
    [{
      path:"/",
      element:
      <div>
        <Navbar/><Main/>
      </div>
    },
    {
      path:"/login",
      element:<Login/>
    }

  ])

  return (
    <>
    {/* <BrowserRouter>
      <Routes>
          <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NoPage />} />
        </Route>
      </Routes>
    </BrowserRouter> */}
  
      {/* <Navbar/>
      <Main/> */}
      <RouterProvider router={router}/>
    </>

      
    
  )
}

export default App
