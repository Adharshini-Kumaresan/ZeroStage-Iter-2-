import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginForm from "../components/Auth/LoginForm";
import RegisterForm from "../components/Auth/RegisterForm";
import TestContainer from "../components/Test/TestContainer";
import ResultsPage from "../components/Results/ResultsPage";
import DashboardRouter from "../components/Dashboard/DashboardRouter";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LoginForm />} />
                <Route path="/register" element={<RegisterForm />} />
                <Route path="/test" element={<TestContainer />} />
                <Route path="/results" element={<ResultsPage />} />
                <Route path="/dashboard" element={<DashboardRouter />} />
            </Routes>
        </BrowserRouter>
    );
}
