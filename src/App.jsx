import React, { createContext, useEffect, useState } from "react";
import Router from "./Router/Router";
import axios from "axios";
import EditData from "./components/EditData";
import AddData from "./components/AddData";
import "./App.css";
export const DeleteContext = createContext(null);
const App = () => {
  const [Data, setData] = useState({
    data: [],
  });
  const [Delete, setDelete] = useState({
    id: 0,
    submit: false,
  });
  const [Edit, setEdit] = useState({
    id: 0,
    data: [],
    submit: false,
  });
  const [Add, setAdd] = useState({
    submit: false,
  });

  useEffect(() => {
    Delete.submit
      ? axios.delete(`http://localhost:3000/users/${Delete.id}`)
      : null;
  }, [Delete]);

  return (
    <DeleteContext.Provider value={{ setAdd, setDelete, setEdit, setData }}>
      <div>
        {Edit.submit ? (
          <EditData setEdit={setEdit} data={Edit.data} id={Edit.id - 1} />
        ) : null}
        {Add.submit ? <AddData setAdd={setAdd} /> : null}
        <Router />
      </div>
    </DeleteContext.Provider>
  );
};

export default App;
