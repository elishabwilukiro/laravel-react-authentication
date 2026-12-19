
import { useState, useEffect } from "react";
import Sidebar from "../../layouts/Sidebar";
import { useAuth } from "../../context/AuthContext";
import { Navigate } from "react-router";

function Profile() {

    const { user, loading } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
        email: ""
    });

      useEffect(() => {
        if (user) {
          setFormData({
            name: user.name || user.full_name || "",
            email: user.email || ""
          });
        }
    }, [user]);


    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    };


    const handleSubmit = async (e) => {
      e.preventDefault();

        console.log("Updated Profile:", formData);

    };

    // if (!user) {
    //   return (<Navigate to={'/'} replace />);
    // }

    return (

        <div className="flex min-h-screen bg-[#f8f9fa] font-sans antialiased text-[#333333]">

            <Sidebar />

            <main className="bg-gray-200 flex-1 p-8 overflow-y-auto">
                <header className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">
                        Profile
                    </h2>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-500">
                            Welcome back,
                            <strong className="text-gray-800 font-semibold ml-1">
                                {user.name || user.full_name || "User"}
                            </strong>
                        </span>

                        <div className="w-8 h-8 bg-[#dbe1f9] rounded-full flex items-center justify-center">
                            <span className="font-bold text-[#5841d8]">
                                {(user.name || user.full_name || "U")
                                    .charAt(0)
                                    .toUpperCase()}
                            </span>
                        </div>

                    </div>

                </header>


                <div className="space-y-6">

                    {/* Personal Information */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        <div className="md:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">

                            <h3 className="text-lg font-bold text-gray-900 mb-6">
                                Personal Information
                            </h3>

                            <div className="space-y-4">

                                <div>
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                                        Full Name
                                    </p>

                                    <p className="text-sm text-gray-800 font-medium">
                                        {user.name || user.full_name || "N/A"}
                                    </p>
                                </div>


                                <div>
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                                        Email
                                    </p>

                                    <p className="text-sm text-gray-800 font-medium">
                                        {user.email || "N/A"}
                                    </p>
                                </div>


                                <div>
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                                        Member Since
                                    </p>

                                    <p className="text-sm text-gray-800 font-medium">
                                        {user.email_verified_at
                                            ? new Date(user.email_verified_at).toLocaleDateString()
                                            : "N/A"}
                                    </p>
                                </div>

                            </div>

                        </div>


                        {/* Profile Picture */}
                        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center">

                            <h3 className="text-lg font-bold text-gray-900 mb-6">
                                Profile Picture
                            </h3>

                            <div className="flex flex-col items-center justify-center flex-1 py-4">

                                <div className="w-28 h-28 bg-[#dbe1f9] rounded-full mb-4 flex items-center justify-center">

                                    <span className="text-4xl font-bold text-[#5841d8]">
                                        {(user.name || user.full_name || "U")
                                            .charAt(0)
                                            .toUpperCase()}
                                    </span>

                                </div>

                                <button
                                    type="button"
                                    className="text-sm font-semibold text-[#5841d8] hover:underline"
                                >
                                    Change Photo
                                </button>

                            </div>

                        </div>

                    </div>


                    {/* Update Information */}
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">

                        <h3 className="text-lg font-bold text-gray-900 mb-6">
                            Update Information
                        </h3>

                        <form
                            className="space-y-5"
                            onSubmit={handleSubmit}
                            autoComplete="off"
                        >

                            <div>

                                <label
                                    htmlFor="name"
                                    className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2"
                                >
                                    Full Name
                                </label>

                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-[#5841d8] focus:ring-1 focus:ring-[#5841d8]"
                                />

                            </div>


                            <div>

                                <label
                                    htmlFor="email"
                                    className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2"
                                >
                                    Email
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-[#5841d8] focus:ring-1 focus:ring-[#5841d8]"
                                />

                            </div>


                            <div className="pt-2">

                                <button
                                    type="submit"
                                    className="px-5 py-2.5 bg-[#5841d8] text-white text-sm font-semibold rounded-lg shadow-sm hover:bg-[#4732be] transition-colors"
                                >
                                    Update Profile
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>

    );

}

export default Profile;
