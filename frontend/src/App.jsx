import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './components/Login';
import Layout from './components/Layout/Layout';
import Dashboard from './components/Dashboard/Dashboard';
import GroupsList from './components/Groups/GroupsList';
import GroupForm from './components/Groups/GroupForm';
import SubjectsList from './components/Subjects/SubjectsList';
import TeachersList from './components/Teachers/TeachersList';
import ClassroomsList from './components/Classrooms/ClassroomsList';
import ScheduleView from './components/Schedule/ScheduleView';
import ScheduleGenerate from './components/Schedule/ScheduleGenerate';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Yuklanmoqda...</div>;
  }

  if (!user) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/groups" element={<GroupsList />} />
          <Route path="/groups/new" element={<GroupForm />} />
          <Route path="/groups/:id/edit" element={<GroupForm />} />
          <Route path="/subjects" element={<SubjectsList />} />
          <Route path="/teachers" element={<TeachersList />} />
          <Route path="/classrooms" element={<ClassroomsList />} />
          <Route path="/schedule" element={<ScheduleView />} />
          <Route path="/schedule/generate" element={<ScheduleGenerate />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;