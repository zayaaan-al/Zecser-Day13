import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = () => {
    // Fake register + auto login
    login({ name: "New User" });

    // Redirect to dashboard
    navigate("/login");
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Register Page</h2>
      <button
        onClick={handleRegister}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Register
      </button>
    </div>
  );
};

export default Register;