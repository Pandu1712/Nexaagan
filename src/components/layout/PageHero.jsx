import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { renderWithBrandWordmark } from '../common/BrandWordmark';

export default function PageHero({
  badge,
  onBadgeClick,
  badgeLinkText,
  badgeLinkUrl,
  title,
  description,
  primaryCta,
  secondaryCta,
  image,
  imageAlt,
  imagePosition = 'center 25%',
  stats,
  breadcrumbs,
}) {
  return (
    <section className="w-full bg-white pb-4 sm:pb-6 overflow-hidden">
      <div className="relative w-full bg-[#3B0764] overflow-hidden min-h-0 lg:min-h-[340px] flex flex-col lg:flex-row lg:items-center">
        {/* Right-Side Photo with Curved Gold Edge (Desktop) */}
        {image && (
          <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[56%] z-0">
            <img
              src={image}
              alt={imageAlt || (typeof title === 'string' ? title : 'NEXAAGEN')}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover"
              style={{ objectPosition: imagePosition }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#3B0764]/45 via-transparent to-transparent" />
            <svg
              viewBox="0 0 180 500"
              preserveAspectRatio="none"
              className="absolute inset-y-0 -left-1 h-full w-32 xl:w-44 z-10 pointer-events-none"
            >
              <path
                d="M0,0 L110,0 C35,165 35,335 160,500 L0,500 Z"
                fill="#3B0764"
              />
              <path
                d="M110,0 C35,165 35,335 160,500"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="6"
              />
            </svg>
          </div>
        )}

        {/* Mobile/Tablet Clear Photo + Curved Gold Edge */}
        {image && (
          <div className="lg:hidden relative w-full h-48 sm:h-60 overflow-hidden">
            <img
              loading="eager"
              decoding="async"
              src={image}
              alt={imageAlt || (typeof title === 'string' ? title : 'NEXAAGEN')}
              className="w-full h-full object-cover"
              style={{ objectPosition: imagePosition }}
            />
            <svg
              viewBox="0 0 500 60"
              preserveAspectRatio="none"
              className="absolute -bottom-0.5 inset-x-0 w-full h-8 sm:h-10 z-10 pointer-events-none"
            >
              <path
                d="M0,25 C160,65 340,-5 500,35 L500,60 L0,60 Z"
                fill="#3B0764"
              />
              <path
                d="M0,25 C160,65 340,-5 500,35"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="4"
              />
            </svg>
          </div>
        )}

        {/* Foreground Content */}
        <div className="container-custom relative z-20 py-7 sm:py-9">
          <div className="max-w-[580px] space-y-3 sm:space-y-3.5">
            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="text-xs text-slate-300 font-medium flex flex-wrap items-center gap-1.5">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                {breadcrumbs.map((item, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  return (
                    <React.Fragment key={idx}>
                      <span>&gt;</span>
                      {isLast || !item.link ? (
                        <span className="text-[#E5C158] font-semibold">
                          {renderWithBrandWordmark(item.label)}
                        </span>
                      ) : (
                        <Link to={item.link} className="hover:text-white transition-colors">
                          {renderWithBrandWordmark(item.label)}
                        </Link>
                      )}
                    </React.Fragment>
                  );
                })}
              </nav>
            )}

            {/* Badge + Optional Link Row */}
            {(badge || (badgeLinkText && badgeLinkUrl)) && (
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs sm:text-sm">
                {badge && (
                  onBadgeClick ? (
                    <button
                      type="button"
                      onClick={onBadgeClick}
                      className="inline-flex items-center px-3.5 sm:px-4 py-1 rounded-full text-[#240046] font-bold text-[11px] sm:text-xs bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:shadow-md transition-all cursor-pointer tracking-wide"
                    >
                      {badge}
                    </button>
                  ) : (
                    <span className="inline-flex items-center px-3.5 sm:px-4 py-1 rounded-full text-[#240046] font-bold text-[11px] sm:text-xs bg-gradient-to-r from-[#E5C158] to-[#C59B27] shadow-sm tracking-wide">
                      {badge}
                    </span>
                  )
                )}
                {badgeLinkText && badgeLinkUrl && (
                  <Link
                    to={badgeLinkUrl}
                    className="inline-flex items-center font-semibold text-white/90 hover:text-[#F5D061] transition-colors group text-xs sm:text-sm"
                  >
                    <span>{renderWithBrandWordmark(badgeLinkText)}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 text-[#E5C158] group-hover:translate-x-1 transition-all" />
                  </Link>
                )}
              </div>
            )}

            {/* Main Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-[42px] font-heading font-extrabold text-white tracking-tight leading-[1.15]">
              {title}
            </h1>

            {/* Description */}
            {description && (
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg font-normal">
                {description}
              </p>
            )}

            {/* Optional Stats Highlights */}
            {stats && stats.length > 0 && (
              <div className="pt-2 grid grid-cols-3 gap-3 sm:gap-5 border-t border-white/15">
                {stats.map((s, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div className="text-base sm:text-xl font-heading font-extrabold text-[#F5D061]">
                      {s.value}
                    </div>
                    <div className="text-[10px] sm:text-xs text-slate-200 font-medium leading-tight">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* CTA Action Row */}
            {(primaryCta || secondaryCta) && (
              <div className="pt-1 flex flex-wrap items-center gap-3">
                {primaryCta && (
                  primaryCta.isAnchor ? (
                    <a
                      href={primaryCta.url}
                      className="inline-flex items-center justify-center gap-2 font-bold text-[#240046] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:from-[#D9B24A] hover:to-[#A8771F] shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
                    >
                      <span>{primaryCta.text}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      to={primaryCta.url}
                      className="inline-flex items-center justify-center gap-2 font-bold text-[#240046] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:from-[#D9B24A] hover:to-[#A8771F] shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
                    >
                      <span>{primaryCta.text}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )
                )}

                {secondaryCta && (
                  secondaryCta.isAnchor ? (
                    <a
                      href={secondaryCta.url}
                      className="inline-flex items-center justify-center gap-2 font-semibold text-white bg-white/10 hover:bg-white/20 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm border border-white/25 transition-colors"
                    >
                      <span>{secondaryCta.text}</span>
                    </a>
                  ) : (
                    <Link
                      to={secondaryCta.url}
                      className="inline-flex items-center justify-center gap-2 font-semibold text-white bg-white/10 hover:bg-white/20 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm border border-white/25 transition-colors"
                    >
                      <span>{secondaryCta.text}</span>
                    </Link>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
