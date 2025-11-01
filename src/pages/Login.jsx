import React, { useState, useContext } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const handleLogin = async () => {
        try {
            const res = await axios.post("https://back-end-0fin.onrender.com/login", { username, password });
            const { token } = res.data;

            alert("Login success");
            login(username, token);
            navigate("/");
        } catch (err) {
            alert(err.response?.data?.error || "Login failed");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-zinc-600 ">
            <div className="bg-white shadow-xl rounded-xl p-8 w-80 space-y-4 dark:bg-zinc-900 dark:text-white">
                <h1 className="text-2xl font-bold text-center text-gray-700 dark:text-white">Login</h1>

                <input
                    type="text"
                    placeholder="Username"
                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-400"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-400"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-sky-500 hover:bg-sky-600 text-white py-2 rounded-lg font-semibold"
                >
                    Login
                </button>

                <p className="text-sm text-center text-gray-500">
                    ไม่มีบัญชี?{" "}
                    <Link to="/register" className="text-sky-500 hover:underline">
                        สมัครสมาชิก
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
