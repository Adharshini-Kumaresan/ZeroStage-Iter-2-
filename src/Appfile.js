import React from "react";
import { AuthProvider } from "./context/AuthContext";
import Routes from "./pages"; // import your router setup

function App() {
  return (
    <AuthProvider>
      <Routes />
    </AuthProvider>
  );
}

export default App;
