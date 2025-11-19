import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './Pages/Home/home';
import Watch from './Pages/Watch/watch'

function AppRoutes(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/watch" element={<Watch/>}/>
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;