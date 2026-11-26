import { AntikytheraKinematicsEngineMk2 } from './kinematics/gearGraphMk2.ts';
import { AntiqueBronzeGongSynthesizer } from './audio/gongAudio.ts';
import { AntikytheraSceneMk2 } from './scene/AntikytheraSceneMk2.ts';
import { AntikytheraDashboardMk2 } from './ui/DashboardMk2.ts';

window.addEventListener('DOMContentLoaded', () => {
  const canvasContainer = document.getElementById('canvas-container');
  const dashboardContainer = document.getElementById('dashboard-container');

  if (!canvasContainer || !dashboardContainer) {
    console.error('Initialization error: containers not found.');
    return;
  }

  // 1. Initialize Kinematics Engine
  const kinematics = new AntikytheraKinematicsEngineMk2();

  // 2. Initialize Acoustic Gong Synthesizer
  const gong = new AntiqueBronzeGongSynthesizer();

  // 3. Initialize 3D WebGL Scene
  const scene = new AntikytheraSceneMk2(canvasContainer, kinematics);

  // 4. Initialize Interactive Control Dashboard
  const dashboard = new AntikytheraDashboardMk2(dashboardContainer, kinematics, scene, gong);

  // 5. Master 60fps Kinematic Simulation Loop
  function animate(timestamp: number) {
    requestAnimationFrame(animate);

    // Update time transport & scrubbing
    dashboard.tick(timestamp);

    // Compute exact gear kinematics & physical angles
    const jd = kinematics.getJulianDay();
    const epochJD = kinematics.getEpochJDN();
    const state = kinematics.computeKinematics(jd);
    const yearsElapsed = (jd - epochJD) / 365.2422;

    // Drive 3D model subsystems
    scene.update(state, yearsElapsed);

    // Render WebGL frame
    scene.render();
  }

  requestAnimationFrame(animate);
});
