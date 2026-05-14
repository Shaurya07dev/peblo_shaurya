'use client';

import { useState, useEffect } from 'react';

export default function InsightsPage() {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInsights() {
      try {
        const res = await fetch('/api/insights');
        const data = await res.json();
        setInsights(data);
      } catch (error) {
        console.error('Failed to fetch insights:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchInsights();
  }, []);

  if (loading) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        minHeight: 400, color: 'var(--color-peblo-text-muted)',
      }}>
        <span className="animate-pulse-soft" style={{ fontSize: 18 }}>Loading insights...</span>
      </div>
    );
  }

  if (!insights) {
    return (
      <div style={{ textAlign: 'center', padding: 60, color: 'var(--color-peblo-text-muted)' }}>
        <p>Failed to load insights</p>
      </div>
    );
  }

  const statCards = [
    { icon: '📝', label: 'Total Notes', value: insights.totalNotes, color: 'var(--color-peblo-purple)' },
    { icon: '📖', label: 'Total Words', value: insights.totalWords.toLocaleString(), color: 'var(--color-peblo-sky)' },
    { icon: '📊', label: 'Avg Words/Note', value: insights.avgWords, color: 'var(--color-peblo-mint)' },
    { icon: '🔥', label: 'Writing Streak', value: `${insights.streak} day${insights.streak !== 1 ? 's' : ''}`, color: 'var(--color-peblo-peach)' },
  ];

  const maxDayCount = Math.max(...insights.activityByDay.map((d) => d.count), 1);
  const max7DayCount = Math.max(...insights.last7Days.map((d) => d.count), 1);

  return (
    <div className="animate-fade-in">
      <h1 style={{
        fontFamily: 'var(--font-heading)', fontSize: 28, fontWeight: 700,
        color: 'var(--color-peblo-text)', marginBottom: 8,
      }}>
        📊 Productivity Insights
      </h1>
      <p style={{
        fontSize: 15, color: 'var(--color-peblo-text-secondary)', marginBottom: 32,
      }}>
        Track your writing progress and habits
      </p>

      {/* Stat Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 16,
        marginBottom: 32,
      }}>
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="peblo-card"
            style={{ padding: '24px 20px', textAlign: 'center' }}
          >
            <div style={{ fontSize: 32, marginBottom: 8 }}>{stat.icon}</div>
            <div style={{
              fontFamily: 'var(--font-heading)', fontSize: 28, fontWeight: 700,
              color: stat.color,
            }}>
              {stat.value}
            </div>
            <div style={{
              fontSize: 13, color: 'var(--color-peblo-text-secondary)', marginTop: 4,
              fontWeight: 500,
            }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 20,
        marginBottom: 32,
      }}>
        {/* Last 7 Days */}
        <div className="peblo-card" style={{ padding: 24 }}>
          <h3 style={{
            fontFamily: 'var(--font-heading)', fontSize: 16, fontWeight: 700,
            color: 'var(--color-peblo-text)', marginBottom: 20,
          }}>
            📅 Last 7 Days
          </h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 120 }}>
            {insights.last7Days.map((day, idx) => (
              <div key={idx} style={{
                flex: 1, display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: 6,
              }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-peblo-purple)' }}>
                  {day.count}
                </span>
                <div style={{
                  width: '100%',
                  height: `${Math.max((day.count / max7DayCount) * 80, 4)}px`,
                  background: 'linear-gradient(180deg, var(--color-peblo-purple), var(--color-peblo-purple-light))',
                  borderRadius: 'var(--radius-peblo-sm) var(--radius-peblo-sm) 4px 4px',
                  transition: 'height 0.5s var(--ease-peblo)',
                }} />
                <span style={{
                  fontSize: 10, color: 'var(--color-peblo-text-muted)',
                  whiteSpace: 'nowrap',
                }}>
                  {day.date.split(',')[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity by Day */}
        <div className="peblo-card" style={{ padding: 24 }}>
          <h3 style={{
            fontFamily: 'var(--font-heading)', fontSize: 16, fontWeight: 700,
            color: 'var(--color-peblo-text)', marginBottom: 20,
          }}>
            📊 Activity by Day
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {insights.activityByDay.map((day) => (
              <div key={day.name} style={{
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <span style={{
                  width: 36, fontSize: 13, fontWeight: 500,
                  color: 'var(--color-peblo-text-secondary)',
                }}>
                  {day.name}
                </span>
                <div style={{
                  flex: 1, height: 8, background: 'var(--color-peblo-surface-alt)',
                  borderRadius: 'var(--radius-peblo-pill)', overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${(day.count / maxDayCount) * 100}%`,
                    height: '100%',
                    background: 'var(--color-peblo-mint)',
                    borderRadius: 'var(--radius-peblo-pill)',
                    transition: 'width 0.5s var(--ease-peblo)',
                  }} />
                </div>
                <span style={{
                  width: 24, fontSize: 12, fontWeight: 600,
                  color: 'var(--color-peblo-text)', textAlign: 'right',
                }}>
                  {day.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Tags */}
      <div className="peblo-card" style={{ padding: 24 }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)', fontSize: 16, fontWeight: 700,
          color: 'var(--color-peblo-text)', marginBottom: 16,
        }}>
          🏷️ Top Tags
        </h3>
        {insights.topTags.length === 0 ? (
          <p style={{ color: 'var(--color-peblo-text-muted)', fontSize: 14 }}>
            No tags used yet. Add tags to your notes to see them here.
          </p>
        ) : (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {insights.topTags.map((tag) => (
              <span key={tag.name} className="peblo-badge peblo-badge-purple" style={{
                padding: '8px 16px', fontSize: 13,
              }}>
                {tag.name} ({tag.count})
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
