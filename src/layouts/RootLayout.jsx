import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const RootLayout = () => {
  //   const user = localStorage.getItem("user");
  //   const isAuthenticated = !!user;

  //   if (!isAuthenticated || user === "undefined") {
  //     window.location.href = "/login";
  //   }

  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

export default RootLayout;
