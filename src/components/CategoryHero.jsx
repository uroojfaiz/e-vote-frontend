import { useState } from "react";

export default function CategoryHero({ category }) {
  const Icon = category.icon;
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-3xl mb-8 h-56 sm:h-64">
      {category.image && !imgFailed ? (
        <img
          src={category.image}
          alt={category.label}
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${category.bg}, #ffffff)` }} />
      )}
      {/* readability overlay */}
      <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${category.color}E6 0%, ${category.color}99 40%, transparent 80%)` }} />

      <div className="relative z-10 h-full flex items-end p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 bg-white/20 backdrop-blur-sm border border-white/30">
            <Icon size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-sm">{category.label}</h1>
            <p className="text-sm sm:text-base mt-1 text-white/90 font-medium">{category.tagline}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
