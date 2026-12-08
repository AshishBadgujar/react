const useCurrentUser = () => {

  let currentUser = {
    "id": 'ySRRHpolpG1IRI2exx1N',
    "name": "Ashish Badgujar",
    "email": "ashish@gmail.com",
    "avatarUrl": "https://i.ibb.co/6RJ5hq6/gaben.jpg",
    "createdAt": "2023-04-12T04:20:10.614Z",
    "updatedAt": "2023-04-12T04:20:10.621Z",
  }
  return {
    currentUser: currentUser,
    currentUserId: currentUser.id,
  };
};

export default useCurrentUser;
