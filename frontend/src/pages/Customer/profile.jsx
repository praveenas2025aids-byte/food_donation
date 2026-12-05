import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function Profile() {
    const navigate = useNavigate();
    const [userdata, setUserdata] = useState("");

    useEffect(() => {
        const getProfile = async () => {
            try {
                const response = await API.get("/api/users/getuserbyId", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });

                setUserdata(response.data.data);

            } catch (error) {
                console.log(error);
            }
        };

        getProfile();
    }, []);

    return (
        <>
            <div className="min-h-screen bg-slate-100 px-4 py-10">
                <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-md">
                    <h1 className="text-3xl font-bold text-purple-900 text-center mb-8">My Profile</h1>

                 
                        <>
                            <label className="block text-slate-500 font-semibold mb-2">Name:</label>
                            <p className="text-slate-800 text-lg mb-6">{userdata.name}</p>

                            <label className="block text-slate-500 font-semibold mb-2">Phone Number:</label>
                            <p className="text-slate-800 text-lg mb-6">{userdata.phone}</p>

                            <label className="block text-slate-500 font-semibold mb-2">Email:</label>
                            <p className="text-slate-800 text-lg mb-6">{userdata.email}</p>

                            <label className="block text-slate-500 font-semibold mb-2">Address:</label>
                            <p className="text-slate-800 text-lg mb-6">{userdata.address}</p>
                        </>
                    
                

                    <button onClick={() => navigate("/customer/dashboard")} className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700">Back to Dashboard</button>
                </div>
            </div>
        </>
    );
}

export default Profile;