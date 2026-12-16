import axios from "axios"
import { useEffect, useRef} from "react"
import { useDispatch, useSelector } from "react-redux"
import { setUserData, setLoadingFalse } from "../redux/userSlice"
const serverUrl = import.meta.env.VITE_SERVER_URL;

const getCurrentUser = ()=> {

    let dispatch = useDispatch()
    const {userData} = useSelector((state) => state.user)
     const contextFetched = useRef(false); 
    // let updatedAt = useSelector(state => state.user.userData?.updatedAt)
    
    useEffect(() => { //for every refresh it will work
        if(userData || contextFetched.current){
            dispatch(setLoadingFalse());
            return;
        }
        const fetchUser = async () => {
            contextFetched.current = true;
            try {
                let result = await axios.get(`${serverUrl}/api/user/current`,
                    {withCredentials: true})
                dispatch(setUserData(result.data)) //result.data is action.payload
            } catch (error) {
                dispatch(setLoadingFalse());
                console.log(error)
            }
        }
        fetchUser();
    },[dispatch, userData]) //whenever userData changes this useEffect will work
}

export default getCurrentUser;