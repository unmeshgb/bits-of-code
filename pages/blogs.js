import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import Image from "next/image";

const Blogs = ({ posts }) => {
  return (
    <div className="container px-4 py-8 mx-auto">
      <h1 className="text-3xl font-bold mb-8">All Blogs</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Link href={`/blogs/${post.slug}`} key={post.slug}>
            <a className="block">
              <div className="overflow-hidden rounded-lg shadow-lg">
                <Image
                  src={post.frontmatter.image}
                  alt={post.frontmatter.title}
                  width={600}
                  height={400}
                  className="object-cover"
                />
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-2">
                    {post.frontmatter.title}
                  </h2>
                  <p className="text-gray-700">{post.frontmatter.description}</p>
                </div>
              </div>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
};

export async function getStaticProps() {
  const files = fs.readdirSync(path.join("_content"));

  const posts = files.map((filename) => {
    const slug = filename.replace(".md", "");
    const markdownWithMeta = fs.readFileSync(
      path.join("_content", filename),
      "utf-8"
    );
    const { data: frontmatter } = matter(markdownWithMeta);

    return {
      slug,
      frontmatter,
    };
  });

  return {
    props: {
      posts: posts,
    },
  };
}

export default Blogs;
