
import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Dashboard(){
  const { user } = useAuth();

  return (
    <div>
      <h1>Dashboard</h1>
      <div>
        <p><strong>Name:</strong> {user?.displayName || "No display name"}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>UID:</strong> {user?.uid}</p>
      </div>
      <p>Protected content: only visible to logged-in users.</p>
    </div>
  );
}
