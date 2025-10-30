import React from "react";

const Home = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  return (
    <div className="container mt-4">
      <h2>Welcome {user ? user.username : "Guest"}</h2>
      <p>This is the ExpenseEase home. Normal users can view their data; admins can manage users.</p>
    </div>
  );
};

export default Home;
