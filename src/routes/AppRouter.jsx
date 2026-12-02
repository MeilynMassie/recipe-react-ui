import { Routes, Route } from 'react-router'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import NotFoundPage from '../pages/NotFoundPage'
import ViewRecipesPage from '../pages/ViewRecipesPage'
import AddRecipePage from '../pages/AddRecipePage'
import FlipperPage from '../pages/FlipperPage'
import VisitFriendsKitchenPage from '../pages/VisitFriendsKitchenPage'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/recipes" element={<ViewRecipesPage />} />
      <Route path="/recipes/new" element={<AddRecipePage />} />
      <Route path="/notfound" element={<NotFoundPage />} />
      <Route path="/friends" element={<VisitFriendsKitchenPage />} />
      <Route path="/flipper" element={<FlipperPage />} />
    </Routes>
  )
}

export default AppRouter