from rest_framework import serializers
from .models import Subject, Teacher, Group, Classroom, TeacherSubject, GroupSubject

class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = '__all__'

class TeacherSerializer(serializers.ModelSerializer):
    full_name = serializers.ReadOnlyField()
    
    class Meta:
        model = Teacher
        fields = '__all__'

class GroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = Group
        fields = '__all__'

class ClassroomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Classroom
        fields = '__all__'

class TeacherSubjectSerializer(serializers.ModelSerializer):
    teacher_name = serializers.ReadOnlyField(source='teacher.full_name')
    subject_name = serializers.ReadOnlyField(source='subject.name')
    
    class Meta:
        model = TeacherSubject
        fields = ['id', 'teacher', 'subject', 'teacher_name', 'subject_name']

class GroupSubjectSerializer(serializers.ModelSerializer):
    group_name = serializers.ReadOnlyField(source='group.name')
    subject_name = serializers.ReadOnlyField(source='subject.name')
    
    class Meta:
        model = GroupSubject
        fields = ['id', 'group', 'subject', 'group_name', 'subject_name']