import React, { useState } from 'react';

function Login({ onLoginComplete }) {
    const [view, setView] = useState("choice"); // choice, signIn, signUp
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const validatePassword = (pass) => {
        const hasNumber = /\d/.test(pass);
        const isLongEnough = pass.length >= 8;
        return hasNumber && isLongEnough;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Specific validation for Sign Up
        if (view === "signUp" && !validatePassword(password)) {
            setError("Password must be at least 8 characters long and contain at least one number.");
            return;
        }

        setLoading(true);

        const endpoint = view === "signIn" ? "login" : "signup";
        const payload = view === "signIn"
            ? { email, password }
            : { name, email, phone, password };

        try {
            const response = await fetch(`http://localhost:5000/api/${endpoint}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            console.log("Auth Success:", data);

            // If it was signup, switch to signin or just log them in
            if (view === "signUp") {
                alert("Registration successful! Please log in.");
                setView("signIn");
                setPassword(""); // Clear password for security
            } else {
                onLoginComplete();
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const renderChoice = () => (
        <div className="relative z-10 w-full max-w-md p-10 bg-[rgba(0,0,0,0.7)] backdrop-blur-md border border-[rgba(255,10,10,0.3)] rounded-lg shadow-2xl text-center">
            <h2 className="text-white text-3xl font-bold mb-10 relative z-10">Welcome to Netflix</h2>
            <div className="flex flex-col space-y-6 relative z-10">
                <button
                    onClick={() => setView("signUp")}
                    className="py-4 bg-[#E50914] text-white font-bold rounded text-lg hover:bg-[#c00811] shadow-[0_4px_14px_0_rgba(229,9,20,0.4)] transition-all active:scale-95"
                >
                    New User? Sign Up
                </button>
                <div className="flex items-center space-x-4">
                    <div className="flex-1 h-[1px] bg-gray-600" />
                    <span className="text-gray-400">or</span>
                    <div className="flex-1 h-[1px] bg-gray-600" />
                </div>
                <button
                    onClick={() => setView("signIn")}
                    className="py-4 bg-transparent border-2 border-white text-white font-bold rounded text-lg hover:bg-white/10 transition-all active:scale-95"
                >
                    Already have an account? Log In
                </button>
            </div>
        </div>
    );

    const renderForm = (isSignIn) => (
        <div className="relative z-10 w-full max-w-md p-10 bg-[rgba(0,0,0,0.7)] backdrop-blur-md border border-[rgba(255,10,10,0.3)] rounded-lg shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-[rgba(229,9,20,0.05)] to-transparent pointer-events-none rounded-lg" />

            <div className="flex justify-between items-center mb-8 relative z-10">
                <h2 className="text-white text-3xl font-bold">
                    {isSignIn ? "Log In" : "Sign Up"}
                </h2>
                <button onClick={() => { setView("choice"); setError(""); }} className="text-gray-400 hover:text-white text-sm transition-colors">
                    Back
                </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col space-y-4 relative z-10">
                {error && (
                    <div className="bg-[#e87c03] text-white p-2 rounded text-xs text-center border border-[rgba(255,255,255,0.2)]">
                        {error}
                    </div>
                )}
                {!isSignIn && (
                    <input
                        type="text"
                        placeholder="Full Name"
                        className="p-3 rounded bg-[rgba(255,255,255,0.08)] border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E50914] transition-all"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                )}
                <input
                    type="email"
                    placeholder="Email"
                    className="p-3 rounded bg-[rgba(255,255,255,0.08)] border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E50914] transition-all"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                {!isSignIn && (
                    <input
                        type="tel"
                        placeholder="Phone Number"
                        className="p-3 rounded bg-[rgba(255,255,255,0.08)] border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E50914] transition-all"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />
                )}
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        className="w-full p-3 rounded bg-[rgba(255,255,255,0.08)] border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E50914] transition-all"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                {!isSignIn && (
                    <p className="text-[10px] text-gray-400 px-1">
                        * Use 8+ characters with at least one number
                    </p>
                )}

                <div className="flex items-center space-x-2 px-1">
                    <input
                        type="checkbox"
                        id="showPass"
                        className="accent-[#E50914] w-3 h-3 cursor-pointer"
                        checked={showPassword}
                        onChange={(e) => setShowPassword(e.target.checked)}
                    />
                    <label htmlFor="showPass" className="text-gray-400 text-xs cursor-pointer select-none">
                        Show password
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={`py-3 bg-[#E50914] text-white font-bold rounded hover:bg-[#c00811] shadow-[0_4px_14px_0_rgba(229,9,20,0.39)] transition-all duration-200 mt-4 active:scale-95 ${loading && "opacity-50 cursor-not-allowed"}`}
                >
                    {loading ? "Processing..." : (isSignIn ? "Sign In" : "Get Started")}
                </button>

                <div className="flex items-center justify-between text-gray-400 text-sm mt-4">
                    <div className="flex items-center space-x-2">
                        <input type="checkbox" className="accent-[#E50914]" />
                        <span>Remember me</span>
                    </div>
                </div>
            </form>

            <div className="mt-12 text-gray-400 relative z-10 text-sm">
                <span>
                    {isSignIn ? "New to Netflix? " : "Already a member? "}
                </span>
                <span
                    className="text-white font-bold hover:underline cursor-pointer"
                    onClick={() => setView(isSignIn ? "signUp" : "signIn")}
                >
                    {isSignIn ? "Sign up now." : "Log in now."}
                </span>
            </div>
        </div>
    );

    return (
        <div className="relative h-screen w-screen flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: 'url("https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bca1-07581f88f773/12213b4c-9d85-4293-bc43-6d0E5f6D8E4D/IN-en-20220502-popsignuptwelve-perspective_alpha_website_large.jpg")' }}>

            <div className="absolute inset-0 bg-black/60" />

            {view === "choice" && renderChoice()}
            {view === "signIn" && renderForm(true)}
            {view === "signUp" && renderForm(false)}
        </div>
    );
}

export default Login;
