import { useContext } from "react";
import { Helper } from "../store/imp";

function Sign() {
  const { state, setstate, setsignup } = useContext(Helper);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
      

      <div className="w-full max-w-md bg-gradient-to-br from-cyan-600 to-indigo-700 text-white rounded-3xl p-6 shadow-2xl border border-white/20">


        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-extrabold tracking-wide">
            {state}
          </h1>
          <button
            onClick={() => setsignup(false)}
            className="text-red-400 hover:text-red-500 text-3xl font-bold transition"
          >
            ✕
          </button>
        </div>

        
        <form className="space-y-4">

          {state !== "LOGIN" && (
            <input
              type="text"
              placeholder="Enter Name"
              className="w-full px-4 py-2 rounded-xl bg-white/10 border border-white/30 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email ID"
            className="w-full px-4 py-2 rounded-xl bg-white/10 border border-white/30 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 rounded-xl bg-white/10 border border-white/30 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />

                  <button className="w-full mt-3 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold hover:scale-[1.03] transition duration-300">
            {state === "SIGN-UP" ? "CREATE ACCOUNT" : "LOGIN"}
          </button>

        
          <div className="flex items-start gap-2 mt-3">
            <input type="checkbox" className="mt-1" required />
            <p className="text-sm text-gray-200 leading-snug">
              By continuing, I agree to the{" "}
              <span className="text-cyan-300 font-semibold">
                Terms & Conditions
              </span>{" "}
              and{" "}
              <span className="text-cyan-300 font-semibold">
                Privacy Policy
              </span>
            </p>
          </div>

        
          {state === "LOGIN" ? (
            <p className="text-center mt-4 text-sm">
              Don’t have an account?
              <span
                className="ml-2 cursor-pointer text-cyan-300 font-bold hover:underline"
                onClick={() => setstate("SIGN-UP")}
              >
                Create one
              </span>
            </p>
          ) : (
            <p className="text-center mt-4 text-sm">
              Already have an account?
              <span
                className="ml-2 cursor-pointer text-cyan-300 font-bold hover:underline"
                onClick={() => setstate("LOGIN")}
              >
                Login
              </span>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Sign;
