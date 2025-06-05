import {
  BrowserRouter as Router,
  Route,
  Routes,
  BrowserRouter,
} from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Movies from "./pages/Movies";
import Recommendations from "./pages/Recommendations";
import Index from "./Index";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          {/* <Route index element={<Index />} /> */}
          <Route index element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/recommendations" element={<Recommendations />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
