import React from 'react';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Login from './components/page/Login/Login.jsx';
import Registration from './components/page/Registration/Registration.jsx';
import firebaseConfig from './components/firebase/firebaseConfig.js';
const router = createBrowserRouter([
  {
    path: "/registration",
    element: <Registration />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

function App() {

  return (
    <>
    <RouterProvider router={router} />,
    </>
  )
}

export default App
