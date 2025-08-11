import Navbar from './component/Navbar.jsx';
import Home from './pages/Home';
import About from './pages/About.jsx';
import Blog from'./pages/Blog.jsx';
import PostDetail from './pages/PostDetail.jsx';
import Destination from './pages/Places.jsx';
import Food from './pages/Food.jsx';
import Favorites from './pages/Favorites.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ProfileSetting from './pages/ProfileSetting.jsx';
import ThemeSetting from './pages/ThemeSetting.jsx';
import TravelStats from './widgets/TravelStats.jsx';
import { ToastContainer } from 'react-toastify';
import { Route,Routes} from 'react-router-dom';
import CurrencyRates from './widgets/currencyrates.jsx';


function Container() {
    return (
        <div className="page-wrapper">
            <Navbar />
            <div className="bodypages"> 
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/about' element={<About />} />
                    <Route path='/blog' element={<Blog />} />
                    <Route path='/posts/:documentId' element={<PostDetail />} />
                    <Route path='/desti' element={<Destination />} />
                    <Route path='/food' element={<Food />} />
                    <Route path='/favorites' element={<Favorites />} />
                    <Route path='/login' element={<Login />} />
                    
                    <Route path='/dashboard' element={<Dashboard />}>
                        <Route index element={<ProfileSetting />} />
                        <Route path="profile" element={<ProfileSetting />} />
                        <Route path="theme" element={<ThemeSetting />} />
                        <Route path="favorites" element={<Favorites />} />
                        <Route path="travelstats" element={<TravelStats />} />
                        <Route path="currencyrates" element={<CurrencyRates />} />
                    </Route>
                </Routes>

                <ToastContainer position="top-right" autoClose={3000} />
            </div>
            <footer>
                <p> &copy;2025 Wander Notes ~ Blog. All rights reserved.</p>
                <p> Designed with ❤️ by Raizel Criz Tayao. </p>
            </footer>
        </div>
    );
}

export default Container;