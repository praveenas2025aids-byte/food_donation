
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-gray-600 mb-6">Welcome to the Food Donation Management System</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-gray-500 mb-2">Total Food Donations</h2>
                    <p className="text-3xl font-bold text-purple-600">0</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-gray-500 mb-2">Total Customers</h2>
                    <p className="text-3xl font-bold text-blue-600">0</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-gray-500 mb-2">Pending Requests</h2>
                    <p className="text-3xl font-bold text-orange-500">0</p>
                </div>

               

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-gray-500 mb-2">Approved Requests</h2>
                    <p className="text-3xl font-bold text-green-600">0</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow mt-6">
                <h2 className="text-xl font-bold mb-4">Manage Food Donations</h2>
                <div className="flex flex-wrap gap-3">
                    <button onClick={() => navigate("/admin/addfood")} className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700">Add Food</button>
                    <button onClick={() => navigate("/admin/userdetails")}className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"> View Customer Details</button>
                    <button onClick={() => navigate("/admin/managefood")} className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700">Manage Food</button>

                    <button onClick={() => navigate("/admin/requests")} className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700">Manage Requests</button>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
