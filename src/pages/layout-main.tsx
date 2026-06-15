import { Outlet } from "react-router";
import MainContent from "../core-components/main-content";
import Footer from "../core-components/footer";


export default function LayoutMain() {
    return <>
        <MainContent>
            <Outlet />
        </MainContent>
        <Footer />
    </>
}