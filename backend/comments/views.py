from django.shortcuts import render
from django.http import HttpResponse, JsonResponse
from .models import Comment
import json

def comment_api(request):
    if request.method == 'GET':
        comments_queryset = Comment.objects.order_by('-pub_date')
        comments_list = list(comments_queryset.values())
        return JsonResponse(comments_list, safe=False)
    elif request.method == 'POST':
        data = json.loads(request.body)
        Comment.objects.create(
            comment_text=data.get('comment_text'), 
            author=data.get('author')
        )
        return HttpResponse(status=201)
    elif request.method == 'PUT':
        data = json.loads(request.body)
        Comment.objects.filter(id=data.get('id')).update(comment_text=data.get('comment_text'))
        return HttpResponse(status=201)
    elif request.method == 'DELETE':
        data = json.loads(request.body)
        Comment.objects.get(id=data.get('id')).delete()
        return HttpResponse(status=200)
    return HttpResponse(status=405)

