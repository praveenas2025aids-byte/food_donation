
import { useNavigate } from "react-router-dom";

function ManageRequest() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-center">
                <h1 className="text-2xl font-bold mb-4">Manage Requests</h1>

                <p className="text-gray-600 mb-6">View and manage food requests submitted by customers.</p>

                <button onClick={() => navigate("/admin/requests")} className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">View Requests</button>

                <button onClick={() => navigate("/admin/dashboard")} className="w-full mt-3 border border-gray-300 py-2 rounded-lg hover:bg-gray-100">Back to Dashboard</button>
            </div>
        </div>
    );
}

export default ManageRequest;
