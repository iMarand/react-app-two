import './App.css';
import HomePage from './Home';
import AboutPage from './About';
import APIS from './APIs';
import Dictionary from './DictionaryAPI';
import TeacherComponent from './Teachers';
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';



function App() {
	return (
		<>
			<BrowserRouter>
				<nav style={{display: "flex", gap: "40px"}}>
					<Link to="/">Home</Link>
					<Link to="/api">APIS</Link>
					<Link to="/about">About</Link>
					<Link to="/teacher/2">Teacher</Link>
					<Link to="/dictionary">Dictionary</Link>
				</nav>

				<Routes>
					<Route path='/api' element={<APIS/>}></Route>
					<Route path='/' element={<HomePage/>}></Route>
					<Route path='/about' element={<AboutPage/>}></Route>
					<Route path='/dictionary' element={<Dictionary/>}></Route>
					<Route path='/teacher/:id' element={<TeacherComponent/>}></Route>
				</Routes>
			</BrowserRouter>
		</>
	)
}

export default App;


