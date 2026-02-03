
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Pastes from './compnents/paste'
import Navbar from './compnents/navbar'
import Viewpaste from './compnents/viewpaste'
import Home from './compnents/home'

const router = createBrowserRouter([
  {
    path: "/",
    element:
      <div className="w-full min-h-screen flex justify-center bg-gray-900 text-white p-4">
        <div className="w-full max-w-3xl flex flex-col gap-5">
          <Navbar />
          <Home />
        </div>
      </div>
  }, {
    path: "/pastes",
    element:
      <div className="w-full min-h-screen flex justify-center bg-gray-900 text-white p-4">
        <div className="w-full max-w-3xl flex flex-col gap-5">
          <Navbar />
          <Pastes />
        </div>
      </div>
  }, {

    path: "/pastes/:id",
    element:
      <div className="w-full min-h-screen flex justify-center bg-gray-900 text-white p-4">
        <div className="w-full max-w-3xl flex flex-col gap-5">
          <Navbar />
          <Viewpaste />
        </div>
      </div>
  }
])
function App() {

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
