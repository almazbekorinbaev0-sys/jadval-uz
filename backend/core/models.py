from django.db import models

# ==================== UNIVERSITET STRUKTURASI ====================

class University(models.Model):
    name = models.CharField(max_length=200, verbose_name="Universitet nomi")
    address = models.TextField(blank=True, verbose_name="Manzil")
    phone = models.CharField(max_length=20, blank=True, verbose_name="Telefon")

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Universitet"
        verbose_name_plural = "Universitetlar"


class Faculty(models.Model):
    name = models.CharField(max_length=200, verbose_name="Fakultet nomi")
    university = models.ForeignKey(University, on_delete=models.CASCADE, related_name='faculties')

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Fakultet"
        verbose_name_plural = "Fakultetlar"


class Direction(models.Model):
    name = models.CharField(max_length=200, verbose_name="Yo'nalish nomi")
    code = models.CharField(max_length=20, blank=True, verbose_name="Kodi")
    faculty = models.ForeignKey(Faculty, on_delete=models.CASCADE, related_name='directions')

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Yo'nalish"
        verbose_name_plural = "Yo'nalishlar"


class Course(models.Model):
    number = models.IntegerField(choices=[(1, '1-kurs'), (2, '2-kurs'), (3, '3-kurs'), (4, '4-kurs')])
    direction = models.ForeignKey(Direction, on_delete=models.CASCADE, related_name='courses')

    def __str__(self):
        return f"{self.number}-kurs ({self.direction.name})"

    class Meta:
        verbose_name = "Kurs"
        verbose_name_plural = "Kurslar"


class Semester(models.Model):
    number = models.IntegerField(choices=[(1, '1-semestr'), (2, '2-semestr')])
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='semesters')
    year = models.IntegerField(default=2025, verbose_name="O'quv yili")

    def __str__(self):
        return f"{self.course} - {self.number}-semestr"

    class Meta:
        verbose_name = "Semestr"
        verbose_name_plural = "Semestrlar"


class Shift(models.Model):
    name = models.CharField(max_length=50, verbose_name="Smena nomi")
    start_time = models.TimeField(verbose_name="Boshlanish vaqti")
    order = models.IntegerField(default=0, verbose_name="Tartib")

    def __str__(self):
        return f"{self.name} ({self.start_time})"

    class Meta:
        verbose_name = "Smena"
        verbose_name_plural = "Smenalar"


# ==================== ASOSIY MODELLAR ====================

class Subject(models.Model):
    name = models.CharField(max_length=200, verbose_name="Fan nomi")
    short_name = models.CharField(max_length=20, verbose_name="Qisqartmasi")
    
    # Soatlarda (masalan 44 soat ma'ruza, 46 soat amaliy)
    lecture_hours = models.PositiveIntegerField(default=0, verbose_name="Ma'ruza soatlari")
    practical_hours = models.PositiveIntegerField(default=0, verbose_name="Amaliy soatlari")
    lab_hours = models.PositiveIntegerField(default=0, verbose_name="Laboratoriya soatlari")
    
    @property
    def total_hours(self):
        return self.lecture_hours + self.practical_hours + self.lab_hours
    
    @property
    def lecture_lessons(self):
        """Ma'ruza darslari soni (1 dars = 80 minut = 2 soat)"""
        return self.lecture_hours // 2
    
    @property
    def practical_lessons(self):
        return self.practical_hours // 2
    
    @property
    def lab_lessons(self):
        return self.lab_hours // 2
    
    @property
    def total_lessons(self):
        return self.lecture_lessons + self.practical_lessons + self.lab_lessons
    
    @property
    def weekly_lecture(self):
        """Haftalik ma'ruza darslari (taxminiy)"""
        return round(self.lecture_lessons / 15, 1)
    
    @property
    def weekly_practical(self):
        return round(self.practical_lessons / 15, 1)

    def __str__(self):
        return f"{self.name} ({self.short_name})"

    class Meta:
        verbose_name = "Fan"
        verbose_name_plural = "Fanlar"


class Teacher(models.Model):
    first_name = models.CharField(max_length=100, verbose_name="Ism")
    last_name = models.CharField(max_length=100, verbose_name="Familiya")
    phone = models.CharField(max_length=15, blank=True, null=True, verbose_name="Telefon")
    email = models.EmailField(blank=True, null=True, verbose_name="Email")
    position = models.CharField(max_length=100, blank=True, verbose_name="Lavozimi")
    max_weekly_hours = models.PositiveIntegerField(default=30, verbose_name="Maksimal haftalik yuklama")
    subjects = models.ManyToManyField(Subject, through='TeacherSubject', verbose_name="Fanlar")

    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}"

    def __str__(self):
        return self.full_name

    class Meta:
        verbose_name = "O'qituvchi"
        verbose_name_plural = "O'qituvchilar"


class Classroom(models.Model):
    TYPE_CHOICES = (
        ('lecture', 'Ma\'ruza'),
        ('practical', 'Amaliy'),
        ('lab', 'Laboratoriya'),
    )
    number = models.CharField(max_length=20, verbose_name="Xona raqami")
    type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='lecture', verbose_name="Turi")
    capacity = models.PositiveIntegerField(default=30, verbose_name="Sig'imi")

    def __str__(self):
        return f"{self.number} ({self.get_type_display()})"

    class Meta:
        verbose_name = "Auditoriya"
        verbose_name_plural = "Auditoriyalar"


class Group(models.Model):
    name = models.CharField(max_length=100, verbose_name="Guruh nomi")
    semester = models.ForeignKey(Semester, on_delete=models.CASCADE, related_name='groups', verbose_name="Semestr")
    shift = models.ForeignKey(Shift, on_delete=models.SET_NULL, null=True, blank=True, verbose_name="Smena")
    max_weekly_daily_lessons = models.IntegerField(
        choices=[(2, '2 dars'), (3, '3 dars'), (4, '4 dars')], 
        default=3, 
        verbose_name="Hafta ichi maksimal darslar (Dush-Juma)"
    )
    max_saturday_lessons = models.IntegerField(
        choices=[(0, '0 dars'), (1, '1 dars'), (2, '2 dars'), (3, '3 dars'), (4, '4 dars')], 
        default=2, 
        verbose_name="Shanba kuni maksimal darslar"
    )
    student_count = models.PositiveIntegerField(default=0, verbose_name="Talabalar soni")

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Guruh"
        verbose_name_plural = "Guruhlar"


class TeacherSubject(models.Model):
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)

    class Meta:
        unique_together = ('teacher', 'subject')
        verbose_name = "O'qituvchi-Fan bog'lanishi"
        verbose_name_plural = "O'qituvchi-Fan bog'lanishlari"

    def __str__(self):
        return f"{self.teacher.full_name} → {self.subject.name}"


class GroupSubject(models.Model):
    group = models.ForeignKey(Group, on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    lesson_type = models.CharField(
        max_length=20, 
        choices=[('lecture', 'Ma\'ruza'), ('practical', 'Amaliy'), ('lab', 'Laboratoriya')],
        default='practical',
        verbose_name="Dars turi"
    )

    class Meta:
        unique_together = ('group', 'subject', 'lesson_type')
        verbose_name = "Guruh-Fan bog'lanishi"
        verbose_name_plural = "Guruh-Fan bog'lanishlari"

    def __str__(self):
        return f"{self.group.name} → {self.subject.name} ({self.get_lesson_type_display()})"


class Schedule(models.Model):
    WEEK_DAYS = [
        (0, 'Dushanba'),
        (1, 'Seshanba'),
        (2, 'Chorshanba'),
        (3, 'Payshanba'),
        (4, 'Juma'),
        (5, 'Shanba'),
    ]
    
    PAR_TIMES = [
        (1, '1-par'),
        (2, '2-par'),
        (3, '3-par'),
        (4, '4-par'),
    ]
    
    group = models.ForeignKey(Group, on_delete=models.CASCADE, related_name='schedules')
    week_number = models.IntegerField(verbose_name="Hafta raqami (1-15)")
    day_of_week = models.IntegerField(choices=WEEK_DAYS, verbose_name="Hafta kuni")
    par_number = models.IntegerField(choices=PAR_TIMES, verbose_name="Juftlik raqami")
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE)
    classroom = models.ForeignKey(Classroom, on_delete=models.CASCADE)
    lesson_type = models.CharField(max_length=20, choices=[('lecture', 'Ma\'ruza'), ('practical', 'Amaliy'), ('lab', 'Laboratoriya')])

    class Meta:
        unique_together = ('group', 'week_number', 'day_of_week', 'par_number')
        verbose_name = "Dars jadvali"
        verbose_name_plural = "Dars jadvallari"

    def __str__(self):
        return f"{self.group.name} - {self.week_number}-hafta, {self.get_day_of_week_display()} {self.par_number}-par"