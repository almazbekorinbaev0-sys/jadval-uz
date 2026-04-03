from django.db import models

class Subject(models.Model):
    name = models.CharField(max_length=200)
    short_name = models.CharField(max_length=20)
    weekly_hours = models.PositiveIntegerField(default=0)

    def __str__(self):
        return self.name

class Teacher(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    position = models.CharField(max_length=100, blank=True)
    max_weekly_hours = models.PositiveIntegerField(default=30)
    subjects = models.ManyToManyField(Subject, through='TeacherSubject')

    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}"

    def __str__(self):
        return self.full_name

class Group(models.Model):
    name = models.CharField(max_length=100)
    course = models.PositiveIntegerField(default=1)
    direction = models.CharField(max_length=200)
    student_count = models.PositiveIntegerField(default=0)
    subjects = models.ManyToManyField(Subject, through='GroupSubject')

    def __str__(self):
        return self.name

class Classroom(models.Model):
    TYPE_CHOICES = (
        ('lecture', 'Ma\'ruza'),
        ('practical', 'Amaliy'),
        ('lab', 'Laboratoriya'),
    )
    number = models.CharField(max_length=20)
    type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='lecture')
    capacity = models.PositiveIntegerField(default=30)

    def __str__(self):
        return f"{self.number} ({self.type})"

class TeacherSubject(models.Model):
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)

    class Meta:
        unique_together = ('teacher', 'subject')

    def __str__(self):
        return f"{self.teacher.full_name} - {self.subject.name}"

class GroupSubject(models.Model):
    group = models.ForeignKey(Group, on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)

    class Meta:
        unique_together = ('group', 'subject')

    def __str__(self):
        return f"{self.group.name} - {self.subject.name}"