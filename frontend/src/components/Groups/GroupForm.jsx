import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getGroups, createGroup, updateGroup } from '../../services/api';
import { FaSave, FaTimes } from 'react-icons/fa';

export default function GroupForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    semester: '',
    shift: '',
    max_weekly_daily_lessons: 3,
    max_saturday_lessons: 2,
    student_count: 0
  });

  useEffect(() => {
    if (id) {
      fetchGroup();
    }
  }, [id]);

  const fetchGroup = async () => {
    try {
      const response = await getGroups();
      const group = response.data.find(g => g.id === parseInt(id));
      if (group) {
        setFormData({
          name: group.name,
          semester: group.semester || '',
          shift: group.shift || '',
          max_weekly_daily_lessons: group.max_weekly_daily_lessons || 3,
          max_saturday_lessons: group.max_saturday_lessons || 2,
          student_count: group.student_count || 0
        });
      }
    } catch (err) {
      setError('Ma\'lumotlarni yuklashda xatolik');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (id) {
        await updateGroup(id, formData);
      } else {
        await createGroup(formData);
      }
      navigate('/groups');
    } catch (err) {
      setError('Saqlashda xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
          <h1 className="text-xl font-bold text-white">
            {id ? '✏️ Guruhni tahrirlash' : '➕ Yangi guruh qo\'shish'}
          </h1>
        </div>
        
        {error && (
          <div className="m-4 bg-red-50 text-red-600 p-3 rounded-lg">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Guruh nomi *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Semestr ID</label>
            <input
              type="number"
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Smena</label>
            <select
              name="shift"
              value={formData.shift}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="">-- Tanlang --</option>
              <option value="1-smena (8:30)">1-smena (8:30)</option>
              <option value="2-smena (11:40)">2-smena (11:40)</option>
              <option value="3-smena (14:40)">3-smena (14:40)</option>
            </select>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Hafta ichi maksimal darslar (Dush-Juma)</label>
            <select
              name="max_weekly_daily_lessons"
              value={formData.max_weekly_daily_lessons}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value={2}>2 dars</option>
              <option value={3}>3 dars</option>
              <option value={4}>4 dars</option>
            </select>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Shanba kuni maksimal darslar</label>
            <select
              name="max_saturday_lessons"
              value={formData.max_saturday_lessons}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value={0}>0 dars (dam olish)</option>
              <option value={1}>1 dars</option>
              <option value={2}>2 dars</option>
              <option value={3}>3 dars</option>
              <option value={4}>4 dars</option>
            </select>
          </div>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Talabalar soni</label>
            <input
              type="number"
              name="student_count"
              value={formData.student_count}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/groups')}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition flex items-center gap-2"
            >
              <FaTimes /> Bekor qilish
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2 disabled:opacity-50"
            >
              <FaSave /> {loading ? 'Saqlanmoqda...' : 'Saqlash'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}