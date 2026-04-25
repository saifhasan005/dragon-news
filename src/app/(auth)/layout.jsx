import Navbar from "@/Components/shared/Navbar";
import { monserrat } from "../layout";

const AuthLayout = ({children}) => {
    return (
        <div className={`${monserrat.className}`}>
          <Navbar/>
          {children}  
        </div>
    );
};

export default AuthLayout;