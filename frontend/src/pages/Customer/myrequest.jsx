
import { useNavigate } from "react-router-dom";

function MyRequests() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold mb-2">My Requests</h1>
            <p className="text-gray-600 mb-6">View the status of your food requests.</p>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
                <p className="text-gray-500 mb-5">You have not made any food requests yet.</p>

                <button onClick={() => navigate("/customer/availablefood")} className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700">
                    Browse Available Food
                </button>

                <button onClick={() => navigate("/customer/dashboard")} className="w-full mt-3 border border-gray-300 py-2 rounded-lg hover:bg-gray-100">
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
}

export default MyRequests;
