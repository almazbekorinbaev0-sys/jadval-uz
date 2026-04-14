from django.contrib import admin
from .models import *

@admin.register(University)
class UniversityAdmin(admin.ModelAdmin):
    list_display = ('name', 'address', 'phone')
    search_fields = ('name',)

@admin.register(Faculty)
class FacultyAdmin(admin.ModelAdmin):
    list_display = ('name', 'university')
    list_filter = ('university',)
    search_fields = ('name',)

@admin.register(Direction)
class DirectionAdmin(admin.ModelAdmin):
    list_display = ('name', 'code', 'faculty')
    list_filter = ('faculty',)
    search_fields = ('name',)

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('number', 'direction')
    list_filter = ('direction',)

@admin.register(Semester)
class SemesterAdmin(admin.ModelAdmin):
    list_display = ('number', 'course', 'year')
    list_filter = ('course',)

@admin.register(Shift)
class ShiftAdmin(admin.ModelAdmin):
    list_display = ('name', 'start_time', 'order')
    ordering = ('order',)

@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
    list_display = ('name', 'short_name', 'lecture_hours', 'practical_hours', 'lab_hours', 'total_lessons')
    search_fields = ('name',)

@admin.register(Teacher)
class TeacherAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'position', 'phone', 'email', 'max_weekly_hours')
    search_fields = ('first_name', 'last_name', 'email')
    # filter_horizontal ni o'chirib tashlang yoki izohlang
    # filter_horizontal = ('subjects',)

@admin.register(Classroom)
class ClassroomAdmin(admin.ModelAdmin):
    list_display = ('number', 'type', 'capacity')
    list_filter = ('type',)

@admin.register(Group)
class GroupAdmin(admin.ModelAdmin):
    list_display = ('name', 'semester', 'shift', 'max_weekly_daily_lessons', 'max_saturday_lessons', 'student_count')
    list_filter = ('semester__course__direction', 'shift')
    search_fields = ('name',)

@admin.register(TeacherSubject)
class TeacherSubjectAdmin(admin.ModelAdmin):
    list_display = ('teacher', 'subject')
    list_filter = ('teacher', 'subject')

@admin.register(GroupSubject)
class GroupSubjectAdmin(admin.ModelAdmin):
    list_display = ('group', 'subject', 'lesson_type')
    list_filter = ('group', 'subject', 'lesson_type')

@admin.register(Schedule)
class ScheduleAdmin(admin.ModelAdmin):
    list_display = ('group', 'week_number', 'day_of_week', 'par_number', 'subject', 'teacher', 'classroom')
    list_filter = ('group', 'week_number', 'day_of_week')