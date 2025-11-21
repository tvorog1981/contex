import { createContext, useState, useContext } from "react";

export const initState = {
  state: {
    todos: [
      { id: 1, todo: "todo 1", complited: false },
      { id: 2, todo: "todo 2", complited: false },
      { id: 3, todo: "todo 3", complited: true },
      { id: 4, todo: "todo 4", complited: true },
    ],
  },
};
// export const getTodos = (state) => {
//   return state.todos;
// };
// export const addTodo = (state, data) => {
//   state = { ...state, todos: [...state.todos, data] };
//   console.log(state);
// };
// export const removeTodo = (state, id) => {
//   state = {
//     ...this.state,
//     todos: this.state.todos.filter((elem) => id != elem.id),
//   };
// };

const Main = createContext();

export const Manager = ({ children, initState }) => {
  const [state, setState] = useState(initState);

  const addTodo = (s, data) => {
    console.log(s);
    setState({ state: { ...s.state, todos: [...s.state.todos, data] } });
  };
  const removeTodo = (s, id) => {
    setState({
      state: {
        ...s.state,
        todos: [...s.state.todos.filter((elem) => id != elem.id)],
      },
    });
  };
  const complitedTodo = (s, idTodo) => {
    setState({
      state: {
        ...s.state,
        todos: [
          ...s.state.todos.map((elem) => {
            if (elem.id === idTodo) {
              return { ...elem, complited: !elem.complited };
            } else {
              return elem;
            }
          }),
        ],
      },
    });
  };
  return (
    <Main.Provider
      value={{ state, addTodo, removeTodo, setState, complitedTodo }}
    >
      {children}
    </Main.Provider>
  );
};
export const MainContext = () => useContext(Main);
