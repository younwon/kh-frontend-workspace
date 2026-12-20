import { Chapter01 } from "./chapters/chapter01/Chapter01";
import { Chapter02 } from "./chapters/chapter02/Chapter02";
import { Chapter03 } from "./chapters/chapter03/Chapter03";
import { FoodDetail } from "./chapters/foods/FoodDetail";
import { Foods } from "./chapters/foods/Foods";
import { HumanDelete } from "./chapters/humans/HumanDelete";
import { HumanDetail } from "./chapters/humans/HumanDetail";
import { HumanInsert } from "./chapters/humans/HumanInsert";
import { HumanList } from "./chapters/humans/HumanList";
import { Study } from "./chapters/study/Study";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Home } from "./components/Home";
import { Routes, Route } from "react-router";

function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chap01" element={<Chapter01 />} />
          <Route path="/chap02" element={<Chapter02 />} />
          <Route path="/chap03" element={<Chapter03 />} />
          <Route path="/study" element={<Study />} />
          <Route path="/humans" element={<HumanList />} />
          <Route path="/human" element={<HumanDetail />} />
          <Route path="/create" element={<HumanInsert />} />
          <Route path="/delete" element={<HumanDelete />} />
          <Route path="/foods" element={<Foods />} />
          <Route path="/foods/:id" element={<FoodDetail />} />
          <Route path="*" element={<h1>존재하지 않는 페이지입니다.</h1>} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
