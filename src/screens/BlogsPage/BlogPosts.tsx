// src/pages/BlogPost.tsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    fetch(
      `https://olivedrab-sandpiper-825908.hostingersite.com/wp-json/wp/v2/posts?slug=${slug}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) setPost(data[0]);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (!post) return <p className="p-6">Post not found</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{post.title.rendered}</h1>
      <div
        className="prose prose-lg"
        dangerouslySetInnerHTML={{ __html: post.content.rendered }}
      />
    </div>
  );
}
