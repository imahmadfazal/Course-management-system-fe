import { useNavigate } from "react-router-dom";
import LogoutButton from "./LogoutButton";

const Signout = () => {
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem("token"); // clear auth
    navigate("/signin"); // redirect to login
  };

  return (
    <div>
      <LogoutButton onClick={handleSignOut} />
    </div>
  );
};

export default Signout;
