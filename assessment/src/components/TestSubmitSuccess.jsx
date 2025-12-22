import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function TestSubmitSuccess() {

  const navigate = useNavigate();

  useEffect(() => {

    setTimeout(() => {
      localStorage.clear();
      navigate("/");
    }, 4000);

  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        fontFamily: "sans-serif"
      }}
    >

      <h1 style={{ color: "green", fontSize: "34px" }}>
        Test Submitted Successfully 🎉
      </h1>

      <p style={{ marginTop: "10px", fontSize: "18px" }}>
        Redirecting to login page...
      </p>

    </div>
  );
}
