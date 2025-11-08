
import React, { useState } from 'react';
import PageWrapper from '../components/PageWrapper';

interface Post {
  id: number;
  title: string;
  excerpt: string;
  imageUrl: string;
  author: string;
  date: string;
  category: string;
  content: string;
}

const blogPosts: Post[] = [
  {
    id: 1,
    title: '5 Morning Habits to Supercharge Your Productivity',
    excerpt: 'Discover the simple yet powerful morning routines that successful people use to win the day before it even starts.',
    imageUrl: 'https://picsum.photos/seed/blog1/600/400',
    author: 'Jane Doe',
    date: 'October 26, 2023',
    category: 'Productivity',
    content: 'The full content of the blog post goes here. It would be a longer version of the excerpt, detailing each of the 5 habits with actionable advice and examples. It could include sections on mindfulness, exercise, planning, and nutrition.'
  },
  {
    id: 2,
    title: 'The Art of Saying No: Reclaim Your Time and Energy',
    excerpt: 'Learning to decline requests gracefully is a superpower. Here’s how to set boundaries without feeling guilty.',
    imageUrl: 'https://picsum.photos/seed/blog2/600/400',
    author: 'Jane Doe',
    date: 'October 22, 2023',
    category: 'Mindset',
    content: 'This post would delve into the psychology of people-pleasing and provide practical scripts and strategies for saying no to colleagues, friends, and even family. It emphasizes that saying no to something is saying yes to something more important.'
  },
  {
    id: 3,
    title: 'Deep Work vs. Shallow Work: Are You Focusing on What Matters?',
    excerpt: 'Not all work is created equal. Understand the difference between deep and shallow tasks to maximize your impact.',
    imageUrl: 'https://picsum.photos/seed/blog3/600/400',
    author: 'Jane Doe',
    date: 'October 18, 2023',
    category: 'Techniques',
    content: 'An in-depth article inspired by Cal Newport\'s concept of "Deep Work." It would explain how to identify high-value tasks, schedule dedicated focus blocks, and minimize distractions from shallow work like emails and meetings.'
  },
];


const BlogPostCard: React.FC<{ post: Post; onReadMore: (post: Post) => void }> = ({ post, onReadMore }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden flex flex-col group">
        <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
        <div className="p-6 flex-grow flex flex-col">
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{post.category}</p>
            <h3 className="mt-2 text-xl font-bold text-gray-900 dark:text-white">{post.title}</h3>
            <p className="mt-3 text-gray-600 dark:text-gray-400 flex-grow">{post.excerpt}</p>
            <div className="mt-4">
                <button onClick={() => onReadMore(post)} className="font-semibold text-indigo-600 dark:text-indigo-400 group-hover:underline">
                    Read More &rarr;
                </button>
            </div>
        </div>
    </div>
);

const BlogPostDetail: React.FC<{ post: Post; onBack: () => void }> = ({ post, onBack }) => (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <button onClick={onBack} className="mb-8 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
            &larr; Back to Blog
        </button>
        <div className="max-w-3xl mx-auto">
            <p className="text-base font-semibold text-indigo-600 dark:text-indigo-400">{post.category}</p>
            <h1 className="mt-2 text-4xl font-extrabold text-gray-900 dark:text-white">{post.title}</h1>
            <div className="mt-6 flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                <span>By {post.author}</span>
                <span>&bull;</span>
                <span>{post.date}</span>
            </div>
            <img src={post.imageUrl} alt={post.title} className="mt-8 rounded-lg w-full object-cover" />
            <div className="mt-8 prose dark:prose-invert lg:prose-lg max-w-none text-gray-600 dark:text-gray-300">
                <p>{post.content}</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            </div>
        </div>
    </div>
);


const BlogPage: React.FC = () => {
    const [selectedPost, setSelectedPost] = useState<Post | null>(null);

    if (selectedPost) {
        return (
            <PageWrapper>
                <BlogPostDetail post={selectedPost} onBack={() => setSelectedPost(null)} />
            </PageWrapper>
        )
    }

  return (
    <PageWrapper>
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">From the Blog</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Insights, tips, and strategies to help you on your journey of growth and productivity.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogPostCard key={post.id} post={post} onReadMore={setSelectedPost} />
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default BlogPage;
