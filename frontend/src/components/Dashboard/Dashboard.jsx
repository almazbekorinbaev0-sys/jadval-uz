import { useState, useEffect } from 'react';
import { getGroups, getSubjects, getTeachers, getClassrooms } from '../../services/api';
import { FaUsers, FaBook, FaChalkboardTeacher, FaBuilding } from 'react-icons/fa';

export default function Dashboard() {
  const [stats, setStats] = useState({ groups: 0, subjects: 0, teachers: 0, classrooms: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getGroups(), getSubjects(), getTeachers(), getClassrooms()])
      .then(([g, s, t, c]) => setStats({
        groups: g.data.length,
        subjects: s.data.length,
        teachers: t.data.length,
        classrooms: c.data.length
      }))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-64">Yuklanmoqda...</div>;
  }

  const cards = [
    { title: 'Guruhlar', value: stats.groups, icon: FaUsers, color: 'bg-blue-500' },
    { title: 'Fanlar', value: stats.subjects, icon: FaBook, color: 'bg-green-500' },
    { title: 'O\'qituvchilar', value: stats.teachers, icon: FaChalkboardTeacher, color: 'bg-yellow-500' },
    { title: 'Auditoriyalar', value: stats.classrooms, icon: FaBuilding, color: 'bg-red-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Boshqaruv paneli</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
            <div className={`${card.color} p-4 text-white`}>
              <div className="flex justify-between items-center">
                <card.icon size={40} />
                <span className="text-3xl font-bold">{card.value}</span>
              </div>
              <div className="mt-3 text-lg font-semibold">{card.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}