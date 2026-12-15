from django.shortcuts import render
from django.contrib.auth.models import User
from blogApp.serializers import UserSerializer,ProfileSerializer,PostSerializer,CommentSerializer
from rest_framework.viewsets import ModelViewSet
from rest_framework.response import Response
from blogApp.models import Profile,Post,Comment
from rest_framework import authentication,permissions
from rest_framework.decorators import action,api_view,authentication_classes,permission_classes
from rest_framework_simplejwt import authentication as jwtauthentication
# Create your views here.

@api_view(['GET'])
@authentication_classes([authentication.TokenAuthentication])
@permission_classes([permissions.IsAuthenticated])
def get_user(request,*args,**kwargs):
    user=request.user
    return Response({'id':user.id,'username':user.username})

class UserView(ModelViewSet):
    serializer_class=UserSerializer
    queryset=User.objects.all()

    def create(self, request, *args, **kwargs):
        serializer=UserSerializer(data=request.data)
        if serializer.is_valid():
            User.objects.create_user(**serializer.validated_data)
            return Response(data=serializer.data)
        
    @action(methods=['GET'],detail=False,authentication_classes=[authentication.TokenAuthentication],permission_classes=[permissions.IsAuthenticated])
    def my_post(self,request,*args,**kwargs):
        user=request.user
        posts=Post.objects.filter(user=user)
        serializer=PostSerializer(posts,many=True)
        return Response(data=serializer.data)
    
    # localhost/8000/user/get_profile/  -GET
    @action(methods=['GET'],detail=False,authentication_classes=[authentication.TokenAuthentication],permission_classes=[permissions.IsAuthenticated])
    def get_profile(self,request,*args,**kwargs):
        user=request.user
        profile=Profile.objects.get(user=user)
        serializer=ProfileSerializer(profile)
        return Response(data=serializer.data)

        
class ProfileView(ModelViewSet):
    serializer_class=ProfileSerializer
    queryset=Profile.objects.all()
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def create(self, request, *args, **kwargs):
        serializer=ProfileSerializer(data=request.data)
        user=request.user
        if serializer.is_valid():
            Profile.objects.create(**serializer.validated_data,user=user)
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)
        
    # @action(methods=['POST'],detail=True)
    def add_follower(self,request,*args,**kwargs):
        profile_to_follow=Profile.objects.get(id=kwargs.get("pk"))
        user_following=request.user
        profile_to_follow.followers.add(user_following)
        return Response({'msg':'followed'})
    
    @action(methods=['DELETE'],detail=True)
    def unfollow(self,request,*args,**kwargs):
        profile_to_unfollow=Profile.objects.get(id=kwargs.get("pk"))
        user=request.user
        profile_to_unfollow.followers.remove(user)
        return Response({'msg':'unfollowed'})
    



class PostView(ModelViewSet):
    serializer_class=PostSerializer
    queryset=Post.objects.all()
    authentication_classes=[authentication.TokenAuthentication]
    # authentication_classes=[jwtauthentication.JWTAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def create(self, request, *args, **kwargs):
        serializer=PostSerializer(data=request.data)
        if serializer.is_valid():
            Post.objects.create(**serializer.validated_data,user=request.user)
            return Response(data=serializer.data)

    @action(methods=['POST'],detail=True)
    def add_likes(self,request,*args,**kwargs):
        post_to_like=Post.objects.get(id=kwargs.get("pk"))
        user=request.user
        post_to_like.likes.add(user)
        return Response({'msg':'liked'})
    
    @action(methods=['DELETE'],detail=True)
    def remove_like(self,request,*args,**kwargs):
        post_to_dislike=Post.objects.get(id=kwargs.get("pk"))
        user=request.user
        post_to_dislike.likes.remove(user)
        return Response({'msg':'removed'})

    @action(methods=['POST'],detail=True)
    def add_comment(self,request,*args,**kwargs):
        post_to_comment=Post.objects.get(id=kwargs.get("pk"))
        user=request.user
        serializer=CommentSerializer(data=request.data)
        if serializer.is_valid():
            Comment.objects.create(**serializer.validated_data,user=user,post=post_to_comment)
            return Response(data=serializer.data)
        
    @action(methods=['GET'],detail=True)
    def comments_list(self,request,*args,**kwargs):
        post=Post.objects.get(id=kwargs.get("pk"))
        comments=Comment.objects.filter(post=post)
        serializer=CommentSerializer(comments,many=True)
        return Response(data=serializer.data)
    
    @action(methods=['GET'],detail=True)
    def likes_list(self,request,*args,**kwargs):
        post=Post.objects.get(id=kwargs.get("pk"))
        likes=post.likes.all()  # [user1,user2]
        serailizer=UserSerializer(likes,many=True)
        return Response(data=serailizer.data)
    
    