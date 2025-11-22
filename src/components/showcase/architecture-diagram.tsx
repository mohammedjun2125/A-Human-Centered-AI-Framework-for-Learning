import type { SVGProps } from 'react';

export function ArchitectureDiagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 800 300"
      aria-labelledby="architecture-title architecture-desc"
      {...props}
    >
      <title id="architecture-title">Framework Architecture Diagram</title>
      <desc id="architecture-desc">
        A flow diagram showing the interaction between Teacher, AI, and Student. The teacher provides guidance. The student interacts with the AI for learning activities. The AI provides real-time feedback to the student and insights to the teacher.
      </desc>
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="0"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--foreground) / 0.7)" />
        </marker>
      </defs>

      {/* Nodes */}
      <g>
        <rect x="50" y="110" width="180" height="80" rx="10" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
        <text x="140" y="155" textAnchor="middle" fill="hsl(var(--foreground))" fontWeight="bold" fontSize="16">
          Teacher
        </text>
      </g>
      <g>
        <rect x="310" y="110" width="180" height="80" rx="10" fill="hsl(var(--accent))" stroke="hsl(var(--accent) / 0.5)" strokeWidth="2" />
        <text x="400" y="155" textAnchor="middle" fill="hsl(var(--accent-foreground))" fontWeight="bold" fontSize="16">
          Generative AI
        </text>
      </g>
      <g>
        <rect x="570" y="110" width="180" height="80" rx="10" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
        <text x="660" y="155" textAnchor="middle" fill="hsl(var(--foreground))" fontWeight="bold" fontSize="16">
          Student
        </text>
      </g>

      {/* Arrows */}
      {/* Student <-> AI */}
      <path d="M560 150 C 480 100, 480 100, 490 150" stroke="hsl(var(--foreground) / 0.7)" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
      <path d="M490 160 C 480 210, 480 210, 560 160" stroke="hsl(var(--foreground) / 0.7)" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
      <text x="525" y="120" textAnchor="middle" fill="hsl(var(--foreground) / 0.8)" fontSize="12">Interaction</text>
      <text x="525" y="200" textAnchor="middle" fill="hsl(var(--foreground) / 0.8)" fontSize="12">Feedback</text>

      {/* Teacher -> AI */}
      <path d="M240 130 C 270 100, 280 100, 310 130" stroke="hsl(var(--foreground) / 0.7)" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
      <text x="275" y="95" textAnchor="middle" fill="hsl(var(--foreground) / 0.8)" fontSize="12">Guidance</text>

      {/* AI -> Teacher */}
      <path d="M310 180 C 280 210, 270 210, 240 180" stroke="hsl(var(--foreground) / 0.7)" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
      <text x="275" y="225" textAnchor="middle" fill="hsl(var(--foreground) / 0.8)" fontSize="12">Insights</text>
    </svg>
  );
}
