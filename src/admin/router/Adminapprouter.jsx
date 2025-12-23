import { Route, Routes } from "react-router-dom";
import Homedash from "../components/Homedash";
import Main from "../../core/Main";

function Adminapprouter() {
    return(
        <>
      
            <Routes>
               
                    <Route element={<Main/>}>
                    <Route path="dash" element={<Homedash/>}/>
                  
               
                    </Route>
                  
                
            </Routes>
    
        </>
    )
}
export default Adminapprouter;