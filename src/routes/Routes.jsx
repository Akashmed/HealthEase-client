import { createBrowserRouter } from "react-router-dom";
import Main from "../layout/Main";
import HomePage from "../pages/home/HomePage";
import AmbulancePage from "../pages/ambulance/AmbulancePage";
import NurseLocationPage from "../pages/nurse/NurseLocationPage";
import NurseDetailPage from "../pages/nurse/NurseDetailPage";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main/>,
    children:[
        {
            path:"/",
            element:<HomePage/>
        },
        {
            path:"/ambulance",
            element:<AmbulancePage/>
        },
        {
            path:"/nurse-location",
            element:<NurseLocationPage/>
        },
        {
            path:"/nurse/:id",
            element:<NurseDetailPage/>
        },
    ]
  },
]);