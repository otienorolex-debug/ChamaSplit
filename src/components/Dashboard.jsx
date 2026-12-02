import { useEffect, useState } from "react";
import api from "../api"; // Import your new file

export default function Dashboard() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // Automatically sends the Firebase token to FastAPI!
    api.get("/me")
      .then((res) => setProfile(res.data))
      .catch((err) => console.error("Auth sync failed:", err));
  }, []);

  if (!profile) return <p>Loading ChamaSplit...</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Welcome, {profile.name}</h1>
      <p className="text-gray-600">Verified email: {profile.email}</p>
    </div>
  );
}
