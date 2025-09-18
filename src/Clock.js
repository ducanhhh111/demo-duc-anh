import React, { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer); // cleanup khi unmount
  }, []);

  return (
    <div style={{ margin: "20px", border: "1px solid #ccc", padding: "10px" }}>
      <h2>Đồng hồ thời gian thực</h2>
      <p>{time.toLocaleTimeString()}</p>
    </div>
  );
}

export default Clock;
