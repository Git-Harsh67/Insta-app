import { createContext, useContext } from "react";
import { feedPosts } from "../../../api/post";
import { userProfile } from "../../../api/user";
import Cards from "./Cards";
import { useQuery } from "@tanstack/react-query";
 
export const userDataContext = createContext();

const Home = () => {

  const queryPost = useQuery({
    queryKey: ["posts"],
    queryFn() {
      return feedPosts();
    },
  });
  const userPro = useQuery({
    queryKey: ["user"],
    queryFn() {
      return userProfile();
    },
  });

  const personal = userPro.data?.user || [];
  const post = queryPost?.data || [];

  return (
    <>
      {queryPost.isLoading && (
        <div className="flex flex-col items-center ml-[25vw] h-screen">
          <div className="flex justify-center items-center h-screen font-bold text-white text-2xl text-center ml-[20vw]">
            <p>fetching the data ...</p>
          </div>
        </div>
      )}

      {queryPost.isSuccess && (
        <userDataContext.Provider value={personal}>
          <div
            className={`flex flex-col items-center ml-[25vw] ${post.length === 1 && "h-screen"}`}
          >
            {post?.length === 0 && (
              <div className="flex justify-center h-screen items-center font-bold text-white text-4xl text-center ml-[20vw]">
                <p>There are no posts yet</p>
                <p>There are no posts yet</p>
              </div>
            )}

            {post?.map((e) => (
              <Cards key={e._id} selectedPostData={e} />
            ))}
          </div>
        </userDataContext.Provider>
      )}
    </>
  );
};

export default Home;
