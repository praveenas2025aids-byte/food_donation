
import { useNavigate } from "react-router-dom";
import { registerschema } from "../components/FormSchema/registerschema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/api";

function Register() {
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerschema)
    });

    const onSubmit1 = async (data) => {
        console.log(data);

        try {
            const response = await API.post("/api/auth/register", data);

            if (response.data.success === true) {
                console.log("Registration Response:", response.data);
                alert("Registration Successful");
                navigate("/");
            }

        } catch (error) {
            console.log("Error:", error.message);
            console.log("Response:", error.response?.data);
            console.log("Status:", error.response?.status);

            alert(error.response?.data?.message || "Registration Failed");
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4 py-6">

            <form onSubmit={handleSubmit(onSubmit1)} className="bg-white p-6 rounded-xl shadow-lg w-full max-w-xs border border-black">

                <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

                <label htmlFor="name" className="block mb-2 font-semibold">Name</label>
                <input type="text" id="name" placeholder="Enter your name" {...register("name")} className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                <p className="text-red-500 text-sm mb-3">{errors.name?.message}</p>

                <label htmlFor="email" className="block mb-2 font-semibold">Email</label>
                <input type="email" id="email" placeholder="Enter your email" {...register("email")} className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                <p className="text-red-500 text-sm mb-3">{errors.email?.message}</p>

                <label htmlFor="phone" className="block mb-2 font-semibold">Phone</label>
                <input type="tel" id="phone" placeholder="Enter your phone number" {...register("phone")} className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                <p className="text-red-500 text-sm mb-3">{errors.phone?.message}</p>

                <label htmlFor="address" className="block mb-2 font-semibold">Address</label>
                <textarea id="address" placeholder="Enter your address" {...register("address")} className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                <p className="text-red-500 text-sm mb-3">{errors.address?.message}</p>

                <label htmlFor="password" className="block mb-2 font-semibold">Password</label>
                <input type="password" id="password" placeholder="Enter your password" {...register("password")} className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                <p className="text-red-500 text-sm mb-4">{errors.password?.message}</p>

                <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition">Register</button>

                <p className="text-center mt-4 text-sm">
                    Already have an account?
                    <span onClick={() => navigate("/")} className="text-purple-600 cursor-pointer font-semibold ml-1">Login</span>
                </p>

            </form>

        </div>
    );
}

export default Register;
