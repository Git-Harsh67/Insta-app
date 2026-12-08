import Nav from "./Nav"
import Home from "./feedPage/Home";
import UserPage from "./userPage/UserPage";
import { useState } from "react";
import Post from "./AddPost";

const InstaPage = () => {
  const[toHome, setToHome]=useState(true)
  const[toUser, setToUser]=useState(false)
  const[toPost, setToPost]=useState(false)
  return (
    <main className="flex bg-gray-950 gap-x-12 ">
      <div className="bg-gray-950 h-dvh fixed">
        <Nav setToUser={setToUser} setToHome={setToHome} setToPost={setToPost}/>
      </div>
      <div>
        {toHome === true && <Home />}
        {toUser === true && <UserPage />} 
      </div>
        {toPost === true && <Post setToPost={setToPost}/>} 
    </main>
  );
};

export default InstaPage;
