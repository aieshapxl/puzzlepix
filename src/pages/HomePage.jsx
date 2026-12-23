import React from "react";
import Navbar from "../components/Navbar";
import { Outlet, useLocation } from "react-router";
import Footer from "../components/Footer";
import Snowfall from "react-snowfall";

const HomePage = () => {
  const pathName = useLocation()
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#d0cbc9] text-[#354b40]">
      {pathName !== "/camera" && (
        <Snowfall
          color="#ffffff"
          snowflakeCount={90}
          speed={[0.5, 2]}
          wind={[-0.5, 1.5]}
          radius={[1, 4]}
          style={{
            position: "fixed",
            inset: 0,
            width: "100%",
            height: "100%",
            zIndex: 40,
            pointerEvents: "none",
          }}
        />
      )}

      <Navbar />

      <main className="relative z-10 flex-1 pt-24">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
