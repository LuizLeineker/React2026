import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

//import Home from "./pages/content/Home";
//import SignIn from "./pages/users/SignIn";
//import SignUp from "./pages/users/SignUp";

function App() {
  return (
    //<div>
      //<h1>React funcionando!</h1>
    //</div>
    <BrowserRouter>
            <h1>REACT</h1>
            <Routes>
                {/* Página inicial <Route path="/" element={<Home />} */}
             

                {/* <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />
                */}
              

                {/* Tarefas */}
                {/* <Route path="/tasks/create/:userId" element={<CreateTask />} />
                <Route path="/tasks/search/:userId" element={<SearchTask />} />
                <Route path="/tasks/update/:taskId/:userId" element={<UpdateTask />} / */}
           

                {/* Etiquetas */}
                {/* <Route path="/labels/:userId" element={<ListLabels />} />
                <Route path="/labels/create/:userId" element={<CreateLabel />} /> */}
             

                {/* Rota inválida */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    
  );
}

export default App;
