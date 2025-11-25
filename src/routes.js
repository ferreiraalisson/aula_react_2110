import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './Pages/Home/home';
import Watch from './Pages/Watch/watch'
import Video from './Pages/Video/video'

function AppRoutes(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/watch" element={<Watch/>}/>
                <Route path="/video" element={<Video/>}/>
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;