import React from "react";

function Welcome() {

  const username = localStorage.getItem("username");

  return (
    <div>
      <h1>Welcome {username}</h1>
      <p>Login successful</p>
    </div>
  );
}

export default Welcome;