import Link from "next/link";
import { articles } from "@/data/articles";
import { BookOpen, Clock, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl mb-4">
          Breaking News Activities
        </h1>
        <p className="text-lg text-slate-600">
          Improve your English reading, vocabulary, and writing skills with real-world stories. 
          Choose an article below to begin your 30-minute practice session.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((article, index) => (
          <Link 
            key={article.id} 
            href={`/article/${article.id}`}
            className="group relative bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-300 transition-all duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-3 flex-1 pr-6">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                    Article {index + 1}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                    {article.level}
                  </span>
                </div>
                
                <h2 className="text-xl font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {article.title}
                </h2>
                
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>{article.text.split(' ').length} words</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>~30 mins</span>
                  </div>
                </div>
              </div>
              
              <div className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 text-slate-400 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
