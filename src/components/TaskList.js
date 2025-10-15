import React from "react";
import Checkbox from './CheckBox';

const TaskList = props => {
  const { list, setList } = props;

  const onChangeStatus = e => {
    const { name, checked } = e.target;

    const updateList = list.map(item => ({
      ...item,
      done: item.id === name ? checked : item.done
    }));
    setList(updateList);
  };

  const onClickRemoveItem = e => {
    const updateList = list.filter(item => !item.done);
    setList(updateList);
  };

  const chk = list.map(item => (
    <Checkbox key={item.id} data={item} onChange={onChangeStatus} />
  ));
  return (
    <div className="task">
      {list.length ? chk : "No tasks"}
      {list.length ? (
        <p><hr className="hr"></hr>
          <button className="button" onClick={onClickRemoveItem}>
            Delete Done
          </button>
        </p>
      ) : null}
    </div>
  );
};

export default TaskList;