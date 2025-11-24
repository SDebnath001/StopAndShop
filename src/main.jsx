import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Orders from './components/orders/Orders.jsx'
import Contact from './components/contact/Contact.jsx'
import Watches from './components/products/Watches.jsx'
import Shoes from './components/products/Shoes.jsx'
import Computer from './components/products/Computer.jsx'
import Headphones from './components/products/Headphones.jsx'
import Cart from './components/account/Cart.jsx'
import Wishlist from './components/account/Wishlist.jsx'
import Youraccount from './components/account/Youraccount.jsx'
import Electronics from './components/products/Electronics.jsx'
import Mobiles from './components/products/Mobiles.jsx'
import Eyeware from './components/products/Eyeware.jsx'
import Tshirts from './components/products/Tshirts.jsx'
import Pants from "./components/products/Pants.jsx"
import ItemDetails from "./components/products/ItemDetails.jsx"
import Jewelry from './components/products/Jewelry.jsx'
import Checkout from './components/account/Checkout.jsx'
import Login from './components/account/Login.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>
  }, 
  {
    path: "/orders",
    element: <Orders/>
  },
  {
    path: "/contact",
    element: <Contact/>
  },
  {
    path: "/jewelry",
    element: <Jewelry/>
  }
  ,
  {
    path: "/watches",
    element: <Watches/>
  }
  ,
  {
    path: "/shoes",
    element: <Shoes/>
  }
  ,
  {
    path: "/computer",
    element: <Computer/>
  }
  ,
  {
    path: "/headphones",
    element: <Headphones/>
  }
  ,
  {
    path: "/cart",
    element: <Cart/>
  }
  ,
  {
    path: "/wishlist",
    element: <Wishlist/>
  }
  ,
  {
    path: "/youraccount",
    element: <Youraccount/>
  }
  ,
  {
    path: "/tshirts",
    element: <Tshirts/>
  }
  ,
  {
    path: "/pants",
    element: <Pants/>
  }
  ,
  {
    path: "/electronics",
    element: <Electronics/>
  }
  ,
  {
    path: "/mobiles",
    element: <Mobiles/>
  }
  ,
  {
    path: "/eyeware",
    element: <Eyeware/>
  }
  ,
  {
    path: "/itemDetails/:id",
    element: <ItemDetails/>
  },
  {
    path: "/checkout",
    element: <Checkout/>
  },
  {
    path: "/login",
    element: <Login/>
  }

]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}>
    <App />
    </RouterProvider>
  </StrictMode>,
)
