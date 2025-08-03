import React from 'react'
import Home from './pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Couple from './pages/Couple'
import Story from './pages/Story'
import Gallery from './pages/Gallery'
import Events from './pages/Events'
import Blog from './pages/Blog'

export default function RoutingWadding() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Couple" element={<Couple />} />
                <Route path="/Story" element={<Story />} />
                <Route path="/Gallery" element={<Gallery />} />
                <Route path="/Events" element={<Events />} />
                <Route path="/Blog" element={<Blog />} />
            </Routes>
        </BrowserRouter>
    )
}


