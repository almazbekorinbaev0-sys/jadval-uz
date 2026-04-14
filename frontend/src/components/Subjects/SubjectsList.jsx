import { useState, useEffect } from 'react';
import { getSubjects, createSubject, updateSubject, deleteSubject } from '../../services/api';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaSave } from 'react-icons/fa';

export default function SubjectsList() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', short_name: '', lecture_hours: 0, practical_hours: 0, lab_hours: 0 });

  const fetchData = async () => {
    try {
      const res = await getSubjects();
      setSubjects(res.data);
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
        await updateSubject(editingId, formData);
      } else {
        await createSubject(formData);
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ name: '', short_name: '', lecture_hours: 0, practical_hours: 0, lab_hours: 0 });
      fetchData();
    } catch (err) {
      alert('Saqlashda xatolik');
    }
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      short_name: item.short_name,
      lecture_hours: item.lecture_hours,
      practical_hours: item.practical_hours,
      lab_hours: item.lab_hours
    });
    setEditingId(item.id);
    setShowModal(true);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`"${name}" fanni o'chirmoqchimisiz?`)) {
      await deleteSubject(id);
      fetchData();
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <div className="text-center py-10">Yuklanmoqda...</div>;

  const calculateLessons = (hours) => Math.floor(hours / 2);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">📚 Fanlar</h1>
        <button
          onClick={() => {
            setEditingId(null);
            setFormData({ name: '', short_name: '', lecture_hours: 0, practical_hours: 0, lab_hours: 0 });
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
        >
          <FaPlus /> Yangi fan
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Fan nomi</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Qisqartma</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Ma'ruza</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Amaliy</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Jami dars</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((subject) => {
              const total = calculateLessons(subject.lecture_hours) + calculateLessons(subject.practical_hours) + calculateLessons(subject.lab_hours);
              return (
                <tr key={subject.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-3 font-medium">{subject.name}</td>
                  <td className="px-6 py-3">{subject.short_name}</td>
                  <td className="px-6 py-3 text-center">
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">
                      {calculateLessons(subject.lecture_hours)} dars
                    </span>
                  </td>
                  <td className="px-6 py-3 text-center">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
                      {calculateLessons(subject.practical_hours)} dars
                    </span>
                  </td>
                  <td className="px-6 py-3 text-center font-semibold">{total} dars</td>
                  <td className="px-6 py-3 text-center space-x-3">
                    <button onClick={() => handleEdit(subject)} className="text-blue-600 hover:text-blue-800">
                      <FaEdit className="inline" />
                    </button>
                    <button onClick={() => handleDelete(subject.id, subject.name)} className="text-red-600 hover:text-red-800">
                      <FaTrash className="inline" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 rounded-t-xl">
              <h2 className="text-xl font-bold text-white">
                {editingId ? '✏️ Fanni tahrirlash' : '➕ Yangi fan qo\'shish'}
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Fan nomi"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Qisqartma"
                  value={formData.short_name}
                  onChange={(e) => setFormData({ ...formData, short_name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Ma'ruza soati</label>
                  <input
                    type="number"
                    placeholder="Soat"
                    value={formData.lecture_hours}
                    onChange={(e) => setFormData({ ...formData, lecture_hours: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Amaliy soati</label>
                  <input
                    type="number"
                    placeholder="Soat"
                    value={formData.practical_hours}
                    onChange={(e) => setFormData({ ...formData, practical_hours: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Lab soati</label>
                  <input
                    type="number"
                    placeholder="Soat"
                    value={formData.lab_hours}
                    onChange={(e) => setFormData({ ...formData, lab_hours: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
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