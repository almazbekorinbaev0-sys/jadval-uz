import { useState, useEffect } from 'react';
import { getTeachers, createTeacher, updateTeacher, deleteTeacher } from '../../services/api';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaSave } from 'react-icons/fa';

export default function TeachersList() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', phone: '', email: '', position: '', max_weekly_hours: 30
  });

  const fetchData = async () => {
    try {
      const res = await getTeachers();
      setTeachers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateTeacher(editingId, formData);
      } else {
        await createTeacher(formData);
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ first_name: '', last_name: '', phone: '', email: '', position: '', max_weekly_hours: 30 });
      fetchData();
    } catch (err) {
      alert('Saqlashda xatolik');
    }
  };

  const handleEdit = (item) => {
    setFormData({
      first_name: item.first_name,
      last_name: item.last_name,
      phone: item.phone || '',
      email: item.email || '',
      position: item.position || '',
      max_weekly_hours: item.max_weekly_hours
    });
    setEditingId(item.id);
    setShowModal(true);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`"${name}" o'qituvchini o'chirmoqchimisiz?`)) {
      await deleteTeacher(id);
      fetchData();
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <div className="text-center py-10">Yuklanmoqda...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">👨‍🏫 O'qituvchilar</h1>
        <button
          onClick={() => {
            setEditingId(null);
            setFormData({ first_name: '', last_name: '', phone: '', email: '', position: '', max_weekly_hours: 30 });
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
        >
          <FaPlus /> Yangi o'qituvchi
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Ism</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Familiya</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Telefon</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Lavozim</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Maks soat</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher) => (
              <tr key={teacher.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-3">{teacher.first_name}</td>
                <td className="px-6 py-3">{teacher.last_name}</td>
                <td className="px-6 py-3">{teacher.phone || '-'}</td>
                <td className="px-6 py-3">{teacher.position || '-'}</td>
                <td className="px-6 py-3 text-center">{teacher.max_weekly_hours}</td>
                <td className="px-6 py-3 text-center space-x-3">
                  <button onClick={() => handleEdit(teacher)} className="text-blue-600 hover:text-blue-800">
                    <FaEdit className="inline" />
                  </button>
                  <button onClick={() => handleDelete(teacher.id, teacher.first_name)} className="text-red-600 hover:text-red-800">
                    <FaTrash className="inline" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 rounded-t-xl">
              <h2 className="text-xl font-bold text-white">
                {editingId ? '✏️ O\'qituvchini tahrirlash' : '➕ Yangi o\'qituvchi qo\'shish'}
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-2 gap-3 mb-4">
                <input
                  type="text"
                  placeholder="Ism"
                  value={formData.first_name}
                  onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
                <input
                  type="text"
                  placeholder="Familiya"
                  value={formData.last_name}
                  onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Telefon"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div className="mb-4">
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Lavozimi"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div className="mb-6">
                <label className="block text-xs text-gray-500 mb-1">Maksimal haftalik soat</label>
                <input
                  type="number"
                  value={formData.max_weekly_hours}
                  onChange={(e) => setFormData({ ...formData, max_weekly_hours: parseInt(e.target.value) || 30 })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition flex items-center gap-2"
                >
                  <FaTimes /> Bekor
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                >
                  <FaSave /> Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}