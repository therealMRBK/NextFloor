import type { Camera, Object3D, WebGLRenderer } from "three";

/**
 * Starts compiling every program of `scene` in parallel and calls `done` once, when they are ready, when the compile failed, or
 * at once when it cannot run (lost context, a throw). `done` always runs, so the caller can never be left waiting (#307).
 */
export function precompile(renderer: WebGLRenderer, scene: Object3D, camera: Camera, done: () => void, debug = false): void {
  const t0 = performance.now();
  if (debug) console.info("[nextfloor] shader precompile started");
  let promise: Promise<unknown>;
  try {
    if (renderer.getContext().isContextLost()) {
      if (debug) console.info("[nextfloor] shader precompile skipped (WebGL context lost)");
      return done();
    }
    promise = renderer.compileAsync(scene, camera);
  } catch (error) {
    if (debug) console.info("[nextfloor] shader precompile could not start", error);
    return done();
  }
  promise
    .then(() => {
      if (debug) console.info(`[nextfloor] shaders ready in ${Math.round(performance.now() - t0)} ms`);
    })
    .catch((error: unknown) => {
      if (debug) console.info(`[nextfloor] shader precompile failed after ${Math.round(performance.now() - t0)} ms`, error);
    })
    .finally(done);
}
