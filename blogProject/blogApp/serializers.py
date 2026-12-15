from django.contrib.auth.models import User
from rest_framework import serializers
from blogApp.models import Profile,Post,Comment

class UserSerializer(serializers.ModelSerializer):
    id=serializers.IntegerField(read_only=True)
    class Meta:
        model=User
        fields=['id','username','email','password']

class ProfileSerializer(serializers.ModelSerializer):
    id=serializers.IntegerField(read_only=True)
    user=UserSerializer(read_only=True)
    followers=serializers.CharField(read_only=True)
    followers_list=UserSerializer(read_only=True,many=True)
    followers_count=serializers.IntegerField(read_only=True)
    class Meta:
        model=Profile
        fields="__all__"

class PostSerializer(serializers.ModelSerializer):
    id=serializers.IntegerField(read_only=True)
    user=UserSerializer(read_only=True)
    created_date=serializers.DateField(read_only=True)
    likes=serializers.CharField(read_only=True)
    likes_list=UserSerializer(read_only=True,many=True)
    likes_count=serializers.IntegerField(read_only=True)
    comments_count=serializers.IntegerField(read_only=True)
    
    class Meta:
        model=Post
        fields="__all__"


class CommentSerializer(serializers.ModelSerializer):
    id=serializers.IntegerField(read_only=True)
    user=UserSerializer(read_only=True)
    post=PostSerializer(read_only=True)
    added_date=serializers.DateField(read_only=True)
    class Meta:
        model=Comment
        fields="__all__"