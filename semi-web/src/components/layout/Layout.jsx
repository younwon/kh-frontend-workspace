import { Outlet } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./header";

export function Layout({ user, setUser }) {
  return (
    <>
      <Header user={user} setUser={setUser} />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
