import { ArrowUpRight } from "lucide-react";

interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image: string;
  featured?: boolean;
}

const blogPosts: BlogPost[] = [
  {
    title: "How can I get started with Artificial Intelligence for my business?",
    excerpt: "Getting started with AI for your business requires strategic planning and understanding of your specific needs...",
    date: "24 AUG. 2024",
    author: "Ann Miller",
    category: "AI / Business",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/f9115018acde47dcd699df5941a00e208c3cffdd?width=1301",
    featured: true
  },
  {
    title: "AI and Robotics: Advancing Automation and Human-Robot Collaboration",
    excerpt: "Exploring the intersection of AI and robotics in modern automation systems and collaborative environments...",
    date: "24 AUG. 2024", 
    author: "Ann Miller",
    category: "AI / Neural Networks",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/d0db176ed60e0f99c42fc9b3f43a390a14297a7d?width=1150"
  },
  {
    title: "How Natural Language Processing is revolutionizing Text Analysis",
    excerpt: "Understanding how NLP technologies are transforming the way we process and analyze textual data...",
    date: "24 AUG. 2024",
    author: "Ann Miller", 
    category: "AI / Business",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/e496878ad11e4ecb7aa010068220afc4c658c352?width=1211"
  }
];

export default function BlogSection() {
  return (
    <section className="w-full py-20 mt-32">
      <div className="max-w-[1848px] mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-end mb-16">
          <div>
            <p className="text-[#333] font-manrope text-sm font-medium leading-[30px] mb-4">
              [ blog ]
            </p>
            <h2 className="text-[60px] font-sora font-normal leading-[70px] tracking-[-3px] text-[#111] max-w-[863px]">
              Exploring the world of artificial intelligence with Aiero blogging
            </h2>
          </div>
          
          <button className="w-[234px] h-[60px] border border-gradient-primary rounded-[15px] flex items-center justify-center gap-3 group hover:bg-gradient-primary transition-all">
            <span className="text-[#333] group-hover:text-white font-manrope text-sm font-medium tracking-[0.14px]">
              More articles
            </span>
            <ArrowUpRight className="w-3.5 h-3 text-[#333] group-hover:text-white" />
          </button>
        </div>

        {/* Blog Cards */}
        <div className="flex gap-8">
          {blogPosts.map((post, index) => (
            <div key={index} className="w-[575px] h-[612px] border border-[#E0E0E0] rounded-[25px] overflow-hidden bg-white group hover:shadow-lg transition-shadow">
              {/* Image */}
              <div className="w-full h-[342px] relative overflow-hidden">
                <div className="absolute inset-0 bg-[#A2BBE4]"></div>
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Date overlay */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                  <div className="bg-white rounded-b-[25px] px-8 py-3 relative">
                    <p className="text-[#9B9B9B] font-manrope text-sm font-medium text-center">
                      {post.date} / {post.author}
                    </p>
                    
                    {/* Corner decorations */}
                    <div className="absolute -left-6 top-0 w-6 h-6">
                      <svg viewBox="0 0 28 23" className="w-full h-full fill-white">
                        <path d="M27.7604 0.895513C23.5995 15.7156 17.7418 20.5445 0.369135 22.7011L27.7604 22.7011L27.7604 0.895513Z" />
                      </svg>
                    </div>
                    <div className="absolute -right-6 top-0 w-6 h-6">
                      <svg viewBox="0 0 29 23" className="w-full h-full fill-white">
                        <path d="M0.781635 0.895503C4.94244 15.7156 10.8002 20.5445 28.1728 22.7011L0.781629 22.7011L0.781635 0.895503Z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-12">
                <h3 className={`font-sora text-[25px] font-normal leading-[35px] tracking-[-0.75px] text-[#111] mb-6 ${
                  post.featured ? 'underline' : ''
                } group-hover:text-blue-600 transition-colors`}>
                  {post.title}
                </h3>
                
                {/* Featured cursor icon */}
                {post.featured && (
                  <div className="w-10 h-8 mb-4">
                    <img src="https://api.builder.io/api/v1/image/assets/TEMP/487500367a00497bd7ea830d9fc37e91354f4992?width=82" alt="cursor" className="w-full h-full" />
                  </div>
                )}
                
                <p className="text-[#9B9B9B] font-manrope text-sm font-medium leading-[30px]">
                  / {post.category} /
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
