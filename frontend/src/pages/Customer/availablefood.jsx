
import { useNavigate } from "react-router-dom";

function CustomerDashboard() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold mb-2">Customer Dashboard</h1>
            <p className="text-gray-600 mb-6">Welcome to the Food Donation Management System</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold mb-3">Available Food</h2>
                    <p className="text-gray-600 mb-4">View food donations available for request.</p>
                    <button onClick={() => navigate("/customer/availablefood")} className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">View Food</button>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold mb-3">My Requests</h2>
                    <p className="text-gray-600 mb-4">Check the status of your food requests.</p>
                    <button onClick={() => navigate("/customer/myrequests")} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">View Requests</button>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold mb-3">My Profile</h2>
                    <p className="text-gray-600 mb-4">View your personal details.</p>
                    <button onClick={() => navigate("/customer/profile")} className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">View Profile</button>
                </div>

            </div>
        </div>
    );
}

export default CustomerDashboard;
