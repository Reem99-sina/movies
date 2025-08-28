import "./App.css";
import { Route, Routes } from "react-router-dom";
import { MainHeader } from "./components/header/main-header";
import { LandingPage } from "./page/landing-page";
import { DetailMovie } from "./page/detail-movie";
import { NotFound } from "./page/not-found";

function App() {
  return (
    <>
      <div className="bg-[url('/background.jpg')] bg-no-repeat w-screen h-screen relative overflow-x-hidden">
        <div className=" bg-[#000000a6] h-full flex items-center justify-center flex-col gap-4">
          <Routes>
            <Route path="/" element={<MainHeader />}>
              <Route path="/" element={<LandingPage />} index />
              <Route path="/movie-detail/:id" element={<DetailMovie />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
