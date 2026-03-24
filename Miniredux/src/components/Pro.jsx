import React, { useContext } from 'react';
import UserContext from '../Contexts/UserContext';

const Profile = () => {
  const {user} = useContext(UserContext);

  return (
    <div>
      Welcome: {user?.name}
    </div>
  );
};

export default Profile;