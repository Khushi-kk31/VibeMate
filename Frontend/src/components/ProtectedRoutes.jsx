import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";


export const ProtectedRoute = () => {
    const {userData, loading} = useSelector((state) => state.user);

    if(loading) return <div>Checking Session..</div>
    if(!userData){
        return <Navigate to="/login" replace />
    }
    return <Outlet/>; //If not logged in, render child route component
}

export const PublicRoute = () =>{
    const {userData, loading} = useSelector((state) => state.user);
    
    if(loading) return <div>Checking Session..</div>

    if(userData){
        if(!userData.isProfileSet){
            return <Navigate to="/profile" replace/>
        }
        return <Navigate to="/" replace/>
    }
    return <Outlet/>;
}