import Link from "next/link";


const BlogsPage = () => {

const blogs = [
  {
    id: 1,
    title: "Getting Started with React",
    author: "Suraya Afroze",
    date: "2026-04-01",
    category: "Web Development",
    image: "https://i.ibb.co.com/8gZ7d7R/react-blog.jpg",
    description:
      "Learn the basics of React including components, JSX, props, and state. This guide is perfect for beginners who want to start building modern web applications."
  },
  {
    id: 2,
    title: "Mastering Tailwind CSS",
    author: "Suraya Afroze",
    date: "2026-04-03",
    category: "CSS Framework",
    image: "https://i.ibb.co.com/2nL6wXK/tailwind-blog.jpg",
    description:
      "Discover how to build responsive and modern UI designs using Tailwind CSS. Learn utility classes, layouts, and customization techniques."
  },
  {
    id: 3,
    title: "JavaScript ES6 Features Explained",
    author: "Suraya Afroze",
    date: "2026-04-05",
    category: "JavaScript",
    image: "https://i.ibb.co.com/7yFZ8QX/js-blog.jpg",
    description:
      "Understand important ES6 features like arrow functions, destructuring, spread operator, and modules to write cleaner and more efficient JavaScript code."
  },
  {
    id: 4,
    title: "Building Projects with Next.js",
    author: "Suraya Afroze",
    date: "2026-04-07",
    category: "Framework",
    image: "https://i.ibb.co.com/Y7fLkqv/nextjs-blog.jpg",
    description:
      "Learn how to build fast and SEO-friendly web applications using Next.js. Covers routing, data fetching, and deployment strategies."
  }
];


  return (
    <div>
      <h2>Blogs</h2>

      <div>
        {blogs.map(blog=> <div key={blog.id}> 
            <h3 className="text-2xl font-bold">{blog.title}</h3>
            <Link href={`/blogs/${blog.id}`}>Show details</Link>
        </div>)}
      </div>
    </div>
  );
};

export default BlogsPage;