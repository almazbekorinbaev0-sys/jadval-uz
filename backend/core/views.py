from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Subject, Teacher, Group, Classroom, TeacherSubject, GroupSubject
from .serializers import (
    SubjectSerializer, TeacherSerializer, GroupSerializer, 
    ClassroomSerializer, TeacherSubjectSerializer, GroupSubjectSerializer,
    ScheduleSerializer
)
from .schedule_generator import ScheduleGenerator

class SubjectViewSet(viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer
    permission_classes = [permissions.IsAuthenticated]

class TeacherViewSet(viewsets.ModelViewSet):
    queryset = Teacher.objects.all()
    serializer_class = TeacherSerializer
    permission_classes = [permissions.IsAuthenticated]

class GroupViewSet(viewsets.ModelViewSet):
    queryset = Group.objects.all()
    serializer_class = GroupSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    @action(detail=True, methods=['post'])
    def generate_schedule(self, request, pk=None):
        group = self.get_object()
        week_number = request.data.get('week_number', 1)
        
        generator = ScheduleGenerator(group.id, week_number)
        schedule = generator.generate()
        
        serializer = ScheduleSerializer(schedule, many=True)
        return Response({
            'success': True,
            'message': f"{group.name} guruhi uchun {week_number}-hafta jadvali yaratildi",
            'schedule': serializer.data,
            'count': len(schedule)
        })
    
    @action(detail=True, methods=['get'])
    def get_schedule(self, request, pk=None):
        group = self.get_object()
        week_number = request.query_params.get('week', 1)
        
        generator = ScheduleGenerator(group.id, int(week_number))
        schedule = generator.get_schedule()
        
        serializer = ScheduleSerializer(schedule, many=True)
        return Response(serializer.data)

class ClassroomViewSet(viewsets.ModelViewSet):
    queryset = Classroom.objects.all()
    serializer_class = ClassroomSerializer
    permission_classes = [permissions.IsAuthenticated]

class TeacherSubjectViewSet(viewsets.ModelViewSet):
    queryset = TeacherSubject.objects.all()
    serializer_class = TeacherSubjectSerializer
    permission_classes = [permissions.IsAuthenticated]

class GroupSubjectViewSet(viewsets.ModelViewSet):
    queryset = GroupSubject.objects.all()
    serializer_class = GroupSubjectSerializer
    permission_classes = [permissions.IsAuthenticated]