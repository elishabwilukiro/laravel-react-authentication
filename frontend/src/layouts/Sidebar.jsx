
import { Link, useNavigate } from "react-router";
import { useState } from "react";

import { useAuth } from "../context/AuthContext";
import api from "../api/api";
import { showSuccess, showError } from "../utils/notify";

const Sidebar = () => {

    const navigate = useNavigate();

    const { user, clearAuthState } = useAuth();

    const [loggingOut, setLoggingOut] = useState(false);


    // Logout function
    const handleLogout = async () => {

        if (loggingOut) return;

        setLoggingOut(true);

        try {

            // Call Laravel logout API
            const response = await api.post("/logout");

            showSuccess(
                response.data?.message || "Logout successful."
            );

        } catch (error) {

            console.error(
                "Logout Error:",
                error.response?.data || error.message
            );

            showError(
                "Could not contact server. Local session cleared."
            );

        } finally {

            // Clear authentication information
            clearAuthState();

            // Redirect to login page
            navigate("/", { replace: true });

            setLoggingOut(false);

        }

    };


    // Get user information
    const userName =
        user?.name || user?.full_name || "User";

    const userEmail =
        user?.email || "No email available";


    return (

        <aside className="flex flex-col w-64 min-h-screen bg-[#5841d8] text-white shrink-0 justify-between p-4">

            {/* Sidebar Header */}
            <div>

                <div className="px-4 py-5">

                    <h1 className="text-xl font-bold tracking-wide">
                        Dashboard
                    </h1>

                </div>


                <hr className="mb-5 border-white/20" />


                {/* Navigation */}
                <nav className="mt-4 space-y-1">

                    <Link
                        to="/profile"
                        className="flex items-center px-4 py-3 text-sm font-medium rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    >
                        Profile
                    </Link>

                </nav>

            </div>


            {/* Sidebar Footer */}
            <div className="space-y-4">

                {/* Authenticated User Information */}
                <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">

                    <div className="w-10 h-10 bg-white/20 rounded-full shrink-0 flex items-center justify-center">

                        <span className="text-lg font-bold">
                            {userName.charAt(0).toUpperCase()}
                        </span>

                    </div>


                    <div className="min-w-0">

                        <p className="text-sm font-semibold truncate">
                            {userName}
                        </p>

                        <p className="text-xs text-white/70 truncate">
                            {userEmail}
                        </p>

                    </div>

                </div>


                {/* Logout Button */}
                <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex items-center justify-center gap-3 w-full px-4 py-3 text-sm font-medium rounded-lg bg-red-500/20 text-white hover:bg-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >

                    {loggingOut ? (

                        <>
                            <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>

                            <span>Logging out...</span>
                        </>

                    ) : (

                        <>
                            <span>Logout</span>

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <polyline points="16 17 21 12 16 7" />
                                <line x1="21" y1="12" x2="9" y2="12" />
                            </svg>
                        </>

                    )}

                </button>

            </div>

        </aside>

    );

};

export default Sidebar;
