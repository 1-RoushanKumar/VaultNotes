import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { signOut, user } = useAuth();
  return (
    <div className="p-10">
      <h1 className="text-2xl">Welcome, {user.email}</h1>
      <button
        onClick={signOut}
        className="mt-4 bg-red-500 text-white p-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
