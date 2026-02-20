import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
export default function UserProtected({ children }) {
  const token = useSelector((state) => state.user.token); 
  console.log(token)

  if (!token) {
    return <Navigate to="/user/login" replace />;
  }

  
  return children;
}