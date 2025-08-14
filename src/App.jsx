import { ChakraProvider } from '@chakra-ui/react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import CreateProduct from './components/CreateProduct'
import Layout from './components/Layout'
import Inventory from './pages/Inventory'
import CategoryManager from './components/CreateCategory'
import BranchManager from './pages/BranchManager'
import PointOfSale from './components/PointOfSale'
import OpenCashRegister from './components/OpenCashRegister'
import  CashMovement from './components/CashMovement'
import CashRegisterContainer from './components/CashRegisterContainer'
import Suppliers from './pages/Suppliers'
import CreatePurchas from './components/CreatePurchase'


function App() {
  return (
    <ChakraProvider>
      <Router>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Rutas protegidas envueltas en Layout */}
          <Route
            path="/dashboard"
            element={
              <Layout>
                <Dashboard />
              </Layout>
            }
          />
          <Route
            path="/create-product"
            element={
              <Layout>
                <CreateProduct />
              </Layout>
            }
          />
          <Route
            path="/inventory"
            element={
              <Layout>
                <Inventory />
              </Layout>
            }
          />
          <Route
            path="/category-manager"
            element={
              <Layout>
                <CategoryManager />
              </Layout>
            }
          />
          <Route
            path="/branch-manager"
            element={
              <Layout>
                <BranchManager />
              </Layout>
            }
          />
          <Route
            path="/point-of-sale"
            element={
              <Layout>
                <PointOfSale />
              </Layout>
            }
          />
          <Route
            path="/open-cash-register"
            element={
              <Layout>
                <CashRegisterContainer/>
              </Layout>
            }
          />
          <Route
            path="/cash-movement"
            element={
              <Layout>
                <CashMovement />
              </Layout>
            }
          />
          <Route
            path="/suppliers"
            element={
              <Layout>
                <Suppliers />
              </Layout>
            }
          />

          <Route
            path="/create-purchase"
            element={
              <Layout>
                <CreatePurchas />
              </Layout>
            }
          />

          {/* Agrega más rutas protegidas así */}
        </Routes>
      </Router>
    </ChakraProvider>
  );
}


export default App
