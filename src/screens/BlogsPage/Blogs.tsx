// src/pages/Blogs.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API =
  "https://olivedrab-sandpiper-825908.hostingersite.com/wp-json/wp/v2/posts";

export default function Blogs() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto md:w-full">
      <h1 className="text-3xl font-bold mb-4">Our Blog</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="mb-6">
            <Link to={`/blogs/${post.slug}`}>
              <h2 className="text-xl font-semibold text-blue-600 hover:underline">
                {post.title.rendered}
              </h2>
            </Link>
            <div
              className="text-gray-700"
              dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
            />
          </div>
        ))
      )}
    </div>
  );
}
