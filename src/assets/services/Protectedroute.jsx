import React, { Children, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

const Protectedroute = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/signin");
    }
  }, [token, navigate]);

  if (token) {
    return <Outlet />;
  }

  // return <Outlet />;
};

export default Protectedroute;
