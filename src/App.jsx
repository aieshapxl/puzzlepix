import React from "react";
import { RouterProvider } from "react-router";
import { AppRoutes } from "./router/AppRoutes";

const App = () => {
  return (
    <div>
      <RouterProvider router={AppRoutes} />
    </div>
  );
};

export default App;