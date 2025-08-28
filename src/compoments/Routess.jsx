import React from "react";
import { Route, Routes } from "react-router-dom";
import TodoList from "./TodoList";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

const Routess = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/About" element={<About />} />
      <Route path="/TodoList" element={<TodoList />} />
    </Routes>
  );
};

export default Routess;
