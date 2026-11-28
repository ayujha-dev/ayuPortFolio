'use client';

import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import { useCircadian } from '@/context/CircadianContext';

export interface StadiumBallProps {
  onGoalLeft: () => void;
  onGoalRight: () => void;
}

export const StadiumBall: React.FC<StadiumBallProps> = ({ onGoalLeft, onGoalRight }) => {
  const { isDark: isGold } = useCircadian();
  const hitAreaRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ballBodyRef = useRef<Matter.Body | null>(null);
  const onLeftRef = useRef(onGoalLeft);
  const onRightRef = useRef(onGoalRight);
  const isGoldRef = useRef(isGold);

  useEffect(() => {
    onLeftRef.current = onGoalLeft;
    onRightRef.current = onGoalRight;
  }, [onGoalLeft, onGoalRight]);

  useEffect(() => {
    isGoldRef.current = isGold;
  }, [isGold]);

  useEffect(() => {
    const container = hitAreaRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const width = Math.max(container.clientWidth, 260);
    const height = Math.max(container.clientHeight, 220);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.85, scale: 0.001 },
    });

    const render = Matter.Render.create({
      canvas,
      engine,
      options: {
        width,
        height,
        background: 'transparent',
        wireframes: false,
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      },
    });

    const wallThick = 60;
    const floor = Matter.Bodies.rectangle(width / 2, height + wallThick / 2 - 4, width + 100, wallThick, {
      isStatic: true,
      restitution: 0.72,
      render: { visible: false },
    });
    const ceiling = Matter.Bodies.rectangle(width / 2, -wallThick / 2, width + 100, wallThick, {
      isStatic: true,
      render: { visible: false },
    });
    const leftWall = Matter.Bodies.rectangle(-wallThick / 2, height / 2, wallThick, height + 100, {
      isStatic: true,
      restitution: 0.75,
      render: { visible: false },
    });
    const rightWall = Matter.Bodies.rectangle(width + wallThick / 2, height / 2, wallThick, height + 100, {
      isStatic: true,
      restitution: 0.75,
      render: { visible: false },
    });

    const leftGoal = Matter.Bodies.rectangle(16, height * 0.68, 28, height * 0.45, {
      isStatic: true,
      isSensor: true,
      label: 'goal-left',
      render: { visible: false },
    });
    const rightGoal = Matter.Bodies.rectangle(width - 16, height * 0.68, 28, height * 0.45, {
      isStatic: true,
      isSensor: true,
      label: 'goal-right',
      render: { visible: false },
    });

    const ball = Matter.Bodies.circle(width * 0.18, height * 0.28, 22, {
      restitution: 0.7,
      friction: 0.04,
      frictionAir: 0.008,
      density: 0.002,
      label: 'stadium-ball',
      render: {
        fillStyle: '#FFAE00',
        strokeStyle: '#0B1221',
        lineWidth: 3,
      },
    });
    ballBodyRef.current = ball;

    Matter.Composite.add(engine.world, [floor, ceiling, leftWall, rightWall, leftGoal, rightGoal, ball]);

    let lastGoalTime = 0;
    Matter.Events.on(engine, 'collisionStart', (event) => {
      const now = performance.now();
      if (now - lastGoalTime < 750) return;
      for (const pair of event.pairs) {
        const labels = [pair.bodyA.label, pair.bodyB.label];
        if (labels.includes('goal-left')) {
          lastGoalTime = now;
          onLeftRef.current();
          Matter.Body.setPosition(ball, { x: width * 0.5, y: height * 0.25 });
          Matter.Body.setVelocity(ball, { x: 4.5, y: -5 });
          break;
        }
        if (labels.includes('goal-right')) {
          lastGoalTime = now;
          onRightRef.current();
          Matter.Body.setPosition(ball, { x: width * 0.5, y: height * 0.25 });
          Matter.Body.setVelocity(ball, { x: -4.5, y: -5 });
          break;
        }
      }
    });

    Matter.Events.on(render, 'afterRender', () => {
      const ctx = render.context;
      if (!ctx) return;
      const groundY = height - 8;
      const distFromFloor = Math.max(0, groundY - ball.position.y);
      const scale = Math.max(0.35, 1 - distFromFloor / height);
      ctx.save();
      ctx.fillStyle = isGoldRef.current ? 'rgba(255, 174, 0, 0.24)' : 'rgba(11, 18, 33, 0.22)';
      ctx.beginPath();
      ctx.ellipse(ball.position.x, groundY, 24 * scale, 6 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);
    Matter.Render.run(render);

    return () => {
      Matter.Events.off(engine, 'collisionStart');
      Matter.Events.off(render, 'afterRender');
      Matter.Render.stop(render);
      Matter.Runner.stop(runner);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
      ballBodyRef.current = null;
    };
  }, []);

  const kickBall = (clientX: number, clientY: number) => {
    const ball = ballBodyRef.current;
    const area = hitAreaRef.current;
    if (!ball || !area) return;
    const rect = area.getBoundingClientRect();
    const clickX = clientX - rect.left;
    const clickY = clientY - rect.top;
    const dx = ball.position.x - clickX;
    const dy = ball.position.y - clickY;
    const mag = Math.max(1, Math.hypot(dx, dy));
    Matter.Body.setVelocity(ball, {
      x: (dx / mag) * 11 + (Math.random() - 0.5) * 3,
      y: Math.min(-7, (dy / mag) * 11 - 6),
    });
  };

  return (
    <div
      ref={hitAreaRef}
      className="stadium-ball-hit-area"
      title="Click near the ball to kick it"
      onPointerDown={(e) => kickBall(e.clientX, e.clientY)}
    >
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', display: 'block', pointerEvents: 'none' }}
      />
    </div>
  );
};
