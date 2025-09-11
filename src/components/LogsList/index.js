import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react"; // edit + delete icons
import "./index.css";
import Loader from "../Loader";
import Cookies from "js-cookie";

const LogsList = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");
  const token = Cookies.get("jwt_token"); 

  useEffect(() => {
    if (!userId) return;

    const fetchLogs = async () => {
      try {
        const res = await fetch(`https://devs-dairy-be.vercel.app/userlogs/${userId}`,  {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    }
  });
        const data = await res.json();

        if (res.ok) {
          setLogs(data);
        } else {
          setError(data.message || "Failed to fetch logs");
        }
      } catch (err) {
        setError("Error fetching logs: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, [userId,token]);

  // Handle Delete
  const handleDelete = async (logId) => {
    try {
      setLoading(true)
      const res = await fetch(
        `https://devs-dairy-be.vercel.app/userlogs/delete/${userId}/${logId}`,
         {
        method: "DELETE",
       headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    }
  }
      );

      const data = await res.json();

      if (res.ok) {
        setLogs((prevLogs) => prevLogs.filter((log) => log.id !== logId));
      } else {
        alert(data.message || "Failed to delete log");
      }
    } catch (err) {
      alert("Error deleting log: " + err.message);
    }finally {
        setLoading(false);
      }
  };

  // Handle Edit Navigation
  const handleEdit = (logId) => {
    navigate(`/edit-log/${logId}`);
  };

  if (error) return <p className="error-text">{error}</p>;

  return (
    
      loading? <Loader/> : (<div className="logs-container">
      <h2 className="logs-title">Your Logs</h2>
      {logs.length === 0 ? (
        <p className="no-logs">No logs found.</p>
      ) : (
        <div className="logs-list">
          {logs.map((log) => (
            <div key={log.id} className="log-card">
              <div className="log-date">{log.date}</div>
              <div className="log-details">
                <p><strong>Yesterday:</strong> {log.yesterday}</p>
                <p><strong>Today:</strong> {log.today}</p>
                <p><strong>Blocker:</strong> {log.blocker}</p>
              </div>
              <div className="log-actions">
                <button className="edit-btn" onClick={() => handleEdit(log.id)}>
                  <Pencil size={18} /> Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(log.id)}
                >
                  <Trash2 size={18} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>)
    
    
  );
};

export default LogsList;

