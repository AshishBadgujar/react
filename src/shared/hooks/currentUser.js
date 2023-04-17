const useCurrentUser = () => {

  let currentUser = {
    "id": 0,
    "name": "Ashish Badgujar",
    "email": "ashish@gmail.com",
    "avatarUrl": "https://i.ibb.co/6RJ5hq6/gaben.jpg",
    "createdAt": "2023-04-12T04:20:10.614Z",
    "updatedAt": "2023-04-12T04:20:10.621Z",
    "projectId": 122605
  }
  return {
    currentUser: currentUser,
    currentUserId: currentUser.id,
  };
};

export default useCurrentUser;
