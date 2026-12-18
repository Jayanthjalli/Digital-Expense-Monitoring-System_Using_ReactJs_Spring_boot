import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';

import CampusPost from './CampusPost';
import GetStudents from './GetStudents';
import EditStudents from './EditStudents';

function App() {

    return (
        <div className="App">

            <h1>Hello, World!</h1>



<BrowserRouter>        

<Routes>
<Route path="/" element={<CampusPost />} />

<Route path="/getstudents" element={<GetStudents />} />
   <Route path="/edit/:id" element={<EditStudents />} />



    </Routes>


</BrowserRouter> 



        </div>
    );
}

export default App;