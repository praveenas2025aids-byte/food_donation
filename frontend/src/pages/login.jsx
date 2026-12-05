
import { useNavigate } from "react-router-dom";
import { loginschema } from "../components/FormSchema/loginschema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/api";
import { jwtDecode } from "jwt-decode";

function Login() {
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(loginschema)
    });

    const onSubmit1 = async (data) => {
        console.log(data);

        try {
            const response = await API.post("/api/auth/login", data);

            if (response.data.success === true) {

                localStorage.setItem("token", response.data.token);

                const decode = jwtDecode(response.data.token);
                console.log(decode);

                if (decode.role === "admin") {
                    alert("Login Successful");
                    navigate("/admin/dashboard", { state: response.data.user });
                } else {
                    alert("Login Successful");
                    navigate("/customer/dashboard", { state: response.data.user });
                }
            }

        } catch (error) {
            console.log(error.response.data);
            alert(error.response.data.message || "Login Failed");
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">

            <form onSubmit={handleSubmit(onSubmit1)} className="bg-white p-6 rounded-xl shadow-lg w-full max-w-xs border border-black">

                <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

                <label htmlFor="email" className="block mb-2 font-semibold">Email</label>
                <input type="email" id="email" required placeholder="Enter your email" {...register("email")} className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                <p className="text-red-500 text-sm mb-3">{errors.email?.message}</p>

                <label htmlFor="password" className="block mb-2 font-semibold">Password</label>
                <input type="password" id="password" required placeholder="Enter your password" {...register("password")} className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                <p className="text-red-500 text-sm mb-4">{errors.password?.message}</p>

                <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition">Submit</button>

                <p className="text-center mt-4 text-sm">
                    Don't have an account?
                    <span onClick={() => navigate("/register")} className="text-purple-600 cursor-pointer font-semibold ml-1">Register</span>
                </p>

            </form>

        </div>
    );
}

export default Login;
