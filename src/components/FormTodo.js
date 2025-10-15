import React, { useState } from "react";

const FormTodo = props => {
  const { handleAddItem } = props; 
  const [description, setDescription] = useState(""); 
  const handleSubmit = e => {
    e.preventDefault(); 
    handleAddItem({
      done: false,
      pending : false,
      id: (+new Date()).toString(),
      description
    });
    setDescription("");
  };
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <div>
          <input
            type="text"
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{ width: '400px' }} 
            className="mytextTask"
          />
          <button className="button"
            disabled={description ? "" : "disabled"}
          >
            Add
          </button>
        </div>
      </div>
    </form>
  );
};

export default FormTodo;