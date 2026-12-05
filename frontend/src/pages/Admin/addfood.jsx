
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddFood() {
    const navigate = useNavigate();

    const [foodname, setFoodname] = useState("");
    const [category, setCategory] = useState("");
    const [quantity, setQuantity] = useState("");
    const [description, setDescription] = useState("");
    const [prepareddate, setPrepareddate] = useState("");
    const [expirydate, setExpirydate] = useState("");
    const [location, setLocation] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        const data = { foodname, category, quantity, description, prepareddate, expirydate, location };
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
                <select required onChange={(e) => setCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500">
                    <option value="">Select category</option>
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Non-Vegetarian">Non-Vegetarian</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Others">Others</option>
                </select>

                <label className="block mb-2">Quantity</label>
                <input type="number" min="1" required placeholder="Enter quantity" onChange={(e) => setQuantity(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Description</label>
                <textarea required placeholder="Enter food description" onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Prepared Date</label>
                <input type="date" required onChange={(e) => setPrepareddate(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Expiry Date</label>
                <input type="date" required onChange={(e) => setExpirydate(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <label className="block mb-2">Location</label>
                <input type="text" required placeholder="Enter food location" onChange={(e) => setLocation(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 mb-5 focus:outline-none focus:ring-2 focus:ring-purple-500"/>

                <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">Add Food</button>

                <button type="button" onClick={() => navigate("/admin/dashboard")} className="w-full mt-3 border border-gray-300 py-2 rounded-lg hover:bg-gray-100">Back to Dashboard</button>
            </form>
        </div>
    );
}

export default AddFood;
