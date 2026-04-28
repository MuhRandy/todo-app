import { useAuth } from "./hooks/useAuth";
import Auth from "./components/Auth";
import Dashboard from "./pages/Dashboard";

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-400">⏳ Memuat...</div>
      </div>
    );
  }

  return user ? <Dashboard /> : <Auth onSuccess={() => {}} />;
}

export default App;
