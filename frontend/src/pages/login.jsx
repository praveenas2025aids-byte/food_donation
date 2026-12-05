
import { useNavigate } from "react-router-dom";
import { loginschema } from "../components/FormSchema/loginschema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

function Login() {
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(loginschema)
    });

    function onSubmit1(data) {
        console.log(data);
        navigate("/customer/dashboard");
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <form onSubmit={handleSubmit(onSubmit1)} className="bg-white p-6 rounded-xl shadow-lg w-full max-w-sm">
                <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

                <label className="block mb-2">Email</label>
                <input type="email" placeholder="Enter your email" {...register("email")} className="w-full border border-gray-300 rounded-lg p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                <p className="text-red-500 text-sm mb-4">{errors.email?.message}</p>

                <label className="block mb-2">Password</label>
                <input type="password" placeholder="Enter your password" {...register("password")} className="w-full border border-gray-300 rounded-lg p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                <p className="text-red-500 text-sm mb-5">{errors.password?.message}</p>

                <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">Login</button>

                <p className="text-center mt-4 text-sm">
                    Don't have an account?
                    <span onClick={() => navigate("/register")} className="text-purple-600 cursor-pointer font-semibold ml-1">Register</span>
                </p>
            </form>
        </div>
    );
}

export default Login;
