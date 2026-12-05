
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";

import Admin from "./pages/Admin/adminlayout";
import AdminDashboard from "./pages/Admin/admindashboard";
import AddFood from "./pages/Admin/addfood";
import ManageFood from "./pages/Admin/managefood";
import ManageRequests from "./pages/Admin/managerequest";
import UserDetails from "./pages/Admin/userdetails";
import Customer from "./pages/Customer/customerlayout";
import CustomerDashboard from "./pages/Customer/customerdashboard";
import AvailableFood from "./pages/Customer/availablefood";
import MyRequests from "./pages/Customer/myrequest";
import Profile from "./pages/Customer/profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={<Admin />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="addfood" element={<AddFood />} />
          <Route path="managefood" element={<ManageFood />} />
          <Route path="requests" element={<ManageRequests />} />
          <Route path="userdetails" element={<UserDetails />} />
        </Route>

        <Route path="/customer" element={<Customer />}>
          <Route path="dashboard" element={<CustomerDashboard />} />
          <Route path="availablefood" element={<AvailableFood />} />
          <Route path="myrequests" element={<MyRequests />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
