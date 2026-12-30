import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import Home from './pages/Home'
import Trips from './pages/Trips'
import TripDetail from './pages/TripDetail'
import NotFound from './pages/NotFound'
import { Destinations, Categories, CategoryTrips, CustomTrip, About, Contact, Blog, SingleBlog, Confirmation, Legal } from './pages/GenericPages'
export default function App(){return <BrowserRouter><Routes><Route element={<SiteLayout/>}><Route index element={<Home/>}/><Route path="trips" element={<Trips/>}/><Route path="trips/:slug" element={<TripDetail/>}/><Route path="destinations" element={<Destinations/>}/><Route path="destinations/:slug" element={<Destinations/>}/><Route path="categories" element={<Categories/>}/><Route path="categories/:category" element={<CategoryTrips/>}/><Route path="custom-trip" element={<CustomTrip/>}/><Route path="about" element={<About/>}/><Route path="contact" element={<Contact/>}/><Route path="blog" element={<Blog/>}/><Route path="blog/:slug" element={<SingleBlog/>}/><Route path="enquiry-confirmation" element={<Confirmation/>}/><Route path="privacy" element={<Legal type="privacy"/>}/><Route path="terms" element={<Legal type="terms"/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></BrowserRouter>}
