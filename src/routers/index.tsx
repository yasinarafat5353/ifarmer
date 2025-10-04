
import MainLayout from "@/components/layout/MainLayout";
import AbuotPage from "@/pages/Abuot";
import Agricultural from "@/pages/Agricultural";
import ContactPage from "@/pages/Contact";
import EventsPage from "@/pages/events/Events";
import FaqPage from "@/pages/faq/Faq";
import GalleryPage from "@/pages/gallery/Gallery";
import IndexPage from "@/pages/Index";
import { createBrowserRouter } from "react-router";


const router = createBrowserRouter([

    {
        path: '/',
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: IndexPage,
                
            },
            {
                path: "abuot",
                Component:AbuotPage,

            },
            {
                path:"agricultural",
                Component:Agricultural,
            },
            {
                path:"gallery",
                Component:GalleryPage,
            }, 
            {
                path:"contact",
                Component:ContactPage,
            },
            {
                path:"events",
                Component:EventsPage,
            },
            {
                path:"faq",
                Component:FaqPage,
            }
        ],
    },


]);

export default router;