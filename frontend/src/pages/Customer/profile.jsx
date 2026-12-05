
import { useNavigate } from "react-router-dom";

function Profile() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold mb-2">My Profile</h1>
            <p className="text-gray-600 mb-6">View your personal information.</p>

            <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-lg mx-auto">
                <div className="mb-4">
                    <label className="block font-semibold mb-2">Name</label>
                    <input type="text" readOnly placeholder="Name" className="w-full border border-gray-300 rounded-lg p-2 bg-gray-50"/>
                </div>

                <div className="mb-4">
                    <label className="block font-semibold mb-2">Email</label>
                    <input type="email" readOnly placeholder="Email" className="w-full border border-gray-300 rounded-lg p-2 bg-gray-50"/>
                </div>

                <div className="mb-4">
                    <label className="block font-semibold mb-2">Phone</label>
                    <input type="tel" readOnly placeholder="Phone number" className="w-full border border-gray-300 rounded-lg p-2 bg-gray-50"/>
                </div>

                <div className="mb-5">
                    <label className="block font-semibold mb-2">Address</label>
                    <textarea readOnly placeholder="Address" className="w-full border border-gray-300 rounded-lg p-2 bg-gray-50"/>
                </div>

                <button onClick={() => navigate("/customer/dashboard")} className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
}

export default Profile;
