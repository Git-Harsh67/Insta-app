import { feedPosts } from "../../../api/post";
import { userProfile } from "../../../api/user";
import Cards from "./Cards";
import { useQuery } from "@tanstack/react-query";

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

  const user = userPro.data?.user || [];
  const posts = queryPost?.data || [];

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
        <div
          className={`flex flex-col items-center ml-[25vw] ${posts.length === 1 && "h-screen"}`}
        >
          {posts?.length === 0 && (
            <div className="flex justify-center h-screen items-center font-bold text-white text-4xl text-center ml-[20vw]">
              <p>There are no posts yet</p>
              <p>There are no posts yet</p>
            </div>
          )}

          {posts?.map(
            (e) => (
              <Cards key={e._id} selectedPostData={e} user={user} />
            )
          )}
        </div>
      )}
    </>
  );
};

export default Home;
