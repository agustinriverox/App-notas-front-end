import { Routes,Route } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import CreateNotePage from "./Pages/CreateNotePage";
import EditNote from "./Pages/EditNote";
import {ToastContainer} from "react-toastify"

function App() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-3.5">
      <Routes>
        <Route path="/" element={<HomePage></HomePage>}></Route>
        <Route
          path="/CreateNotePage"
          element={<CreateNotePage></CreateNotePage>}
        ></Route>
        <Route path="/EditNote/:id" element={<EditNote></EditNote>}></Route>
      </Routes>
      <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar={false} closeOnClick rtl={false} pauseOnFocusLoss draggable theme="light" />
    </div>
  );
}

export default App
