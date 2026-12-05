
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddFood() {
    const navigate = useNavigate();

    const [foodname, setFoodname] = useState("");
    const [category, setCategory] = useState("");
    const [quantity, setQuantity] = useState("");
    const [description, setDescription] = useState("");
    const [prepareddate, setPrepareddate] = useState("");
    const [preparedtime, setPreparedtime] = useState("");
    const [expirydate, setExpirydate] = useState("");
    const [expirytime, setExpirytime] = useState("");
    const [location, setLocation] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        const data = {
            foodname,
            category,
            quantity,
            description,
            prepareddate,
            preparedtime,
            expirydate,
            expirytime,
            location
        };

        console.log(data);
        alert("Food added successfully");
        navigate("/admin/dashboard");
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">

                <h1 className="text-2xl font-bold text-center mb-6">Add Food</h1>

                <label className="block mb-2">Food Name</label>
                <input type="text" required placeholder="Enter food name" onChange={(e) => setFoodname(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Category</label>
                <input type="text" required placeholder="Enter food category" onChange={(e) => setCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Quantity</label>
                <input type="text" required placeholder="Example: 5 kg or 20 plates" onChange={(e) => setQuantity(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Description</label>
                <textarea required placeholder="Enter food description" onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Prepared Date</label>
                <input type="text" required placeholder="Enter prepared date (DD/MM/YYYY)" onChange={(e) => setPrepareddate(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Prepared Time</label>
                <input type="text" required placeholder="Enter prepared time (e.g. 10:30 AM)" onChange={(e) => setPreparedtime(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Expiry Date</label>
                <input type="text" required placeholder="Enter expiry date (DD/MM/YYYY)" onChange={(e) => setExpirydate(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Expiry Time</label>
                <input type="text" required placeholder="Enter expiry time (e.g. 06:00 PM)" onChange={(e) => setExpirytime(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Location</label>
                <input type="text" required placeholder="Enter food location" onChange={(e) => setLocation(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-5 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">Add Food</button>

                <button type="button" onClick={() => navigate("/admin/dashboard")} className="w-full mt-3 border border-gray-300 py-2 rounded-lg hover:bg-gray-100">Back to Dashboard</button>

            </form>
        </div>
    );
}

export default AddFood;
