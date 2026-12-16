import axios from "axios"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setLoadingFalse, setOtherUsers } from "../redux/userSlice"
const serverUrl = import.meta.env.VITE_SERVER_URL;

const getOtherUsers = ()=> {

    let dispatch = useDispatch()
    const {userData} = useSelector((state) => state.user) 
    
    useEffect(() => { //for every refresh it will work
        if(!userData){
            dispatch(setLoadingFalse());
            return;
        }

        const fetchUser = async () => {
            try {
                let result = await axios.get(`${serverUrl}/api/user/others`,
                    {withCredentials: true})
                dispatch(setOtherUsers(result.data)) //result.data is action.payload
            } catch (error) {
                dispatch(setLoadingFalse());
                console.log(error)
            }
        }
        fetchUser();
    },[dispatch, userData]) //whenever userData changes this useEffect will work
}

export default getOtherUsers;