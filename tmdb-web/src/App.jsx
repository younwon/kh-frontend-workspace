import { Route, Routes } from "react-router-dom";
import { useState } from "react";
import "./App.css";
import Layout from "./components/layout/Layout";
import MediaList from "./features/media/MediaList";
import MediaDetail from "./features/media/MediaDetail";
import Login from "./features/member/Login";
import { SignUp } from "./features/member/SignUp";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<MediaList />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        <Route path="/media" element={<MediaList />} />
        <Route path="/media/:mediaType/:mediaId" element={<MediaDetail />} />
      </Route>
    </Routes>
  );
}

export default App;
