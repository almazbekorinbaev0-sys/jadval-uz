import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getGroups, deleteGroup } from '../../services/api';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

export default function GroupsList() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchGroups = async () => {
    try {
      const res = await getGroups();
      setGroups(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`"${name}" guruhini o'chirmoqchimisiz?`)) {
      await deleteGroup(id);
      fetchGroups();
    }
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  if (loading) return <div className="text-center py-10">Yuklanmoqda...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Guruhlar</h1>
        <Link
          to="/groups/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
        >
          <FaPlus size={16} /> Yangi guruh
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Nomi</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Semestr</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Smena</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Talabalar</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <tr key={group.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-3">{group.name}</td>
                <td className="px-6 py-3">{group.semester || '-'}</td>
                <td className="px-6 py-3">{group.shift || '-'}</td>
                <td className="px-6 py-3 text-center">{group.student_count}</td>
                <td className="px-6 py-3 text-center space-x-3">
                  <Link to={`/groups/${group.id}/edit`} className="text-blue-600 hover:text-blue-800">
                    <FaEdit className="inline" />
                  </Link>
                  <button onClick={() => handleDelete(group.id, group.name)} className="text-red-600 hover:text-red-800">
                    <FaTrash className="inline" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}