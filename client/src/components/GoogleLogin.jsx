import React from "react";
import { FcGoogle } from "react-icons/fc";
import { Button } from "./ui/button";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "@/helper/firebase";
import { RouteIndex } from "@/helper/RouteName";
import { showToast } from "@/helper/showToast";
import { useNavigate } from "react-router-dom";
import { getEvn } from "@/helper/getEnv";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/user/user.slice";

const GoogleLogin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogin = async () => {
    try {
      const googleResponse = await signInWithPopup(auth, provider);
      const user = googleResponse.user;
      const bodyData = {
        name: user.displayName,
        email: user.email,
        avatar: user.photoURL,
      };
      const response = await fetch(
        `${getEvn("VITE_API_BASE_URL")}/auth/google-login`,
        {
          method: "post",
          headers: { "Content-type": "application/json" },
          credentials: "include",
          body: JSON.stringify(bodyData),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        return showToast("error", data.message);
      }
      dispatch(setUser(data.user));
      navigate(RouteIndex);
      showToast("success", data.message);
    } catch (error) {
      showToast("error", error.message);
    }
  };

  return (
    <div>
      <Button onClick={handleLogin} variant="varient" className="w-full">
        <FcGoogle />
        Continue With Google
      </Button>
    </div>
  );
};

export default GoogleLogin;
