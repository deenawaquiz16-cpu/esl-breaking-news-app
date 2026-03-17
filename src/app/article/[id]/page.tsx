import { articles } from "@/data/articles";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/ArticleView";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return articles.map((article) => ({
    id: article.id,
  }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const article = articles.find((a) => a.id === resolvedParams.id);

  if (!article) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors bg-white px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Articles
        </Link>
      </div>
      
      <ArticleView article={article} />
    </div>
  );
}
