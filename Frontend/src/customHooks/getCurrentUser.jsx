import axios from "axios"
import { useEffect } from "react"
import { serverUrl } from "../main"
import { useDispatch, useSelector } from "react-redux"
import { setUserData, setLoadingFalse } from "../redux/userSlice"

const getCurrentUser = ()=> {

    let dispatch = useDispatch()
    let updatedAt = useSelector(state => state.user.userData?.updatedAt)
    
    useEffect(() => { //for every refresh it will work
        const fetchUser = async () => {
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
    },[updatedAt]) //whenever userData changes this useEffect will work
}

export default getCurrentUser;