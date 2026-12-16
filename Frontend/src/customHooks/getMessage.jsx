import axios from "axios"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setUserData, setLoadingFalse, setOtherUsers } from "../redux/userSlice"
import { setMessages } from "../redux/messageSlice"
const serverUrl = import.meta.env.VITE_SERVER_URL;

const getMessage = ()=> {

    let dispatch = useDispatch();
    let {userData, selectedUser} = useSelector(state => state.user)
    
    useEffect(() => { //for every refresh it will work

        if(!selectedUser){
            return;
        }

        const fetchMessage = async () => {
            try {
            
                    let result = await axios.get(`${serverUrl}/api/message/get/${selectedUser?._id}`,
                    {withCredentials: true})
                    dispatch(setMessages(result.data)) //result.data is action.payload
                
            } catch (error) {
                dispatch(setLoadingFalse());
                console.log(error);
            }
        }
        fetchMessage();
    },[selectedUser, userData]) //whenever selectedUser changes this useEffect will work
}

export default getMessage;