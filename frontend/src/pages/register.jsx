
import { useNavigate } from "react-router-dom";
import { registerschema } from "../components/FormSchema/registerschema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

function Register() {
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerschema)
    });

    function onSubmit1(data) {
        console.log(data);
        alert("Register success");
        navigate("/");
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <form onSubmit={handleSubmit(onSubmit1)} className="bg-white p-6 rounded-xl shadow-lg w-full max-w-sm">
                <h1 className="text-2xl font-bold text-center mb-6">Register</h1>

                <label className="block mb-2">Name</label>
                <input type="text" placeholder="Enter your name" {...register("name")} className="w-full border border-gray-300 rounded-lg p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                <p className="text-red-500 text-sm mb-3">{errors.name?.message}</p>

                <label className="block mb-2">Email</label>
                <input type="email" placeholder="Enter your email" {...register("email")} className="w-full border border-gray-300 rounded-lg p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                <p className="text-red-500 text-sm mb-3">{errors.email?.message}</p>

                <label className="block mb-2">Phone</label>
                <input type="tel" placeholder="Enter your phone number" {...register("phone")} className="w-full border border-gray-300 rounded-lg p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                <p className="text-red-500 text-sm mb-3">{errors.phone?.message}</p>

                <label className="block mb-2">Address</label>
                <textarea placeholder="Enter your address" {...register("address")} className="w-full border border-gray-300 rounded-lg p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                <p className="text-red-500 text-sm mb-3">{errors.address?.message}</p>

                <label className="block mb-2">Password</label>
                <input type="password" placeholder="Enter your password" {...register("password")} className="w-full border border-gray-300 rounded-lg p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                <p className="text-red-500 text-sm mb-4">{errors.password?.message}</p>

                <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">Register</button>

                <p className="text-center mt-4 text-sm">Already have an account? <span onClick={() => navigate("/")} className="text-purple-600 cursor-pointer font-semibold">Login</span></p>
            </form>
        </div>
    );
}

export default Register;
