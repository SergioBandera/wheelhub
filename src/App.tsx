import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import NewUser from "./pages/new-user/NewUser";
import { PrimeReactProvider } from "primereact/api";
import SideMenu from "./components/side-menu/SideMenu";
import Users from "./pages/users/Users";
import EditUser from "./pages/edit-user/EditUser";

function App() {
  return (
    <PrimeReactProvider>
      <div className="flex h-screen w-screen">
        <BrowserRouter>
          <SideMenu />
          <main className="flex-1 overflow-auto bg-gray-50">
            <Routes>
              <Route path="/users" element={<Users />} />
              <Route path="/users/new" element={<NewUser />} />
              <Route path="/users/edit" element={<EditUser />} />
              <Route path="*" element={<Navigate to="/users" replace />} />
            </Routes>
          </main>
        </BrowserRouter>
      </div>
    </PrimeReactProvider>
  );
}

export default App;
