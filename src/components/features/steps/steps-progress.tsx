'use client';

import { type RefObject, useRef } from 'react';

const StepsProgress = ({
  percentage = 0,
  size = 100,
  strokeWidth = 3,
  color = '#6C9EBF',
  backgroundColor = '#E9EFF5',
  textColor = '#6C9EBF',
  text = 0,
  showText = true,
  duration = 0.3,
  className = '',
  style = {},
  circleRef,
}: {
  percentage?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  backgroundColor?: string;
  textColor?: string;
  text?: number;
  showText?: boolean;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
  /** Progress circle. Uses pathLength=100, so set style.strokeDashoffset to `100 - percent` to drive it directly. */
  circleRef?: RefObject<SVGCircleElement | null>;
}) => {
  const textRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Calculate circle properties
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size, ...style }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform">
        {/* Background Circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          opacity={1}
        />

        {/* Progress Circle */}
        <circle
          ref={circleRef}
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 - percentage}
          transform={`rotate(-90 ${center} ${center})`}
        />

        <circle cx={center} cy={center} r={radius} fill="white" />
      </svg>

      {/* Progress Text */}
      {showText && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            ref={textRef}
            className="font-semibold"
            style={{
              color: textColor,
              fontSize: `${size * 0.2}px`,
            }}>
            {text !== 0 ? (text < 10 ? '0' + text : text) : `${percentage}%`}
          </span>
        </div>
      )}
    </div>
  );
};

export default StepsProgress;
