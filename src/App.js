import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import UserDetails from "./components/UserDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import './App.css';
import PublicRoute from "./components/PublicRoute";
import StandupForm from "./components/StandupForm";
import LogsList from "./components/LogsList";
import EditLog from "./components/EditLog";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicRoute/>}>
          <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup />} />
        </Route>
        {/* Protected routes wrapper */}
        <Route element={<ProtectedRoute />}>
        <Route path="/" element={<StandupForm />} />
        <Route path="/logs" element={<LogsList />} />
        <Route path="/edit-log/:logId" element={<EditLog />} />
        <Route path="/userdetails" element={<UserDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
