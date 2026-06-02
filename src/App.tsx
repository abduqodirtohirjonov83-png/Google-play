import Header from "./components/Header";
import { Route, Routes } from "react-router-dom";

import Games from "./Pages/Games";
import Apps from "./Pages/Apps";
import Books from "./Pages/Books";
import Kids from "./Pages/Kids";

import AllAges from "./KidsPage.tsx/AllAges";
import AgeUp from "./KidsPage.tsx/AgeUp";
import Ages from "./KidsPage.tsx/Ages";

import BookDetail from "./detail/BookDetail";
import AllAgesDetail from "./detail/AllAgesDetail";
import AgeUpDetail from "./detail/AgeUpDetail";
import AgesDetail from "./detail/AgesDetail";
import AppDetail from "./detail/AppsDetail";

const App = () => {
  return (
    <Header>
      <Routes>
        <Route path="/games" element={<Games />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/books" element={<Books />} />

        <Route path="/book/:id" element={<BookDetail />} />
        <Route path="/game/:id" element={<AllAgesDetail />} />
        <Route path="/ageup/:id" element={<AgeUpDetail />} />
        <Route path="/ages/:id" element={<AgesDetail />} />
        <Route path="/app/:id" element={<AppDetail/>} />

        <Route path="/kids" element={<Kids />}>
          <Route path="allage" element={<AllAges />} />
          <Route path="ageup" element={<AgeUp />} />
          <Route path="ages" element={<Ages />} />
        </Route>
      </Routes>
    </Header>
  );
};

export default App;