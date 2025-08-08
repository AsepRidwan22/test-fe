import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import Topbar from "../components/Header";
import { useNavigate } from "react-router-dom";
import GoogleLogo from '../assets/logo-google.svg';

const SignIn = () => {
  const [form, setForm] = useState({
    username: "",
    password: ""
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Sending data:", {
        username: form.username,
        password: form.password,
      });

      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: form.username,
          password: form.password,
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("user", JSON.stringify(data));
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Topbar />
      <div className="min-h-screen flex flex-col justify-center items-center bg-background-overlay px-4">
        <div className="text-center mb-8">
          <h1 className="text-2xl text-font-primary font-bold">Selamat Datang</h1>
          <p className="text-sm text-font-secondary">Silahkan Sign In untuk melanjutkan</p>
        </div>

        <div className="w-full max-w-md bg-white p-6 rounded-md shadow">
          <form onSubmit={handleSubmit}>
            <Input
              label="Username"
              name="username"
              placeholder="Username"
              type="text"
              value={form.username}
              onChange={handleChange}
              autocomplete="email"
            />
            <Input
              label="Password"
              name="password"
              placeholder="Password"
              type="password"
              value={form.password}
              onChange={handleChange}
              autocomplete="password"
            />

            {error && <p className="text-red-600 text-sm mt-2">{error}</p>}

            <div className="text-right mb-4">
              <a href="#" className="text-bold text-primary hover:underline">Forgot Password</a>
            </div>

            <Button type="submit" className="bg-primary text-font-light hover:bg-primary-600">Sign In</Button>

            <div className="my-5 text-sm text-center text-font-secondary">Or</div>

            <Button type="submit" className="flex items-center justify-center text-center gap-2 border text-gray-dark shadow-custom-light">
              <img src={GoogleLogo} alt="Google" className="w-5 h-5" />
              <span>Sign In</span>
            </Button>


          </form>
        </div>
      </div>
    </>
  );
};

export default SignIn;
