// frontend/src/App.jsx
import { Routes, Route, Outlet } from "react-router-dom";
import Screen from "./components/Screen";
import MainView from "./components/MainView";
import FortunesPage from "./pages/FortunesPage";
import HoroscopePage from "./pages/HoroscopePage"; // <--- 1. IMPORTUJEMY NOWĄ STRONĘ

const AppLayout = () => (
  <Screen>
    <Outlet />
  </Screen>
);

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<MainView />} />
        <Route path="wrozby" element={<FortunesPage />} />
        <Route path="horoskop" element={<HoroscopePage />} />{" "}
        {/* <--- 2. DODAJEMY NOWĄ ŚCIEŻKĘ */}
        {/* ... inne trasy */}
      </Route>
    </Routes>
  );
}

export default App;
