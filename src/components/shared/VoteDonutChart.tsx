'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface Props {
  forPct: number;
  againstPct: number;
  abstainPct: number;
}

export default function VoteDonutChart({ forPct, againstPct, abstainPct }: Props) {
  const data = [
    { name: 'For', value: forPct, color: '#10B981' },
    { name: 'Against', value: againstPct, color: '#DC4D64' },
    { name: 'Abstain', value: abstainPct, color: '#D1D5DB' },
  ].filter((d) => d.value > 0);

  return (
    <ResponsiveContainer width="100%" height={150}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={48}
          outerRadius={68}
          dataKey="value"
          strokeWidth={2}
          stroke="#FFFFFF"
          startAngle={90}
          endAngle={-270}
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}
