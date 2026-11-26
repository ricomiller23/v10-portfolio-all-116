# Antikythera Mk II: Architecture & System Design Specification

**Classification:** Speculative Engineering Design Document  
**Status:** Approved for Implementation  
**Date:** 2026-11-01  

---

## 1. System Overview & Philosophical Stance

Antikythera Mk II is a speculative, physically-simulated successor to the Antikythera Mechanism. While the historical Mk I was an astonishing cycle-recital calculator, Mk II extends its architecture into an **autonomous astronomical computer** that derives celestial phenomena directly through geometry, drives itself continuously via regulated Hellenistic hydraulics, projects the sky stereographically for any terrestrial latitude, and rings a bronze gong on critical celestial alignments via a programmable pin drum.

Mk II maintains transparent academic provenance:
- **Mk I Baseline Toggle**: Instantaneously reverts the model to the pure Freeth et al. 2021 reconstruction.
- **Tiers 1, 2, and 3**: Separates strictly Hellenistic-feasible mechanisms (Tier 1) from medieval extensions (Tier 2) and analytical Keplerian non-circular benchmarks (Tier 3).
- **Modern Comets Layer**: Kept as an optional modern educational overlay with explicit historical disclaimers.

---

## 2. Master Kinematic & Mechanical Graph

```
                              [Ctesibian Clepsydra] (W1)
                                      | (Float Rack & Pinion: 1 rev/day)
                                      v
 [Hand Crank] (B1) ----------> [Drive Clutch] (B_main)
                                      |
         +----------------------------+-----------------------------+
         | (1 rev/tropical year)      |                             |
         v                            v                             v
  [Solar Gear Train]          [Lunar Gear Train]            [Clepsydra Refill & Pin Drum]
  - Eccentric Anomaly Cam     - B2(64) -> C1(38) -> C2(48)  - Diurnal Pin Barrel (12 tracks)
  - Equation of Time Cam        -> D1(24) -> D2(127) -> E2   - Bronze Trip Hammers
  - Sun Pointer (True & Mean) - E3(223) Turntable            - WebAudio Physical Gong
         |                    - K1/K2 Pin-and-Slot Anomaly          |
         |                    - Moon Pointer & Phase Ball           v
         |                            |                     [Acoustic Chime]
         +----------------------------+
         |
         v
  [Draconic Nodal Subsystem]
  - Synodic/Draconic Differential (223:242)
  - Retrograde Precession Arbor (18.613 yr)
  - Inclined Swashplate Cam (5.145 deg)
  - Lunar Latitude Pointer
         |
         v
  [Eclipse Automaton Stage]
  - Evaluates Conjunction/Opposition & Node Distance
  - 3D Sun-Earth-Moon Armatures & Shadow Cones
         |
         +----------------------------+-----------------------------+
         |                            |                             |
         v                            v                             v
  [Precession Gear Train]     [Anaphoric Star Plate]        [Ptolemaic Planetary Epicycles]
  - Reduction: 25,772y/36,000y - Stereographic Rete          - Mercury, Venus, Mars, Jup, Sat
  - Slow Differential to Rete - Bronze Horizon Cutout        - Deferent & Epicycle Pin-and-Slot
                              - Seasonal (Unequal) Hours    - Equant Armatures (2e offset)
                              - Alexandria/Rhodes/Athens     - Planetary Latitude Tilted Dials
```

---

## 3. Data Model & Typed Gear Specification (`src/data/gearsMk2.ts`)

Every component in Mk II is represented as a strongly typed node in a directed kinematic graph:

```typescript
export type VeracityStatus = 'ATTESTED' | 'INFERRED' | 'CONJECTURAL' | 'SPECULATIVE-NEW';
export type FeasibilityTier = 'TIER_1_HELLENISTIC' | 'TIER_2_MEDIEVAL' | 'TIER_3_IDEAL';
export type SubsystemType = 
  | 'DRIVE' 
  | 'SOLAR' 
  | 'LUNAR' 
  | 'NODAL_DRACONIC' 
  | 'ECLIPSE_STAGE' 
  | 'PLANETARY' 
  | 'PRECESIONAL' 
  | 'ANAPHORIC_SKY' 
  | 'PIN_DRUM_GONG' 
  | 'CALENDAR_CYCLES' 
  | 'COMETS_OVERLAY';

export interface GearMk2Definition {
  id: string;
  name: string;
  teeth: number;
  pitchRadius: number; // mm
  axle: string;
  axialZ: number;      // mm
  subsystem: SubsystemType;
  parentGearId?: string;
  ratioFromParent?: number;
  status: VeracityStatus;
  tier: FeasibilityTier;
  precedent: string;
  feasibilityRating: string;
  description: string;
}
```

---

## 4. Subsystem Specifications

### 4.1 Ctesibian Water Clock (Clepsydra Drive)
- **Reservoir**: Float-valve controlled constant-head tank ($h = 250\text{ mm}$).
- **Flow Dynamics**: Torricelli orifice discharge ($Q = C_d A \sqrt{2gh}$) adjusted for kinematic temperature viscosity ($\mu(T)$).
- **Float Shaft**: Linear rack engaging a 12-tooth pinion on axle $W_1$, producing 1 revolution per 24 hours.
- **Siphon Refill Cycle**: Periodic siphon discharge resets the float bucket, displaying Hellenistic hydraulic telemetry in real time.

### 4.2 Draconic Node & Eclipse Automaton
- **Kinematic Derivation**: Mechanical differential driven by Sun and Moon trains computes $\lambda_{\text{Moon}} - \Omega$.
- **Wobble Cam**: Inclined swashplate at $5.145^\circ$ moves a delicate vertical pointer indicating lunar latitude north/south of the ecliptic.
- **Eclipse Stage**: Positioned below the main front dial, twin articulated arms hold miniature gold Sun and silver Moon spheres, casting raycasted shadow cones onto a terrestrial globe to dynamically visualize partial, annular, and total eclipses.

### 4.3 Anaphoric Star Plate & Latitude-Aware Horizon
- **Celestial Projection**: North polar stereographic projection of the 48 Ptolemaic constellations and 80+ bright navigational stars.
- **Interchangeable Horizons**: Custom horizon cutouts for:
  - Alexandria ($31.2^\circ\text{ N}$)
  - Rhodes ($36.4^\circ\text{ N}$)
  - Athens ($37.9^\circ\text{ N}$)
  - Syracuse ($37.1^\circ\text{ N}$)
  - Custom user slider ($0^\circ\text{ N}$ to $60^\circ\text{ N}$)
- **Seasonal (Unequal) Hours**: 12 curved diurnal and 12 nocturnal hour lines traced by the Sun pointer as solar declination oscillates seasonally between $\pm 23.44^\circ$.

### 4.4 Programmable Pin Drum & WebAudio Bronze Gong
- **Cylindrical Barrel**: Bronze drum with 12 axial slots rotating once per synodic month or tropical year.
- **Tripping Mechanism**: Pegs trip spring-loaded bronze escapement levers, causing an articulated hammer to strike a synthesized bronze gong.
- **WebAudio Physical Model**: Multi-harmonic bell synthesis reproducing the acoustic signature of antique hammered tin-bronze ($88\%\text{ Cu}, 12\%\text{ Sn}$).
- **Event Bus**: Dispatches events for New/Full Moon, Eclipses, Solstices, Equinoxes, and Panhellenic Games.

### 4.5 The Gear-Train Foundry (Synthesizer Engine)
- **Input**: Target decimal ratio $R = \frac{N}{D}$ and user tolerances.
- **Algorithms**:
  1. Continued Fraction Expansion: computes principal convergents (best rational approximations).
  2. Stern-Brocot Tree Traversal: generates mediants within teeth bounds $[12, 240]$.
  3. Bounded Combinatorial Factorization: factors large numerators/denominators into 2-stage or 3-stage compound trains.
- **Validation**: Checks center distances $a_i = \frac{m(z_{i,1} + z_{i,2})}{2}$ and pitch-line interference.
- **Exporters**:
  - 3D STL mesh export (binary STL with triangular teeth).
  - 2D DXF and SVG vector profiles for laser cutting and CNC milling.
  - Bill of Materials (BOM) CSV detailing tooth counts, pitch diameters, module, and dividing-plate indices.
  - **Live Insertion**: "Inject into Model" button replaces a selected live subsystem with the synthesized train in real time!

---

## 5. Milestone Implementation Roadmap
- **M1**: Scaffolding, Mk I Baseline (Freeth 2021) Kinematics & WebGL scene with Vitest assertions.
- **M2**: Solar/Lunar geometric upgrades: eccentric anomaly, equation of time cam, draconic nodal train, lunar latitude pointer, precession differential.
- **M3**: Ptolemaic equant planetary trains (all 5 planets) + Anaphoric Star Plate with latitude horizons and seasonal hours.
- **M4**: Ctesibian float clepsydra hydraulic drive + Programmable Pin Drum with WebAudio bronze gong + Eclipse Automaton Stage.
- **M5**: The Gear-Train Foundry (synthesizer, Stern-Brocot search, 3D STL, 2D DXF/SVG, BOM CSV, live injection).
- **M6**: Tiers 1–3, physics fidelity engine (tolerance, backlash, friction, torque), modern comets overlay, full responsive UI, automated verification.

*(Proceeding to Milestone Implementation)*
