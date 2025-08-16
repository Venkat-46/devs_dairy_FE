import { useEffect ,useState} from "react"


const UserDetails =()=>{
    const [userData,setUserDetails]=useState([]);
     const [dataStatus,setDataStatus]=useState(false);

    const getUserDetails = async ()=>{
        const options={
            method:"GET"
        }
        const response = await fetch("http://localhost:3001/users",options);
        const data = await response.json();
        setDataStatus(true)
        setUserDetails(data)
    }

    useEffect(()=>{
        getUserDetails()
    },[])

    const renderEachUser=(each)=>{
        return (
            <div>
                <p>{each.userId}</p>
                <p>{each.userName}</p>
                <p>{each.email}</p>
            </div>
        )
    }

    return (
        <div><h1>User details</h1>
            {
                dataStatus? userData.map(each=>renderEachUser(each) ):<p>Loading...</p>
            }
        </div>
    )
}


export default UserDetails