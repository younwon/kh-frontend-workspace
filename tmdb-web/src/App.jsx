import { Route, Routes } from "react-router-dom";
import { useState } from "react";
import "./App.css";
import Layout from "./components/layout/Layout";
import MediaList from "./features/media/MediaList";
import MediaDetail from "./features/media/MediaDetail";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<h1>하이</h1>} />

        <Route path="/media" element={<MediaList />} />
        <Route path="/media/:mediaType/:mediaId" element={<MediaDetail />} />
      </Route>
    </Routes>
  );
}

export default App;
