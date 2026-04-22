import axios from "axios";
import React, { memo, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [login, setLogin] = useState({
    username: "emilys",
    password: "emilyspass",
    expiresInMins: 30,
  });
  const navigate = useNavigate();
  const api = `https://dummyjson.com/user/login`;

  function HandleChange(e) {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  }

  function SubmitMethod(e) {
    e.preventDefault();
    axios
      .post(api, login)
      .then((data) => {
        localStorage.setItem("token", data?.data?.accessToken);
        navigate("/dashboard");
      })
      .catch(() => {
        alert("Something went wrong!");
        setLogin({
          username: "",
          password: "",
          token: "",
        });
      });
  }

  return (
    <div className="login">
      <form className="login-form" onSubmit={SubmitMethod}>
        <input
          className="login-input"
          onChange={HandleChange}
          name="username"
          placeholder="Username ..."
          value={login.username}
          type="text"
        />
        <input
          className="login-input"
          onChange={HandleChange}
          name="password"
          placeholder="Password ..."
          value={login.password}
          type="password"
        />
        <button className="login-button" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default memo(Login);
