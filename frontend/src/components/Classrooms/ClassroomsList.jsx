import { useState, useEffect } from 'react';
import { getClassrooms, createClassroom, updateClassroom, deleteClassroom } from '../../services/api';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaSave } from 'react-icons/fa';

export default function ClassroomsList() {
  const [classrooms, setClassrooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ number: '', type: 'lecture', capacity: 30 });

  const fetchData = async () => {
    try {
      const res = await getClassrooms();
      setClassrooms(res.data);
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
        await updateClassroom(editingId, formData);
      } else {
        await createClassroom(formData);
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ number: '', type: 'lecture', capacity: 30 });
      fetchData();
    } catch (err) {
      alert('Saqlashda xatolik');
    }
  };

  const handleEdit = (item) => {
    setFormData({
      number: item.number,
      type: item.type,
      capacity: item.capacity
    });
    setEditingId(item.id);
    setShowModal(true);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`"${name}" auditoriyani o'chirmoqchimisiz?`)) {
      await deleteClassroom(id);
      fetchData();
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getTypeLabel = (type) => {
    switch(type) {
      case 'lecture': return 'Ma\'ruza';
      case 'practical': return 'Amaliy';
      case 'lab': return 'Laboratoriya';
      default: return type;
    }
  };

  if (loading) return <div className="text-center py-10">Yuklanmoqda...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🏛️ Auditoriyalar</h1>
        <button
          onClick={() => {
            setEditingId(null);
            setFormData({ number: '', type: 'lecture', capacity: 30 });
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
        >
          <FaPlus /> Yangi auditoriya
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Xona raqami</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Turi</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Sig'imi</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {classrooms.map((classroom) => (
              <tr key={classroom.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-3">{classroom.number}</td>
                <td className="px-6 py-3">{getTypeLabel(classroom.type)}</td>
                <td className="px-6 py-3 text-center">{classroom.capacity}</td>
                <td className="px-6 py-3 text-center space-x-3">
                  <button onClick={() => handleEdit(classroom)} className="text-blue-600 hover:text-blue-800">
                    <FaEdit className="inline" />
                  </button>
                  <button onClick={() => handleDelete(classroom.id, classroom.number)} className="text-red-600 hover:text-red-800">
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
                {editingId ? '✏️ Auditoriyani tahrirlash' : '➕ Yangi auditoriya qo\'shish'}
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Xona raqami"
                  value={formData.number}
                  onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div className="mb-4">
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="lecture">Ma'ruza</option>
                  <option value="practical">Amaliy</option>
                  <option value="lab">Laboratoriya</option>
                </select>
              </div>
              <div className="mb-6">
                <input
                  type="number"
                  placeholder="Sig'imi"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 30 })}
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