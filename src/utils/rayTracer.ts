import { BeamColor, BeamSegment, LightSource, Mirror, Prism, Filter, Obstacle, Bell, Receptor } from '../types/game';

interface Intersection {
  dist: number;
  point: { x: number; y: number };
  normal: { x: number; y: number };
  type: 'boundary' | 'mirror' | 'prism' | 'filter' | 'obstacle' | 'bell' | 'receptor';
  entity: unknown;
}

const WIDTH = 1000;
const HEIGHT = 560;
const MAX_BOUNCES = 16;
const EPSILON = 0.001;

function lineIntersection(
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  p4: { x: number; y: number }
): { x: number; y: number; t: number; u: number } | null {
  const d = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
  if (Math.abs(d) < 1e-9) return null;

  const t = ((p1.x - p3.x) * (p3.y - p4.y) - (p1.y - p3.y) * (p3.x - p4.x)) / d;
  const u = -((p1.x - p2.x) * (p1.y - p3.y) - (p1.y - p2.y) * (p1.x - p3.x)) / d;

  if (t >= EPSILON && u >= 0 && u <= 1) {
    return {
      x: p1.x + t * (p2.x - p1.x),
      y: p1.y + t * (p2.y - p1.y),
      t,
      u,
    };
  }
  return null;
}

function circleIntersection(
  rayOrigin: { x: number; y: number },
  rayDir: { x: number; y: number },
  circleCenter: { x: number; y: number },
  radius: number
): { point: { x: number; y: number }; dist: number; normal: { x: number; y: number } } | null {
  const oc = { x: rayOrigin.x - circleCenter.x, y: rayOrigin.y - circleCenter.y };
  const a = rayDir.x * rayDir.x + rayDir.y * rayDir.y;
  const b = 2 * (oc.x * rayDir.x + oc.y * rayDir.y);
  const c = oc.x * oc.x + oc.y * oc.y - radius * radius;
  const discriminant = b * b - 4 * a * c;

  if (discriminant < 0) return null;

  const t = (-b - Math.sqrt(discriminant)) / (2 * a);
  if (t > EPSILON) {
    const px = rayOrigin.x + rayDir.x * t;
    const py = rayOrigin.y + rayDir.y * t;
    const nx = (px - circleCenter.x) / radius;
    const ny = (py - circleCenter.y) / radius;
    return { point: { x: px, y: py }, dist: t, normal: { x: nx, y: ny } };
  }
  return null;
}

export function traceRays(
  sources: LightSource[],
  mirrors: Mirror[],
  prisms: Prism[] = [],
  filters: Filter[] = [],
  obstacles: Obstacle[] = [],
  bells: Bell[] = [],
  receptors: Receptor[] = []
): {
  segments: BeamSegment[];
  energizedReceptors: Set<string>;
  rungBells: Set<string>;
} {
  const segments: BeamSegment[] = [];
  const energizedReceptors = new Set<string>();
  const rungBells = new Set<string>();

  interface RayQueueItem {
    origin: { x: number; y: number };
    dir: { x: number; y: number };
    color: BeamColor;
    depth: number;
    intensity: number;
  }

  const queue: RayQueueItem[] = sources.map((s) => {
    const rad = (s.angle * Math.PI) / 180;
    return {
      origin: { x: s.x, y: s.y },
      dir: { x: Math.cos(rad), y: Math.sin(rad) },
      color: s.color,
      depth: 0,
      intensity: 1.0,
    };
  });

  while (queue.length > 0) {
    const ray = queue.shift()!;
    if (ray.depth > MAX_BOUNCES || ray.intensity < 0.1) continue;

    let closest: Intersection | null = null;
    let minDist = Infinity;

    // 1. Temple Room Boundaries
    const boundaries = [
      { p1: { x: 0, y: 0 }, p2: { x: WIDTH, y: 0 }, normal: { x: 0, y: 1 } },
      { p1: { x: WIDTH, y: 0 }, p2: { x: WIDTH, y: HEIGHT }, normal: { x: -1, y: 0 } },
      { p1: { x: WIDTH, y: HEIGHT }, p2: { x: 0, y: HEIGHT }, normal: { x: 0, y: -1 } },
      { p1: { x: 0, y: HEIGHT }, p2: { x: 0, y: 0 }, normal: { x: 1, y: 0 } },
    ];

    const rayTarget = { x: ray.origin.x + ray.dir.x * 2000, y: ray.origin.y + ray.dir.y * 2000 };

    for (const b of boundaries) {
      const hit = lineIntersection(ray.origin, rayTarget, b.p1, b.p2);
      if (hit) {
        const dist = Math.hypot(hit.x - ray.origin.x, hit.y - ray.origin.y);
        if (dist < minDist) {
          minDist = dist;
          closest = {
            dist,
            point: { x: hit.x, y: hit.y },
            normal: b.normal,
            type: 'boundary',
            entity: null,
          };
        }
      }
    }

    // 2. Obstacles (Stone Pillars / Banyan Ruin Walls)
    for (const obs of obstacles) {
      if (obs.movable && obs.isMoved) continue; // Lever moved it out of the path!

      // Check all 4 segments of rectangle
      const halfW = obs.width / 2;
      const halfH = obs.height / 2;
      const edges = [
        { p1: { x: obs.x - halfW, y: obs.y - halfH }, p2: { x: obs.x + halfW, y: obs.y - halfH }, normal: { x: 0, y: -1 } },
        { p1: { x: obs.x + halfW, y: obs.y - halfH }, p2: { x: obs.x + halfW, y: obs.y + halfH }, normal: { x: 1, y: 0 } },
        { p1: { x: obs.x + halfW, y: obs.y + halfH }, p2: { x: obs.x - halfW, y: obs.y + halfH }, normal: { x: 0, y: 1 } },
        { p1: { x: obs.x - halfW, y: obs.y + halfH }, p2: { x: obs.x - halfW, y: obs.y - halfH }, normal: { x: -1, y: 0 } },
      ];

      for (const edge of edges) {
        const hit = lineIntersection(ray.origin, rayTarget, edge.p1, edge.p2);
        if (hit) {
          const dist = Math.hypot(hit.x - ray.origin.x, hit.y - ray.origin.y);
          if (dist < minDist) {
            minDist = dist;
            closest = {
              dist,
              point: { x: hit.x, y: hit.y },
              normal: edge.normal,
              type: 'obstacle',
              entity: obs,
            };
          }
        }
      }
    }

    // 3. Mirrors
    for (const mirror of mirrors) {
      const rad = (mirror.angle * Math.PI) / 180;
      const halfSize = mirror.size / 2;
      // Mirror surface line
      const dx = Math.cos(rad) * halfSize;
      const dy = Math.sin(rad) * halfSize;
      const p1 = { x: mirror.x - dx, y: mirror.y - dy };
      const p2 = { x: mirror.x + dx, y: mirror.y + dy };

      // Normal to the mirror surface
      const normal = { x: -Math.sin(rad), y: Math.cos(rad) };

      const hit = lineIntersection(ray.origin, rayTarget, p1, p2);
      if (hit) {
        const dist = Math.hypot(hit.x - ray.origin.x, hit.y - ray.origin.y);
        if (dist < minDist) {
          // Adjust normal direction based on incidence
          const dot = ray.dir.x * normal.x + ray.dir.y * normal.y;
          const adjustedNormal = dot > 0 ? { x: -normal.x, y: -normal.y } : normal;

          minDist = dist;
          closest = {
            dist,
            point: { x: hit.x, y: hit.y },
            normal: adjustedNormal,
            type: 'mirror',
            entity: mirror,
          };
        }
      }
    }

    // 4. Prisms (Sphatika Crystal Splitters)
    for (const prism of prisms) {
      const hit = circleIntersection(ray.origin, ray.dir, { x: prism.x, y: prism.y }, prism.size / 2);
      if (hit && hit.dist < minDist) {
        minDist = hit.dist;
        closest = {
          dist: hit.dist,
          point: hit.point,
          normal: hit.normal,
          type: 'prism',
          entity: prism,
        };
      }
    }

    // 5. Filters (Elemental Color Gem Plates)
    for (const filter of filters) {
      const hit = circleIntersection(ray.origin, ray.dir, { x: filter.x, y: filter.y }, filter.size / 2);
      if (hit && hit.dist < minDist) {
        minDist = hit.dist;
        closest = {
          dist: hit.dist,
          point: hit.point,
          normal: hit.normal,
          type: 'filter',
          entity: filter,
        };
      }
    }

    // 6. Bells (Ghanta)
    for (const bell of bells) {
      const hit = circleIntersection(ray.origin, ray.dir, { x: bell.x, y: bell.y }, 22);
      if (hit && hit.dist < minDist) {
        minDist = hit.dist;
        closest = {
          dist: hit.dist,
          point: hit.point,
          normal: hit.normal,
          type: 'bell',
          entity: bell,
        };
      }
    }

    // 7. Receptors (Lotus Chalices)
    for (const receptor of receptors) {
      const hit = circleIntersection(ray.origin, ray.dir, { x: receptor.x, y: receptor.y }, 26);
      if (hit && hit.dist < minDist) {
        minDist = hit.dist;
        closest = {
          dist: hit.dist,
          point: hit.point,
          normal: hit.normal,
          type: 'receptor',
          entity: receptor,
        };
      }
    }

    if (!closest) continue;

    // Record this beam segment
    segments.push({
      x1: ray.origin.x,
      y1: ray.origin.y,
      x2: closest.point.x,
      y2: closest.point.y,
      color: ray.color,
      intensity: ray.intensity,
    });

    // Handle interaction based on hit type
    if (closest.type === 'mirror') {
      // Calculate reflection: R = D - 2*(D . N)*N
      const dot = ray.dir.x * closest.normal.x + ray.dir.y * closest.normal.y;
      const refX = ray.dir.x - 2 * dot * closest.normal.x;
      const refY = ray.dir.y - 2 * dot * closest.normal.y;

      queue.push({
        origin: { x: closest.point.x + refX * EPSILON, y: closest.point.y + refY * EPSILON },
        dir: { x: refX, y: refY },
        color: ray.color,
        depth: ray.depth + 1,
        intensity: ray.intensity * 0.96,
      });
    } else if (closest.type === 'prism') {
      const p = closest.entity as Prism;
      // Splits into two harmonic rays: -45 deg (crimson/upper) and +45 deg (sapphire/lower)
      const angleRad = (p.angle * Math.PI) / 180;
      const baseAngle = Math.atan2(ray.dir.y, ray.dir.x);

      const splitAngle1 = baseAngle - Math.PI / 4 - angleRad * 0.2;
      const splitAngle2 = baseAngle + Math.PI / 4 + angleRad * 0.2;

      const color1 = ray.color === 'white' ? 'crimson' : ray.color;
      const color2 = ray.color === 'white' ? 'sapphire' : ray.color;

      queue.push({
        origin: { x: p.x + Math.cos(splitAngle1) * (p.size / 2 + 1), y: p.y + Math.sin(splitAngle1) * (p.size / 2 + 1) },
        dir: { x: Math.cos(splitAngle1), y: Math.sin(splitAngle1) },
        color: color1,
        depth: ray.depth + 1,
        intensity: ray.intensity * 0.88,
      });

      queue.push({
        origin: { x: p.x + Math.cos(splitAngle2) * (p.size / 2 + 1), y: p.y + Math.sin(splitAngle2) * (p.size / 2 + 1) },
        dir: { x: Math.cos(splitAngle2), y: Math.sin(splitAngle2) },
        color: color2,
        depth: ray.depth + 1,
        intensity: ray.intensity * 0.88,
      });
    } else if (closest.type === 'filter') {
      const f = closest.entity as Filter;
      // Ray passes through but adopts the filter's elemental color!
      queue.push({
        origin: { x: closest.point.x + ray.dir.x * (f.size / 2 + 2), y: closest.point.y + ray.dir.y * (f.size / 2 + 2) },
        dir: ray.dir,
        color: f.color,
        depth: ray.depth + 1,
        intensity: ray.intensity * 0.95,
      });
    } else if (closest.type === 'bell') {
      const b = closest.entity as Bell;
      rungBells.add(b.id);
      // Ray reflects slightly or is absorbed by the bronze bell
    } else if (closest.type === 'receptor') {
      const r = closest.entity as Receptor;
      // Check color match
      if (r.requiredColor === 'white' || r.requiredColor === ray.color) {
        energizedReceptors.add(r.id);
      }
    }
  }

  return {
    segments,
    energizedReceptors,
    rungBells,
  };
}
