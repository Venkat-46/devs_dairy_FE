import React, { useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import "./index.css"; // custom styles
import Loader from "../Loader";

const StandupForm = () => {
const userId=localStorage.getItem("userId")
    console.log(userId)
  const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  const [yesterday, setYesterday] = useState("");
  const [todayWork, setTodayWork] = useState("");
  const [blocker, setBlocker] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const token=Cookies.get("jwt_token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      setLoading(true);
      const response = await fetch(`https://devs-dairy-be.vercel.app/userlogs/${userId}`, {
       method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`  
        },
        body: JSON.stringify({
          date: today,
          yesterday,
          today: todayWork,
          blocker
        }),
      });

      if (response.ok) {
        setMessage("");
        setYesterday("");
        setTodayWork("");
        setBlocker("");
        alert("Log updated successfully")
      } else {
        const data = await response.json();
        setMessage(data.message || "Error submitting log");
      }
    } catch (error) {
      setMessage("Server error: " + error.message);
    }finally{
      setLoading(false)
    }
  };


  return (
    loading? <Loader/> :
    <div className="standup-container">
      <h2>Daily Standup Form</h2>
      <form onSubmit={handleSubmit} className="standup-form">
        
        {/* Current Date */}
        <div className="form-group">
          <label>Date:</label>
          <input type="text" value={today} readOnly />
        </div>

        {/* Yesterday Work */}
        <div className="form-group">
          <label>What did you do yesterday?</label>
          <textarea
            value={yesterday}
            onChange={(e) => setYesterday(e.target.value)}
            required
          />
        </div>

        {/* Today Work */}
        <div className="form-group">
          <label>What will you do today?</label>
          <textarea
            value={todayWork}
            onChange={(e) => setTodayWork(e.target.value)}
            required
          />
        </div>

        {/* Blockers */}
        <div className="form-group">
          <label>Blockers:</label>
          <textarea
            value={blocker}
            onChange={(e) => setBlocker(e.target.value)}
          />
        </div>

        {/* Buttons */}
        <div className="button-group">
          <button type="submit" className="submit-btn">Submit</button>
          <button
            type="button"
            className="view-btn"
            onClick={() => navigate("/logs")}
          >
            View All Logs
          </button>
        </div>

        {/* Message */}
        {message && <p className="status-msg">{message}</p>}
      </form>
    </div>
  );
};

export default StandupForm;
