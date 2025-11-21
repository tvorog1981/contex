import { useContext, useEffect, useState } from "react";
import { MainContext } from "./components/Context/MainContext";

function App() {
  const { state, removeTodo, addTodo, complitedTodo } = MainContext();

  // setState(addTodo(state, { id: 5, todo: "todo 5", complited: true }));
  // console.log(getTodo(state));
  // addTodo();
  console.log(state);
  useEffect(() => {}, [state, addTodo]);
  const [todo, setTodo] = useState("");
  const addTodoLocale = () => {
    addTodo(state, { id: Date.now(), todo: todo, complited: false });
  };
  return (
    <div className="main">
      <div className="add">
        {" "}
        <input
          type="text"
          onChange={(e) => setTodo(e.target.value)}
          value={todo}
        />
        <button className="add_btn" onClick={addTodoLocale}>
          add
        </button>
      </div>
      {state.state.todos.length === 0 && <div>Список пустой</div>}
      <div className="list-items">
        {state.state.todos.length > 0 &&
          state.state.todos.map((todo) => {
            return (
              <div className="item" key={todo.id}>
                <div className={todo.complited ? "line" : ""}>{todo.todo}</div>
                <button
                  className="item-btn"
                  onClick={() => removeTodo(state, todo.id)}
                >
                  delete
                </button>
                <button
                  className="item-btn"
                  onClick={() => complitedTodo(state, todo.id)}
                >
                  complited
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
}

export default App;
