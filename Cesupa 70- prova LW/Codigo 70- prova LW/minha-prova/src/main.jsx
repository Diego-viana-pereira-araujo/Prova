import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App.jsx";
import Mutavel1 from "./routes/Mutavel1.jsx";
import Mutavel2 from "./routes/Mutavel2.jsx";

const router = createBrowserRouter([
{
  path:"/",
  element: <App/>,
  children: [
    {
      path: "mutavel1",
      element: <Mutavel1/>,
    },
    {
      path: "mutavel2",
      element: <Mutavel2/>,
    },
    
    
  ],
},
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
);
