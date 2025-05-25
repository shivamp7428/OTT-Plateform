import axios from 'axios';
import React, { useState , useEffect} from 'react';
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
const EditProfile = () => {
 const [userPro , setUserPro ] = useState({
  username:'',
  profilename:'',
  bio:''
 });

 const navigate = useNavigate();
 
useEffect(() => {
  const storedProfile = JSON.parse(sessionStorage.getItem('UserProfile'));
  if (storedProfile) {
    setUserPro(storedProfile);
  }
}, []);

const handleChange = (e) => {
  setUserPro({ ...userPro, [e.target.name]: e.target.value });
};
const handleSubmit = async (e) => {
  e.preventDefault();

  const oldProfile = JSON.parse(sessionStorage.getItem('UserProfile')) || {};

  const finalProfile = {
    username: userPro.username.trim() || oldProfile.username || '',
    profilename: userPro.profilename.trim() || oldProfile.profilename || '',
    bio: userPro.bio.trim() || oldProfile.bio || '',
  };

  try {
    const response = await axios.post('http://localhost:8000/api/v1/UserRoute/EditProfile', finalProfile);
    sessionStorage.setItem('UserProfile', JSON.stringify(response.data.profile));
    toast.success(response.data.message || 'Profile updated!');
    navigate('/myspace/profile');
  } catch (error) {
    toast.error(error.response?.data?.message || 'Failed to update profile.');
    console.error(error);
  }
};

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-gray-900 p-8 rounded-2xl shadow-lg">
        <h1 className=" font-bold flex gap-15 items-center text-center mb-8">
            <a href="/myspace/profile"><p className='flex items-center gap-2'><FaArrowLeftLong />Back</p></a>
            <h1 className='md:text-3xl text-xl lg:text-2xl'>Edit Your Profile</h1>
        </h1>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username" className="block text-sm font-semibold mb-2">
              Username
            </label>
            <input
              type="text"
              id="username"
              placeholder="Enter username"
              name='username'
              value={userPro.username}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="profileName" className="block text-sm font-semibold mb-2">
              Profile Name
            </label>
            <input
              type="text"
              id="profileName"
              name='profilename'
              value={userPro.profilename}
               onChange={handleChange}
              placeholder="Enter profile name"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

         <div>
        <label htmlFor="bio" className="block text-sm font-semibold mb-2">Bio</label>
         <textarea
           name="bio"
           id="bio"
           maxLength={150}
           value={userPro.bio}
           onChange={handleChange}
           placeholder="Add bio"
           className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
         ></textarea>
        <p className="text-sm text-gray-400 text-right mt-1">{userPro.bio.length}/150 characters</p>
       </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-gray-500 text-white font-bold py-3 rounded-lg transition duration-300 hover:opacity-90"
          >
            Edit Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
