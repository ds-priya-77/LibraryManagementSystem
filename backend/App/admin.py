from django.contrib import admin
from .models import Student, Book, BorrowRecord, BorrowRequest

# Register your models here.
admin.site.register(Student)
admin.site.register(Book)
admin.site.register(BorrowRecord)
admin.site.register(BorrowRequest)

