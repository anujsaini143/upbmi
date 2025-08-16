import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/Layout'
import Home from './components/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ViewDetailspage from './components/ViewDetailspage'
import CreateProduct from './adminpanel/CreateProduct'
import ReadProduct from './adminpanel/ReadProduct'
import UpdateProducts from './adminpanel/UpdateProducts'
import AboutUs from './pages/AboutUs'
import Gallery from './pages/Gallery'
import Contactus from './pages/Contactus'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Testimonials from './pages/Testimonial'

export default function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: '/login',
          element: <Login />
        },
        {
          path: '/signup',
          element: <Signup />
        },
        {
          path: '/viewdetailspage/:id',
          element: <ViewDetailspage />
        },
        {
          path: '/privacypolicy',
          element: <PrivacyPolicy />
        },
        {
          path: '/testimonials',
          element: <Testimonials />
        },
        {
          path: '/gallery',
          element: <Gallery />
        },
        {
          path: "/contactus",
          element: <Contactus />
        },
        {
          path: '/createproduct',
          element: <CreateProduct />
        },
        {
          path: '/readproduct',
          element: <ReadProduct />
        },
        {
          path: '/edit/:id',
          element: <UpdateProducts />
        },
        {
          path: "/aboutus",
          element: <AboutUs />
        }
      ]
    },

  ])
  return (
    <>
      <ToastContainer />
      <RouterProvider router={router} />
    </>
  )
}
