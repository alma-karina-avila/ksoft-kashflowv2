import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MonthlySummary from './pages/MonthlySummary';
import Expenses from './pages/Expenses';
import Incomes from './pages/Incomes';
import Payments from './pages/Payments';
import ExpenseCategories from './pages/ExpenseCategories';
import PaymentCategories from './pages/PaymentCategories';
import IncomeCategories from './pages/IncomeCategories';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<MonthlySummary />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/incomes" element={<Incomes />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/expense-categories" element={<ExpenseCategories />} />
            <Route path="/payment-categories" element={<PaymentCategories />} />
            <Route path="/income-categories" element={<IncomeCategories />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;


