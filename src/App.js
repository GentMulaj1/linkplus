import { Route, Routes } from 'react-router-dom';
import './App.scss';
import Home from './pages/Home/Home';
import Header from './component/Header/Header';
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './component/Footer/Footer';
import UserDetail from './pages/UserDetail/UserDetail';

function App() {
  return (
    <div className="App">
      <Header/>
        <Routes>
          <Route path="/" element={<Home />} />
        <Route path="/:id" element={<UserDetail />} />

        </Routes>

      <Footer />
    </div>
  );
}

export default App;
