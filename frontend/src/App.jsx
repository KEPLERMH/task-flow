import { BrowserRouter, Route, Routes } from "react-router-dom"
import { useEffect, useState } from "react"
import { currentUser } from "./services/authServices";
import MainLayout from "./layout/MainLayout";
import AuthLayouth from "./layout/AuthLayouth";
import Dashboard from "./pages/Dashboard"
import Analytics from "./pages/Analytics"
import Settings from "./pages/Settings"
import MyTask from "./pages/MyTask"
import Completed from "./pages/Completed"

function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {

    const checkAuth = async () => {
      try {
        const res = await currentUser();
        setUser(res.data)
      } catch (error) {
        console.log(error)
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, [])

  if (loading) {
    return <p>Loading...</p>
  }
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<AuthLayouth setUser={setUser} />} />
        <Route element={<MainLayout user={user} setUser={setUser} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tasks" element={<MyTask />} />
          <Route path="/completed" element={<Completed />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter >
  )
}

export default App
