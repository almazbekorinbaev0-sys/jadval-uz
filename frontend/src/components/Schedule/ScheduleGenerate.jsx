import { useState, useEffect } from 'react';
import { getGroups, generateSchedule } from '../../services/api';
import { FaCog, FaCheckCircle } from 'react-icons/fa';

export default function ScheduleGenerate() {
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState('');
  const [weekNumber, setWeekNumber] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await getGroups();
        setGroups(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchGroups();
  }, []);

  const handleGenerate = async () => {
    if (!selectedGroup) {
      setError('Iltimos, guruh tanlang');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await generateSchedule(selectedGroup, weekNumber);
      setResult(res.data);
    } catch (err) {
      setError('Jadval yaratishda xatolik yuz berdi');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">⚙️ Avtomatik jadval yaratish</h1>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Guruh tanlang</label>
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="">-- Guruh tanlang --</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>{g.name} {g.shift ? `(${g.shift})` : ''}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hafta raqami (1-15)</label>
            <input
              type="number"
              min="1"
              max="15"
              value={weekNumber}
              onChange={(e) => setWeekNumber(parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={handleGenerate}
              disabled={loading || !selectedGroup}
              className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <FaCog /> {loading ? 'Yaratilmoqda...' : 'Jadval yaratish'}
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4">
          ⚠️ {error}
        </div>
      )}

      {result && (
        <div className="bg-green-50 text-green-700 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <FaCheckCircle className="text-green-600" />
            <span className="font-semibold">{result.message}</span>
          </div>
          <p>Jami darslar soni: {result.count}</p>
          <button
            onClick={() => window.location.href = '/schedule'}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            📅 Jadvalni ko'rish
          </button>
        </div>
      )}

      <div className="mt-6 text-center text-gray-400 text-sm">
        💡 Eslatma: Jadval generatsiya qilish uchun avval guruh, fan, o'qituvchi va auditoriya ma'lumotlarini kiriting
      </div>
    </div>
  );
}