import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    // Mock auth: store user info in localStorage
    const user = { email };
    try {
      localStorage.setItem("user:v1", JSON.stringify(user));
    } catch {}

    // Redirect to home
    navigate("/home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-white">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg border border-orange-100">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Welcome</h2>
          <p className="text-orange-600 mt-2">Sign in to StrideX</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email" className="text-gray-700">Email</Label>
            <Input 
              id="email" 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="mt-1 border-orange-200 focus:border-orange-500 focus:ring-orange-500"
              required 
            />
          </div>
          <div>
            <Label htmlFor="password" className="text-gray-700">Password</Label>
            <Input 
              id="password" 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="mt-1 border-orange-200 focus:border-orange-500 focus:ring-orange-500"
              required 
            />
          </div>

          {error && <div className="text-sm text-red-500 bg-red-50 p-2 rounded">{error}</div>}

          <Button 
            type="submit" 
            className="w-full bg-orange-500 hover:bg-orange-600 text-white transition-colors"
          >
            Sign in
          </Button>
        </form>

        <div className="mt-6 text-sm text-center space-y-2">
          <p className="text-gray-500">
            For demo purposes this is a mock login that stores your email locally.
          </p>
          <div className="h-px bg-orange-100 my-4"></div>
          <p className="text-orange-600 font-medium">
            Experience the comfort of StrideX
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
