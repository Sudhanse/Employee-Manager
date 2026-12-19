import { BrowserRouter, Routes, Route } from "react-router-dom";

import EmployeeList from "./app/pages/EmployeeList";
import EmployeeForm from "./app/pages/EmployeeForm";
import Navbar from "./app/components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container">

        <Routes>

          <Route
            path="/"
            element={<EmployeeList />}
          />

          <Route
            path="/add"
            element={<EmployeeForm />}
          />

          <Route
            path="/edit/:id"
            element={<EmployeeForm />}
          />

        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;