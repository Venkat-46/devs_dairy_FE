import { useEffect, useState, useCallback } from "react";
import Cookies from "js-cookie";

const UserDetails = () => {
  const [userData, setUserDetails] = useState([]);
  const [dataStatus, setDataStatus] = useState(false);
  const token = Cookies.get("jwt_token");

  const getUserDetails = useCallback(async () => {
    const response = await fetch("https://devs-dairy-be.vercel.app/users", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }
    });
    const data = await response.json();
    setDataStatus(true);
    setUserDetails(data);
  }, [token]); // ✅ token is dependency here

  useEffect(() => {
    getUserDetails();
  }, [getUserDetails]); // ✅ safe now

  const renderEachUser = (each) => (
    <div key={each.userId}>
      <p>{each.userId}</p>
      <p>{each.userName}</p>
      <p>{each.email}</p>
    </div>
  );

  return (
    <div>
      <h1>User details</h1>
      {dataStatus ? userData.map(renderEachUser) : <p>Loading...</p>}
    </div>
  );
};

export default UserDetails;
