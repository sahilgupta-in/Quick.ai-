import { Route, Routes } from 'react-router'
import Home from './Pages/Home.jsx'
import Layout from './Pages/Layout.jsx'
import Dashboard from './Pages/Dashboard.jsx'
import WriteArticle from './Pages/WriteArticle.jsx'
import Blogtiltle from './Pages/Blogtiltle.jsx'
import Generateimages from './Pages/Generateimages.jsx'
import Removebackground from './Pages/Removebackground.jsx'
import Removeobject from './Pages/Removeobject.jsx'
import Reviewresume from './Pages/Reviewresume.jsx'
import Cummunity from './Pages/Cummunity.jsx'
import GetStarted from './Pages/GetStarted.jsx'
import ProtectedRoute from './Components/ProtectedRoute.jsx'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/get-started" element={<GetStarted />} />
        <Route
          path="/ai"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="WriteArticle" element={<WriteArticle />} />
          <Route path="Blogtiltle" element={<Blogtiltle />} />
          <Route path="Generateimages" element={<Generateimages />} />
          <Route path="Removebackground" element={<Removebackground />} />
          <Route path="Removeobject" element={<Removeobject />} />
          <Route path="Reviewresume" element={<Reviewresume />} />
          <Route path="Cummunity" element={<Cummunity />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
