from django.db import models

class Comment(models.Model):
    comment_text = models.CharField(max_length=600)
    author = models.CharField(max_length=100)
    likes = models.IntegerField(default=0)
    pub_date = models.DateTimeField(auto_now_add=True, blank=True)
    def __str__(self):
        return self.comment_text
