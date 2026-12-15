from django.db import models
from django.contrib.auth.models import User
# Create your models here.
class Profile(models.Model):
    user=models.OneToOneField(User,on_delete=models.CASCADE)
    bio=models.TextField()
    profile_pic=models.ImageField(upload_to="profile_pic")
    followers=models.ManyToManyField(User,related_name="followers")

    def __str__(self):
        return self.user.username
    
    def followers_list(self):
        return self.followers.all()
    
    def followers_count(self):
        return self.followers.all().count()
    

class Post(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    title=models.CharField(max_length=100)
    description=models.TextField()
    image=models.ImageField(upload_to="post_images")
    created_date=models.DateField(auto_now_add=True)
    likes=models.ManyToManyField(User,related_name="likes")

    def __str__(self):
        return f"{self.user.username}-{self.title}"
    

    def likes_list(self):
        return self.likes.all()
    
    def likes_count(self):
        return self.likes.all().count()
    
    def comments_count(self):
        return Comment.objects.filter(post=self).count()
    

    
class Comment(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    post=models.ForeignKey(Post,on_delete=models.CASCADE)
    comment=models.TextField()
    added_date=models.DateField(auto_now_add=True)


