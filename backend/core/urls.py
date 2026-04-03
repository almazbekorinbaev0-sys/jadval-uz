from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    SubjectViewSet, TeacherViewSet, GroupViewSet, 
    ClassroomViewSet, TeacherSubjectViewSet, GroupSubjectViewSet
)

router = DefaultRouter()
router.register('subjects', SubjectViewSet)
router.register('teachers', TeacherViewSet)
router.register('groups', GroupViewSet)
router.register('classrooms', ClassroomViewSet)
router.register('teacher-subjects', TeacherSubjectViewSet)
router.register('group-subjects', GroupSubjectViewSet)

urlpatterns = [
    path('', include(router.urls)),
]