import { useState, useEffect } from 'react';
import { getGroups, getSchedule } from '../../services/api';
import { FaCalendarAlt, FaSearch } from 'react-icons/fa';

export default function ScheduleView() {
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState('');
  const [weekNumber, setWeekNumber] = useState(1);
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(false);

  const weekDays = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
  const parTimes = ['1-par (8:30)', '2-par (10:00)', '3-par (11:40)', '4-par (13:10)'];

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

  const fetchSchedule = async () => {
    if (!selectedGroup) return;
    setLoading(true);
    try {
      const res = await getSchedule(selectedGroup, weekNumber);
      setSchedule(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedule();
  }, [selectedGroup, weekNumber]);

  const getLesson = (day, par) => {
    const lesson = schedule.find(l => l.day_of_week === day && l.par_number === par);
    if (lesson) {
      return (
        <div className="text-sm">
          <div className="font-semibold text-gray-800">{lesson.subject_name || lesson.subject}</div>
          <div className="text-gray-500 text-xs">{lesson.teacher_name || lesson.teacher}</div>
          <div className="text-gray-400 text-xs">{lesson.classroom_number || lesson.classroom}</div>
        </div>
      );
    }
    return <div className="text-gray-300">—</div>;
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">📅 Dars jadvali</h1>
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
                <option key={g.id} value={g.id}>{g.name}</option>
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
              onClick={fetchSchedule}
              className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2"
            >
              <FaSearch /> Yuklash
            </button>
          </div>
        </div>
      </div>

      {loading && <div className="text-center py-10">Yuklanmoqda...</div>}

      {!loading && selectedGroup && schedule.length > 0 && (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Kun</th>
                  {parTimes.map((p, i) => (
                    <th key={i} className="px-4 py-3 text-left text-sm font-semibold text-gray-600">{p}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weekDays.map((day, dayIdx) => (
                  <tr key={dayIdx} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3 font-semibold bg-gray-50">{day}</td>
                    {[1, 2, 3, 4].map((par) => (
                      <td key={par} className="px-4 py-3 border-l">
                        {getLesson(dayIdx, par)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!loading && selectedGroup && schedule.length === 0 && (
        <div className="bg-yellow-50 text-yellow-700 p-4 rounded-lg text-center">
          ⚠️ Jadval topilmadi. Avval "Jadval yaratish" bo'limida jadval generatsiya qiling.
        </div>
      )}
    </div>
  );
}