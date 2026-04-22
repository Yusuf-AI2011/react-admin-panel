import axios from "axios";
import React, { createContext, useState } from "react";
export const lastId = createContext(null);

const EditData = ({ data, id, setEdit }) => {
  const [res, setRes] = useState({
    id: id + 1,
    firstName: data?.data[id].firstName,
    lastName: data?.data[id].lastName,
    email: data?.data[id].email,
  });

  function HandleChange(e) {
    setRes({
      ...res,
      [e.target.name]: e.target.value,
    });
  }

  function SubmitMethod(e) {
    // e.preventDefault();
    axios.put(`http://localhost:3000/users/${id + 1}`, res).then((resp) => {
      console.log(resp);
    });
  }

  return (
    <div>
      <form onSubmit={SubmitMethod}>
        <input
          onChange={HandleChange}
          value={res.id}
          name="id"
          type="number"
          placeholder="ID"
        />
        <input
          onChange={HandleChange}
          value={res.firstName}
          name="firstName"
          type="text"
          placeholder="Firstsname"
        />
        <input
          onChange={HandleChange}
          value={res.lastName}
          name="lastName"
          type="text"
          placeholder="Lastname"
        />
        <input
          onChange={HandleChange}
          value={res.email}
          name="email"
          type="email"
          placeholder="Email"
        />
        <button type="submit">Submit</button>
        <button
          onClick={() => {
            setEdit({ submit: false });
          }}
        >
          Close
        </button>
      </form>
    </div>
  );
};

export default EditData;
