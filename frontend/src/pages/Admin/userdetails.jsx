
import { useEffect } from "react";
import API from "../../components/api";
import { useState } from "react";

function Userdetails() {
    const [userdata, setUserdata] = useState([]);

    useEffect(() => {
        const getdata = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/users/getUsers", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                } else {
                    console.log(response.data.message);
                }

            } catch (error) {
                console.error(error.response?.data);
            }
        };

        getdata();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-2xl font-bold mb-6">Customer Details</h1>

            <div className="overflow-x-auto bg-white rounded-xl shadow-lg p-4">
                <table className="w-full text-left">
                    <thead className="bg-purple-600 text-white">
                        <tr>
                            <th className="p-3">S.no</th>
                            <th className="p-3">User ID</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Phone</th>
                            <th className="p-3">Address</th>
                        </tr>
                    </thead>

                    <tbody>
                        {userdata.map((user, index) => (
                            <tr key={user._id} className="border-b">
                                <td className="p-3">{index + 1}</td>
                                <td className="p-3">{user._id}</td>
                                <td className="p-3">{user.name}</td>
                                <td className="p-3">{user.email}</td>
                                <td className="p-3">{user.phone}</td>
                                <td className="p-3">{user.address}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Userdetails;
