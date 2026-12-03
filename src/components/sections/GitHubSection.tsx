import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, GitBranch, Users, Flame } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubProfile {
  login: string;
  name: string;
  bio: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

const FALLBACK_PROFILE: GitHubProfile = {
  login: 'Pshravan04',
  name: 'Shravan Phutane',
  bio: "I'm a frontend web developer , UI/UX designer , SEO",
  avatar_url: 'https://avatars.githubusercontent.com/u/151425983?v=4',
  html_url: 'https://github.com/Pshravan04',
  public_repos: 112,
  followers: 4,
  following: 2,
};

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-white/[0.06]',
  1: 'bg-[#FDF9CF]/25',
  2: 'bg-[#FDF9CF]/50',
  3: 'bg-[#FDF9CF]/75',
  4: 'bg-[#FDF9CF]',
};

export const GitHubSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [profile, setProfile] = useState<GitHubProfile>(FALLBACK_PROFILE);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalLastYear, setTotalLastYear] = useState<number>(1354);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch('https://api.github.com/users/Pshravan04', { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && data.login) {
          setProfile({
            login: data.login,
            name: data.name || FALLBACK_PROFILE.name,
            bio: data.bio || FALLBACK_PROFILE.bio,
            avatar_url: data.avatar_url || FALLBACK_PROFILE.avatar_url,
            html_url: data.html_url || FALLBACK_PROFILE.html_url,
            public_repos: typeof data.public_repos === 'number' ? data.public_repos : 112,
            followers: typeof data.followers === 'number' ? data.followers : 4,
            following: typeof data.following === 'number' ? data.following : 2,
          });
        }
      })
      .catch(() => {});

    fetch('https://github-contributions-api.jogruber.de/v4/Pshravan04?y=last', {
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.contributions)) {
          setContributions(data.contributions);
          if (data.total && typeof data.total.lastYear === 'number') {
            setTotalLastYear(data.total.lastYear);
          }
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  // Group into 53 week columns of 7 days each
  const weeks = useMemo(() => {
    const list =
      contributions.length > 0
        ? contributions
        : Array.from({ length: 364 }, (_, i) => ({
            date: `Day ${i + 1}`,
            count: 0,
            level: 0 as const,
          }));
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < list.length; i += 7) {
      cols.push(list.slice(i, i + 7));
    }
    return cols;
  }, [contributions]);

  return (
    <section
      id="github"
      className="relative border-t border-white/15 bg-[#121212] px-[var(--gutter)] py-20 text-[#f3f0e7] sm:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#FDF9CF]/80 uppercase">
              <span className="mr-2">//</span>Open Source &amp; Activity
            </p>
            <h3 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.04em] text-[#FDF9CF] sm:text-5xl">
              GitHub Contributions.
            </h3>
          </div>

          <a
            href={PORTFOLIO_DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FDF9CF] px-5 py-2.5 font-mono text-xs font-semibold text-[#121212] transition-transform hover:scale-105"
          >
            <span>@{profile.login}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Profile + Stats Row */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Account Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 rounded-sm border border-white/15 bg-white/[0.04] p-5 lg:col-span-5"
          >
            <img
              src={profile.avatar_url}
              alt={profile.name}
              loading="lazy"
              className="h-16 w-16 shrink-0 rounded-full border-2 border-[#FDF9CF]/60 object-cover"
            />
            <div className="min-w-0">
              <div className="font-display text-xl font-bold text-[#FDF9CF]">{profile.name}</div>
              <div className="font-mono text-xs text-white/60">@{profile.login}</div>
              <p className="mt-1.5 truncate text-xs text-[#d6d3cd]/85">{profile.bio}</p>
            </div>
          </motion.div>

          {/* 3 Stats Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            <motion.div
              whileHover={{ y: -3 }}
              className="rounded-sm border border-white/15 bg-white/[0.04] p-5 transition-colors hover:border-[#FDF9CF]/40"
            >
              <GitBranch className="h-4 w-4 text-[#FDF9CF]/75" />
              <div className="mt-3 font-display text-2xl font-extrabold text-[#FDF9CF] sm:text-3xl">
                {profile.public_repos}
              </div>
              <div className="mt-1 font-mono text-[10px] tracking-wider text-white/60 uppercase">
                Repositories
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="rounded-sm border border-white/15 bg-white/[0.04] p-5 transition-colors hover:border-[#FDF9CF]/40"
            >
              <Flame className="h-4 w-4 text-[#FDF9CF]/75" />
              <div className="mt-3 font-display text-2xl font-extrabold text-[#FDF9CF] sm:text-3xl">
                {totalLastYear.toLocaleString()}
              </div>
              <div className="mt-1 font-mono text-[10px] tracking-wider text-white/60 uppercase">
                Contributions (1Y)
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="rounded-sm border border-white/15 bg-white/[0.04] p-5 transition-colors hover:border-[#FDF9CF]/40"
            >
              <Users className="h-4 w-4 text-[#FDF9CF]/75" />
              <div className="mt-3 font-display text-2xl font-extrabold text-[#FDF9CF] sm:text-3xl">
                {profile.followers} / {profile.following}
              </div>
              <div className="mt-1 font-mono text-[10px] tracking-wider text-white/60 uppercase">
                Followers / Following
              </div>
            </motion.div>
          </div>
        </div>

        {/* Animated Contributions Grid Box */}
        <div className="mt-6 rounded-sm border border-white/15 bg-white/[0.03] p-5 sm:p-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#d6d3cd]">
              {hoveredDay
                ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? '' : 's'} on ${hoveredDay.date}`
                : `${totalLastYear.toLocaleString()} contributions in the last year`}
            </span>

            <div className="flex items-center gap-1.5 font-mono text-[10px] text-white/60">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span key={lvl} className={`h-3 w-3 rounded-[2px] ${LEVEL_COLORS[lvl]}`} />
              ))}
              <span>More</span>
            </div>
          </div>

          {/* 53-Column Animated Heatmap — fits 100% width with zero scrollbar */}
          <div className="overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="grid min-w-[640px] grid-flow-col auto-cols-fr gap-[3px]">
              {weeks.map((week, wIdx) => (
                <motion.div
                  key={wIdx}
                  initial={prefersReduced ? false : { opacity: 0, scaleY: 0.4 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: Math.min(wIdx * 0.008, 0.45) }}
                  className="flex flex-col gap-[3px]"
                >
                  {week.map((day, dIdx) => (
                    <span
                      key={`${day.date}-${dIdx}`}
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      title={`${day.count} contributions on ${day.date}`}
                      className={`aspect-square w-full rounded-[2px] transition-transform duration-150 hover:z-10 hover:scale-125 hover:ring-1 hover:ring-[#FDF9CF] ${
                        LEVEL_COLORS[day.level]
                      }`}
                    />
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
