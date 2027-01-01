import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'
import RequireAuth from './auth/RequireAuth'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import AdminNotes from './pages/AdminNotes'
import CourseList from './pages/CourseList'
import Dashboard from './pages/Dashboard'
import Feedback from './pages/Feedback'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import SemesterList from './pages/SemesterList'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import SubjectList from './pages/SubjectList'
import SubjectPage from './pages/SubjectPage'

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="courses" element={<CourseList />} />
            <Route path="courses/:slug" element={<SemesterList />} />
            <Route path="courses/:slug/semester/:number" element={<SubjectList />} />
            <Route
              path="courses/:slug/semester/:number/subject/:subjectId"
              element={<SubjectPage />}
            />
            <Route path="sign-in" element={<SignIn />} />
            <Route path="sign-up" element={<SignUp />} />
            <Route
              path="dashboard"
              element={
                <RequireAuth>
                  <Dashboard />
                </RequireAuth>
              }
            />
            <Route
              path="feedback"
              element={
                <RequireAuth>
                  <Feedback />
                </RequireAuth>
              }
            />
            <Route
              path="admin/notes"
              element={
                <RequireAuth>
                  <AdminNotes />
                </RequireAuth>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </ErrorBoundary>
  )
}
