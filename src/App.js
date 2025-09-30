
import { BrowserRouter as Router, Routes , Route} from "react-router-dom";
import Home from "./pages/Home";
import MovieTrailer from "./pages/MovieTrailer";

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:title" element={<MovieTrailer />} />
      </Routes>
    </Router>
  );
}

export default App;