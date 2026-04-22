import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { DeleteContext } from "../App";
const DataList = () => {
  const [data, setData] = useState({
    data: [],
  });
  const api = `http://localhost:3000/users`;

  const { setAdd, setEdit, setDelete } = useContext(DeleteContext);

  useEffect(() => {
    axios.get(api).then((res) => {
      setData({ data: res?.data });
    });
  }, []);

  return (
    <div className="datalist">
      <button
        onClick={() => {
          setAdd({
            submit: true,
          });
        }}
      >
        Add +
      </button>
      <table className="table">
        <thead className="thead">
          <tr>
            <th>ID</th>
            <th>FirstName</th>
            <th>LastName</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody className="tbody">
          {data.data.map(({ id, firstName, lastName, email }) => (
            <tr className="tr" key={id}>
              <td>{id}</td>
              <td>{firstName}</td>
              <td>{lastName}</td>
              <td>{email}</td>
              <td>
                <button
                  className="button"
                  onClick={() => {
                    setEdit({ id: id, submit: true, data: data });
                  }}
                >
                  Edit
                </button>
                <button
                  className="button"
                  onClick={() => {
                    setDelete({ id: id, submit: true });
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataList;
