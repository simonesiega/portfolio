import {particleNetworkConfig} from "@/lib/animation/particle-network-config";
import {updateDustParticles, updateParticles} from "@/lib/animation/particle-network/physics";
import type {
  DustParticle,
  NetworkColors,
  Particle,
  Point,
} from "@/lib/animation/particle-network/types";

const {links} = particleNetworkConfig.particleNetwork;

type Frame = {
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  dt: number;
  particles: Particle[];
  dustParticles: DustParticle[];
  centers: Point[];
  colors: NetworkColors;
};

export function drawFrame(frame: Frame) {
  frame.context.clearRect(0, 0, frame.width, frame.height);
  updateParticles(frame);
  updateDustParticles(frame);
  drawLinks(frame);
  drawPoints(frame);
  drawDust(frame);
}

function drawLinks({context, particles, colors}: Frame) {
  const linkDistance = links.baseDistance;
  const linkDistanceSquared = linkDistance * linkDistance;
  const grid = buildSpatialGrid(particles, linkDistance);

  for (const [index, particle] of particles.entries()) {
    const cellX = Math.floor(particle.x / linkDistance);
    const cellY = Math.floor(particle.y / linkDistance);

    for (let ox = -1; ox <= 1; ox += 1) {
      for (let oy = -1; oy <= 1; oy += 1) {
        const key = `${cellX + ox},${cellY + oy}`;
        const neighborIndexes = grid.get(key);
        if (!neighborIndexes) {
          continue;
        }

        for (const neighborIndex of neighborIndexes) {
          if (neighborIndex <= index) {
            continue;
          }

          const neighbor = particles[neighborIndex];
          if (!neighbor) {
            continue;
          }

          const dx = particle.x - neighbor.x;
          const dy = particle.y - neighbor.y;
          const distanceSquared = dx * dx + dy * dy;

          if (distanceSquared > linkDistanceSquared) {
            continue;
          }

          const distance = Math.sqrt(distanceSquared);
          const alpha = 1 - distance / linkDistance;

          context.strokeStyle = `rgba(${colors.linkRgb},${alpha * 0.2})`;
          context.lineWidth = 0.3 + alpha * 0.85;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(neighbor.x, neighbor.y);
          context.stroke();
        }
      }
    }
  }
}

function drawPoints({context, particles, colors}: Frame) {
  for (const particle of particles) {
    const glowAlpha = 0.18;
    const dotAlpha = 0.58 + particle.depth * 0.32;

    context.fillStyle = `rgba(${colors.pointRgb},${glowAlpha * particle.depth})`;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius * 2.45, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = `rgba(${colors.pointRgb},${dotAlpha})`;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
  }
}

function drawDust({context, dustParticles, colors}: Frame) {
  for (const particle of dustParticles) {
    context.fillStyle = `rgba(${colors.dustRgb},${particle.alpha})`;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
  }
}

function buildSpatialGrid(particles: Particle[], cellSize: number) {
  const grid = new Map<string, number[]>();

  for (const [index, particle] of particles.entries()) {
    const cellX = Math.floor(particle.x / cellSize);
    const cellY = Math.floor(particle.y / cellSize);
    const key = `${cellX},${cellY}`;

    const cell = grid.get(key);
    if (cell) {
      cell.push(index);
    } else {
      grid.set(key, [index]);
    }
  }

  return grid;
}
