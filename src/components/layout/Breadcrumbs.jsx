import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { renderWithBrandWordmark } from '../common/BrandWordmark';

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="pt-3 pb-2.5 sm:pt-4 sm:pb-3">
      <div className="container-custom">
        <ol className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[#E9DDF3] bg-white/90 py-1.5 pl-1.5 pr-4 text-[12.5px] sm:text-[13px] text-slate-500 shadow-[0_2px_10px_rgba(59,7,100,0.06)] backdrop-blur-sm">
          <li className="flex items-center">
            <Link
              to="/"
              title="Home"
              className="group flex items-center gap-1.5 rounded-full py-0.5 pl-0.5 pr-1.5 font-medium transition-colors hover:text-[#3B0764]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#FBF3DC] to-[#F3E2B8] text-[#A8771F] ring-1 ring-[#E5C158]/40 transition-colors group-hover:from-[#F3E2B8] group-hover:to-[#E5C158] group-hover:text-[#3B0764]">
                <Home className="h-3.5 w-3.5" />
              </span>
              <span>Home</span>
            </Link>
          </li>

          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="flex min-w-0 items-center gap-2">
                <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 flex-shrink-0 text-[#C59B27]" />
                {isLast || !item.link ? (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className="truncate max-w-[14rem] sm:max-w-md font-semibold text-[#3B0764]"
                  >
                    {renderWithBrandWordmark(item.label)}
                  </span>
                ) : (
                  <Link
                    to={item.link}
                    className="truncate font-medium transition-colors hover:text-[#3B0764]"
                  >
                    {renderWithBrandWordmark(item.label)}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
