import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./index.css";
import Loader from "../Loader";
import Cookies from "js-cookie";

const EditLog = () => {
  const { logId } = useParams();
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
   const token = Cookies.get("jwt_token"); 

  const [formData, setFormData] = useState({
    date: "",
    yesterday: "",
    today: "",
    blocker: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLog = async () => {
      try {
        const res = await fetch(`https://devs-dairy-be.vercel.app/userlogs/${userId}/${logId}`,
            {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    }
  }
        );
        const data = await res.json();

        if (res.ok) {
          setFormData(data);
        } else {
          alert(data.message || "Failed to fetch log");
        }
      } catch (err) {
        alert("Error fetching log: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLog();
  }, [logId, userId,token]);

  //  Handle Input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
    setLoading(true);
      const res = await fetch(`https://devs-dairy-be.vercel.app/userlogs/update/${userId}/${logId}`,   {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(formData)
  });

      const data = await res.json();

      if (res.ok) {
        alert("Log updated successfully");
        navigate("/logs");
      } else {
        alert(data.message || "Failed to update log");
      }
    } catch (err) {
      alert("Error updating log: " + err.message);
    }finally{
         setLoading(false);
    }
  };


  return (
    loading? <Loader/> :

    (<div className="edit-container">
      <h2>Edit Log</h2>
      <form className="edit-form" onSubmit={handleSubmit}>
        <label>Date:</label>
            <input
            type="date"   // ✅ instead of text
            name="date"
            value={formData.date ? formData.date.split("T")[0] : ""} // handles case if API returns full datetime
            onChange={handleChange}
            required
        />


        <label>Yesterday:</label>
        <textarea
          name="yesterday"
          value={formData.yesterday}
          onChange={handleChange}
        />

        <label>Today:</label>
        <textarea
          name="today"
          value={formData.today}
          onChange={handleChange}
        />

        <label>Blocker:</label>
        <textarea
          name="blocker"
          value={formData.blocker}
          onChange={handleChange}
        />

        <button type="submit" className="save-btn">
          Save Changes
        </button>
      </form>
    </div>)
  );
};

export default EditLog;
