import './App.css';
import DashboardLayout from './Layouts/DashboardLayout.jsx';
import HomePage from './pages/HomePage.jsx';

export default function App() {
  return (
    <DashboardLayout>
      <HomePage />
    </DashboardLayout>
  );
}