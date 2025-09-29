from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets, status
from rest_framework.serializers import ValidationError
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Student, Book, BorrowRecord
from .serializers import *

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer

class BorrowRecordViewSet(viewsets.ModelViewSet):
    queryset = BorrowRecord.objects.all()
    serializer_class = BorrowRecordSerializer

    def perform_create(self, serializer):
        book = serializer.validated_data["book"]

        # check if available copies exist
        if book.available_copies <= 0:
            raise ValidationError({"message": "No copies available for this book"})

        # reduce available copies
        book.available_copies -= 1
        book.save()

        # save the borrow record
        serializer.save()

    @action(detail=True, methods=["post"])
    def return_book(self, request, pk=None):
        borrow = self.get_object()
        if borrow.return_date:
            return Response({"message": "Book already returned"}, status=400)
        borrow.return_date = request.data.get("return_date")
        borrow.book.available_copies += 1
        borrow.book.save()
        borrow.save()
        return Response(BorrowRecordSerializer(borrow).data)




class BorrowRequestViewSet(viewsets.ModelViewSet):
    queryset = BorrowRequest.objects.all()
    serializer_class = BorrowRequestSerializer

    def perform_create(self, serializer):
        # Normal users just create a request
        serializer.save()

    @action(detail=True, methods=["post"])
    def approve(self, request, pk=None):
        borrow_req = self.get_object()

        if not request.user.is_staff:
            raise PermissionDenied("Only admin can approve")

        if borrow_req.approved:
            return Response({"message": "Already approved"}, status=400)

        book = borrow_req.book
        if book.available_copies <= 0:
            raise ValidationError({"message": "No copies available"})

        book.available_copies -= 1
        book.save()

        # Create actual BorrowRecord
        BorrowRecord.objects.create(student=borrow_req.student, book=book)
        borrow_req.approved = True
        borrow_req.save()
        return Response({"message": "Approved and borrowed successfully"})