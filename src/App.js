import './App.css';
import Main from './pages/Main'
import Blog from './pages/Blog';
import Learn from './pages/Learn';
import Contacts from './pages/Contacts';
import Navbar from './components/Navbar';
import {
  Route,
  Routes,
  BrowserRouter,
} from "react-router-dom";
import SingleBlog from './pages/SingleBlog';
import Admin from './pages/Admin';
import Exercise from './pages/Exercise';

function App() {
  return (
    <Navbar>
      <BrowserRouter>
        <Routes>
          <Route path="/">
            <Route
              index
              element={<Main />}
            />
            <Route path="/blogs" element={<Blog />} />
            <Route path="/macies" element={<Learn />} />
            <Route path="/kontakti" element={<Contacts />} />
            <Route path="/posts/:id" element={<SingleBlog />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/uzd/:id" element={<Exercise />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Navbar>
  );
}

export default App;
