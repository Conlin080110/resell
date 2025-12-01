import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import NewListing from './pages/NewListing.jsx';
export default function App(){return(<BrowserRouter><Routes><Route path='/' element={<Home/>}/><Route path='/new' element={<NewListing/>}/></Routes></BrowserRouter>)}