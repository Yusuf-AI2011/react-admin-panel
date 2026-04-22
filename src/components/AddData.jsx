import axios from "axios";
import React, { useState } from "react";

const Add = ({ setAdd }) => {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  function SubmitMethod(e) {
    e.preventDefault();
    if (data.firstName && data.lastName && data.email) {
      axios.post(`http://localhost:3000/users`, data).then((data) => {
        console.log(data);
      });
    } else {
      alert("Something went wrong!");
    }
  }

  function HandleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <div>
      <form onSubmit={SubmitMethod}>
        <input
          name="firstName"
          onChange={HandleChange}
          value={data.firstName}
          placeholder="Firstname"
          type="text"
        />
        <input
          name="lastName"
          onChange={HandleChange}
          value={data.lastName}
          placeholder="Lastname"
          type="text"
        />
        <input
          name="email"
          onChange={HandleChange}
          value={data.email}
          placeholder="Email"
          type="email"
        />
        <button type="submit">Add</button>
        <button
          onClick={() => {
            setAdd({
              submit: false,
            });
          }}
        >
          Close
        </button>
      </form>
    </div>
  );
};

export default Add;
