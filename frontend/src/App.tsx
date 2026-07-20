import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Interviews from "./pages/Interviews";
import Dashboard from "./pages/Dashboard";
import InterviewDetails from "./pages/InterviewDetails";
import AddInterview from "./pages/AddInterview";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/interviews" element={<Interviews/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/interviews/:id" element={<InterviewDetails />} />
        <Route path="/add-interview" element={<AddInterview />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;