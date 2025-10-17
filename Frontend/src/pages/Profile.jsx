import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { MdOutlineAddCircleOutline } from "react-icons/md";
import { RxVideo } from "react-icons/rx";
import { CiCamera } from "react-icons/ci"
import { CiLogout } from "react-icons/ci";;
import { useNavigate } from 'react-router-dom'

const defaultImage = "https://as2.ftcdn.net/jpg/03/49/49/79/1000_F_349497933_Ly4im8BDmHLaLzgyKg2f2yZOvJjBtlw5.jpg";

const Profile = () => {
  const [username, setUsername] = useState("");
  const [imageUrl, setImageUrl] = useState(defaultImage);
  const [profile, setProfile] = useState({ username: '', profilename: '', bio: '' });
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

   const navigate = useNavigate()

  // Username fetch
  useEffect(() => {
    const checkAuthAndSetUsername = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await axios.get("http://localhost:8000/api/v1/UserRoute/Auth", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.status === 200) {
          const decoded = jwtDecode(token);
          setUsername(decoded.username);
        }
      } catch (err) {
        console.error("Auth check failed:", err);
      }
    };

    checkAuthAndSetUsername();
  }, []);

  // Fetch saved image on mount
  useEffect(() => {
    const fetchImage = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/v1/form/latest");
        if (res.data.imageUrl) {
          setImageUrl(res.data.imageUrl);
        }
      } catch (err) {
        toast.error("Image not loaded");
      }
    };
    fetchImage();
  }, []);

  //  Image upload handler
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post("http://localhost:8000/api/v1/form/upload", formData);
      if (res.data.imageUrl) {
        setImageUrl(res.data.imageUrl);
        toast.success("Image uploaded successfully");
      }
    } catch (err) { 
      toast.error("Image upload failed");
    }
  };

// edit profile
useEffect(() => {
  const storedAuth = JSON.parse(localStorage.getItem('UserAuth'));
  if (storedAuth) setAuthUser(storedAuth);

  const storedProfile = JSON.parse(sessionStorage.getItem('UserProfile'));
  if (storedProfile) setProfile(storedProfile);
}, []);
const displayedUsername = profile.username || username;
// display posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/v1/posts/display');
        const data = await res.json();
        setPosts(data.posts || []);
        console.log(posts._id)
      } catch (err) {
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);
  

  // Handle delete
  const handleDelete = (async(id)=>{
    try {
           const res = await axios.delete(`http://localhost:8000/api/v1/posts/delete/${id}`)
          toast.success("Post Deleted Successfully")
    } catch (error) {
      toast.error("Internal server error")
    }
  })

  //Log out
 const handleLogout = async () => {
  try {
    const res = await axios.get("http://localhost:8000/api/v1/UserRoute/LogOut", {
      withCredentials: true,
    });

    if (res.status === 200) {
      toast.success("Logout Successfully");
      navigate("/myspace");
    } else {
      toast.error("Failed to logout");
    }
  } catch (error) {
    console.error("Logout Error:", error);
    toast.error("Internal server error");
  }
};

  return (
   <>
    <div className=' ml-80 mr-50 pt-15 flex gap-40 bg-black'>
      <div className="w-40 h-40 rounded-full relative ">
        <img
          src={imageUrl}
          alt="profile"
          className="w-full h-full border border-gray-600 object-cover rounded-full"
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </div>
     <div>
         <div className="flex gap-30  justify-center">
             <h1 className="text-white text-xl font-bold">{displayedUsername}</h1>
             <a href="/myspace/profile/post"><MdOutlineAddCircleOutline className="w-8 h-8"/></a>
             <button onClick={handleLogout}><CiLogout className="w-8 h-8 cursor-pointer" /></button>
         </div>
         <div>
          <h1 className="mt-8 text-xl">@{profile.profilename || 'Profile name'}</h1>
          <p className="mt-4">{profile.bio || 'Add bio'}</p>
          <a href="/myspace/profile/edit"><h1 className="mt-10 border border-gray-800 flex justify-center p-2 rounded text-2xl">Edit Your Profile</h1></a>
         </div>
      </div>
      
   </div>
   <hr className="mt-10 ml-80 mr-100 text-gray-800" />
       <div className="flex justify-center ml-80 mr-100  pt-2 gap-25 bg-black text-white">
      <div>
        <h1 className="flex justify-center gap-1 items-center cursor-pointer text-sm font-bold">
          <RxVideo /> POSTS
        </h1>

        {loading ? (
          <p className="text-center mt-10">Loading...</p>
        ) : posts.length === 0 ? (
          
          <div className="m-25 text-center">
            <h1 className="border-2 rounded-full p-5 inline-block">
              <CiCamera className="h-25 w-25" />
            </h1>
            <h1 className="text-2xl font-bold mt-4">No posts yet</h1>
          </div>
        ) : (
          
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
  {posts.map((post) => (
    <div key={post._id} className="relative group shadow-md overflow-hidden  border border-gray-800">
      <img
        src={post.image?.url}
        alt={post.title}
        className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
      />
      
      
      <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white p-4 space-y-2">
         <img
        src={post.image?.url}
        alt={post.title}
        className="w-full h-50 object-cover transition-transform duration-300 group-hover:scale-105"
      />
        <h3 className="text-lg font-bold">{post.title}</h3>
        <p className="text-sm">{post.description}</p>
        <button
          onClick={() => handleDelete(post._id)}
          className="mt-2 px-4 py-1 bg-red-600 hover:bg-red-700 rounded text-sm"
         >
          Delete
         </button>
        </div>
        </div>
         ))}
     </div>

        )}
      </div>
    </div>

   
   </>
   
  );
};

export default Profile;
