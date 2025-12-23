
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Homepage from "../components/Homepage";
import Main from "../core/Main";
import Productpage from "../components/PRoductpage";
import Detailpage from "../components/Detailpage";
import Loginpage from "../components/Loginpage";
import Signuppage from "../components/Signuppage";
import Contactpage from "../components/Contactpage";
import Orderpage from "../components/Orderpage";
import Bookingpage from "../components/Bookingpage";
import Adminapprouter from "../admin/router/Adminapprouter";



function Approuter() {
    return(
        <>
        <BrowserRouter>
            <Routes>
                <Route>
                    <Route element={<Main/>}>
                    <Route path="/" element={<Homepage />} />
                    <Route path="/product" element={<Productpage/>}/>
                    <Route path="/detail" element={<Detailpage/>}/>
                    <Route path="/login" element={<Loginpage/>}/>
                    <Route path="/signup" element={<Signuppage/>}/>
                    <Route path="/contact" element={<Contactpage/>}/>
                    <Route path="/order" element={<Orderpage/>}/>
                    <Route path="/book" element={<Bookingpage/>}/>
                
                    
                    </Route>
                  
                </Route>
                <Route path="/admin/*" element={<Adminapprouter/>}/>
            </Routes>
        </BrowserRouter>

        </>
    )
}
export default Approuter;