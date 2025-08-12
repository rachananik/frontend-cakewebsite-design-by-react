// src/App.js
import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Signup from "./pages/Signup";
import Home from "./pages/Home";
// import ProtectedRoute from "./components/ProtectedRoute";

import Navbar from "./components/Navbar";
function App() {
  return (
    <>
<Navbar></Navbar>
<Home></Home></>

  //   <Routes>
  //     <Route path="/" element={<Signup />} />
  //     <Route
  //       path="/home"
  //       element={
  //         <ProtectedRoute>
  //           <Home />
  //         </ProtectedRoute>
  //       }
  //     />
  //   </Routes>
  // 
  // 
  );
}
export default App;
