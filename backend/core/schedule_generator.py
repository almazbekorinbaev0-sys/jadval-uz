import random
from datetime import time
from .models import Group, Subject, Teacher, Classroom, TeacherSubject, GroupSubject, Schedule

class ScheduleGenerator:
    def __init__(self, group_id, week_number=1):
        self.group = Group.objects.get(id=group_id)
        self.week_number = week_number
        self.week_days = [0, 1, 2, 3, 4, 5]  # Dushanba - Shanba
        self.par_times = [1, 2, 3, 4]  # 4 juftlik
        
    def generate(self):
        # Eski jadvalni o'chirish
        Schedule.objects.filter(group=self.group, week_number=self.week_number).delete()
        
        # Guruhga biriktirilgan fanlar
        group_subjects = GroupSubject.objects.filter(group=self.group).select_related('subject')
        
        if not group_subjects:
            return []
        
        # Har bir fan uchun o'qituvchilarni topish
        subject_teachers = {}
        for gs in group_subjects:
            teacher_subject = TeacherSubject.objects.filter(subject=gs.subject).select_related('teacher').first()
            if teacher_subject:
                total_lessons = gs.subject.total_lessons
                subject_teachers[gs.subject.id] = {
                    'subject': gs.subject,
                    'teacher': teacher_subject.teacher,
                    'lesson_type': gs.lesson_type,
                    'total_lessons': total_lessons,
                    'remaining': total_lessons
                }
        
        # Darslarni taqsimlash uchun holat
        busy_teachers = {}
        busy_classrooms = {}
        schedule_items = []
        
        # Har bir kun uchun darslar soni chegarasi
        daily_limit = self.group.max_weekly_daily_lessons
        saturday_limit = self.group.max_saturday_lessons
        
        # Barcha fanlar uchun darslarni taqsimlash (15 hafta davomida)
        # Har bir haftada fanning haftalik soatiga qarab darslar taqsimlanadi
        
        # Qolgan darslarni hisobga olgan holda taqsimlash
        max_attempts = 100
        attempt = 0
        
        while any(data['remaining'] > 0 for data in subject_teachers.values()) and attempt < max_attempts:
            attempt += 1
            
            for day in self.week_days:
                max_lessons = saturday_limit if day == 5 else daily_limit
                lessons_today = 0
                
                # Kunning qaysi soatlarida dars bo'lishini belgilash
                available_pars = self.par_times.copy()
                random.shuffle(available_pars)
                
                for par in available_pars:
                    if lessons_today >= max_lessons:
                        break
                    
                    # Dars qo'yish mumkin bo'lgan fanlarni topish
                    available_subjects = []
                    for subj_id, data in subject_teachers.items():
                        if data['remaining'] > 0:
                            # O'qituvchi band emasligini tekshirish
                            teacher_key = (data['teacher'].id, day, par)
                            if teacher_key not in busy_teachers:
                                available_subjects.append(data)
                    
                    if available_subjects:
                        # Eng ko'p qolgan darsga ega fanni tanlash
                        chosen = max(available_subjects, key=lambda x: x['remaining'])
                        
                        # Auditoriya tanlash
                        classroom = Classroom.objects.filter(
                            type=chosen['lesson_type'],
                            capacity__gte=self.group.student_count
                        ).first()
                        
                        if classroom:
                            classroom_key = (classroom.id, day, par)
                            if classroom_key not in busy_classrooms:
                                # Darsni qo'shish
                                schedule = Schedule(
                                    group=self.group,
                                    week_number=self.week_number,
                                    day_of_week=day,
                                    par_number=par,
                                    subject=chosen['subject'],
                                    teacher=chosen['teacher'],
                                    classroom=classroom,
                                    lesson_type=chosen['lesson_type']
                                )
                                schedule_items.append(schedule)
                                busy_teachers[(chosen['teacher'].id, day, par)] = True
                                busy_classrooms[classroom_key] = True
                                chosen['remaining'] -= 1
                                lessons_today += 1
        
        # Jadvalni saqlash
        if schedule_items:
            Schedule.objects.bulk_create(schedule_items)
        
        return schedule_items
    
    def get_schedule(self):
        return Schedule.objects.filter(
            group=self.group, 
            week_number=self.week_number
        ).select_related('subject', 'teacher', 'classroom')