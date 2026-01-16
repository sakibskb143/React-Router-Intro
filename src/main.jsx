import { Component, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import App from './App.jsx'
import Root from './Components/Root/Root.jsx';
import Home from './Components/Home/Home.jsx';
import Mobiles from './Components/Mobiles/Mobiles.jsx';
import Laptop from './Components/Laptop/Laptop.jsx';
import Users from './Components/Users/Users.jsx';
import User2 from './Components/User2/User2.jsx';
import UserDetails from './Components/UserDetails/UserDetails.jsx';
import Posts from './Components/Posts/Posts.jsx';
import PostDetails from './Components/PostDetails/PostDetails.jsx';

const userPromise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root ,
    children: [
      {index:true,Component: Home},
      {path:"mobiles",Component:Mobiles},
      {path:"laptop",Component:Laptop},
      {
        path:"users",
        loader: ()=> fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users
       
      },
      {
        path: "user2",
        element: <Suspense fallback={<span>Loading.............</span>}>
          <User2 userPromise={userPromise}></User2>
        </Suspense>
      }
      ,{
        path: "users/:userid",
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userid}`),
        Component: UserDetails
      },
      {
        path: "posts",
        loader: ()=> fetch('https://jsonplaceholder.typicode.com/posts'),
        Component: Posts
      },
      {
        path: "posts/:postId",
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostDetails
      },
      
    ]
  },
  {
    path:"/app",
    Component: App
  },
  {
    path: "/about",
    element: <div>This is about Page</div>
  },
  {
        path: '*',
        element: <span>Not Founded 404</span>
      }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
