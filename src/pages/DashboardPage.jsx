
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function DashboardPage() {

  const navigate = useNavigate();

  const { user, logout } = useAuth();

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">

          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-500 px-5 py-2 text-white hover:bg-red-600"
          >
            Logout
          </button>

        </div>

        {/* Profile Card */}
        <div className="rounded-xl bg-white p-8 shadow-lg">

          <div className="mb-8 flex flex-col items-center">

            <img
              src={user?.avatar || "https://placehold.co/150"}
              alt="Profile"
              className="mb-4 h-32 w-32 rounded-full object-cover"
            />

            <h2 className="text-2xl font-bold text-gray-800">
              {user?.fullName}
            </h2>

            <p className="text-gray-500">
              @{user?.username}
            </p>

          </div>

          {/* User Information */}
          <div className="space-y-5">

            <div className="border-b pb-3">
              <p className="text-sm text-gray-500">
                Full Name
              </p>

              <p className="font-semibold">
                {user?.fullName}
              </p>
            </div>

            <div className="border-b pb-3">
              <p className="text-sm text-gray-500">
                Username
              </p>

              <p className="font-semibold">
                {user?.username}
              </p>
            </div>

            <div className="border-b pb-3">
              <p className="text-sm text-gray-500">
                Email Address
              </p>

              <p className="font-semibold">
                {user?.email}
              </p>
            </div>

            <div className="border-b pb-3">
              <p className="text-sm text-gray-500">
                Account Created
              </p>

              <p className="font-semibold">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "Not available"}
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DashboardPage;
