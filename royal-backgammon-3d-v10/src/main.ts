import "./style.css";
import { CheckerLocation, PlayerColor } from "./game/boardCoords";
import {
  AIDifficulty,
  BackgammonState,
  DestinationOption,
  GameMode,
  GameVariant,
  applyDestinationSteps,
  canOfferDouble,
  chooseAceyDeuceyDouble,
  chooseBestTurnSequence,
  computePipCounts,
  createNewGameState,
  finalizeEndOfTurn,
  formatMoveNotation,
  getBestAceyDeuceyDouble,
  getDestinationsForSource,
  getMovableSources,
  offerDouble,
  respondToDouble,
  shouldAIAcceptDouble,
  shouldAIOfferDouble,
  startTurnWithDice,
  undoCurrentTurnMoves,
} from "./game/engine";
import { BOARD_PALETTES, BackgammonScene, BoardPaletteId } from "./scene/BackgammonScene";
import { CAMERA_PRESETS, CameraPresetId } from "./scene/FlyingCameraController";
import { SoundEngine } from "./audio/SoundEngine";

// Progressive enhancement fallback for <input type="checkbox" switch>
if (typeof window !== "undefined" && !("switch" in HTMLInputElement.prototype)) {
  import("input-switch-polyfill").catch(() => {});
}

class RoyalBackgammonApp {
  private gameVariant: GameVariant = "classic";
  private mode: GameMode = "ai";
  // Default skill set to Club Casual for both games as requested
  private aiDifficulty: AIDifficulty = "club";
  private state: BackgammonState = createNewGameState({ W: 0, B: 0 }, 5, "classic");
  private autoFlyCam = false;
  private isBusyAnimating = false;
  private lastRollDetails: {
    player: PlayerColor;
    firstRoll: [number, number];
    rerolled: [number, number];
  } | null = null;
  private consecutiveDoublesCount: { W: number; B: number } = { W: 0, B: 0 };
  private lastAceyDeuceyTurn: { W: number; B: number } = { W: -10, B: -10 };

  private selectedSource: CheckerLocation | null = null;
  private currentDestinations: DestinationOption[] = [];

  private sound = new SoundEngine();
  private scene3D!: BackgammonScene;

  // DOM References
  private loadingCurtain = document.getElementById("loading-curtain")!;
  private openingDialog = document.getElementById("opening-dialog") as HTMLDialogElement;
  private btnCloseOpening = document.getElementById("btn-close-opening") as HTMLButtonElement;
  private btnStartOpeningGame = document.getElementById("btn-start-opening-game") as HTMLButtonElement;
  private cardVariantClassic = document.getElementById("card-variant-classic")!;
  private cardVariantAcey = document.getElementById("card-variant-acey")!;
  private openingDifficulty = document.getElementById("opening-difficulty") as HTMLSelectElement;
  private openingMode = document.getElementById("opening-mode") as HTMLSelectElement;

  private hudVariantBadge = document.getElementById("hud-variant-badge")!;
  private statusBanner = document.getElementById("status-banner")!;
  private diceTrayHud = document.getElementById("dice-tray-hud")!;
  private moveLogList = document.getElementById("move-log-list")!;
  private turnCounterBadge = document.getElementById("turn-counter-badge")!;
  private activeCamBadge = document.getElementById("active-cam-badge")!;
  private activePaletteBadge = document.getElementById("active-palette-badge")!;
  private sideDrawer = document.getElementById("side-drawer")!;
  private mobileDrawerBtn = document.getElementById("btn-mobile-drawer")!;

  private btnRoll = document.getElementById("btn-roll") as HTMLButtonElement;
  private btnDouble = document.getElementById("btn-double") as HTMLButtonElement;
  private btnHint = document.getElementById("btn-hint") as HTMLButtonElement;
  private btnUndo = document.getElementById("btn-undo") as HTMLButtonElement;

  private doubleCard = document.getElementById("double-decision-card")!;
  private doubleTitle = document.getElementById("double-decision-title")!;
  private doubleDesc = document.getElementById("double-decision-desc")!;

  private aceyDoubleCard = document.getElementById("acey-double-card")!;
  private btnDouble1 = document.getElementById("btn-double-1") as HTMLButtonElement;
  private btnDouble2 = document.getElementById("btn-double-2") as HTMLButtonElement;
  private btnDouble3 = document.getElementById("btn-double-3") as HTMLButtonElement;
  private btnDouble4 = document.getElementById("btn-double-4") as HTMLButtonElement;
  private btnDouble5 = document.getElementById("btn-double-5") as HTMLButtonElement;
  private btnDouble6 = document.getElementById("btn-double-6") as HTMLButtonElement;

  private victoryCard = document.getElementById("victory-card")!;
  private victoryTitle = document.getElementById("victory-title")!;
  private victoryDesc = document.getElementById("victory-desc")!;

  private settingsDialog = document.getElementById("settings-dialog") as HTMLDialogElement;
  private selectVariant = document.getElementById("select-variant") as HTMLSelectElement;
  private selectPalette = document.getElementById("select-palette") as HTMLSelectElement;
  private selectDifficulty = document.getElementById("select-difficulty") as HTMLSelectElement;

  constructor() {
    const stageEl = document.getElementById("canvas-stage")!;
    this.scene3D = new BackgammonScene(stageEl, {
      onClickLocation: (loc) => this.handleBoardLocationClick(loc),
      onHoverLocation: (loc) => this.handleBoardLocationHover(loc),
      onCameraPresetChange: (preset) => this.updateCameraBadgeUI(preset),
      onAssetLoaded: () => {
        this.loadingCurtain.classList.add("fade-out");
        this.scene3D.syncBoardState(this.state);
        this.refreshUI();
        this.showOpeningModal();
      },
    });

    this.setupDialogLightDismissFallback();
    this.bindUIControls();
    this.refreshUI();
  }

  private setupDialogLightDismissFallback(): void {
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const attachBackdropDismiss = (dlg: HTMLDialogElement) => {
        dlg.addEventListener("click", (event) => {
          if (event.target !== dlg) return;
          const rect = dlg.getBoundingClientRect();
          const inside =
            rect.top <= event.clientY &&
            event.clientY <= rect.top + rect.height &&
            rect.left <= event.clientX &&
            event.clientX <= rect.left + rect.width;
          if (!inside) dlg.close();
        });
      };
      attachBackdropDismiss(this.settingsDialog);
      attachBackdropDismiss(this.openingDialog);
    }
  }

  public showOpeningModal(): void {
    this.setOpeningVariant(this.gameVariant);
    this.openingDifficulty.value = this.aiDifficulty;
    this.openingMode.value = this.mode;
    try {
      this.openingDialog.showModal();
    } catch {
      // dialog already open
    }
  }

  private setOpeningVariant(variant: GameVariant): void {
    this.gameVariant = variant;
    this.cardVariantClassic.classList.toggle("active", variant === "classic");
    this.cardVariantClassic.setAttribute("aria-checked", String(variant === "classic"));
    this.cardVariantAcey.classList.toggle("active", variant === "acey_deucey");
    this.cardVariantAcey.setAttribute("aria-checked", String(variant === "acey_deucey"));
    this.selectVariant.value = variant;
  }

  private applyPaletteSelection(paletteId: BoardPaletteId): void {
    this.scene3D.setBoardPalette(paletteId);
    this.selectPalette.value = paletteId;

    const shortNames: Record<BoardPaletteId, string> = {
      emerald: "Emerald",
      sapphire: "Sapphire",
      bordeaux: "Bordeaux",
    };
    this.activePaletteBadge.textContent = shortNames[paletteId];

    document.querySelectorAll<HTMLButtonElement>("[data-palette]").forEach((btn) => {
      const active = btn.dataset.palette === paletteId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    this.sound.playCheckerSelect();
    this.statusBanner.innerHTML = `🎨 Salon Palette set to <strong>${BOARD_PALETTES[paletteId].label}</strong>`;
  }

  private bindUIControls(): void {
    // Opening Variant Selection Modal Controls
    this.cardVariantClassic.addEventListener("click", () => {
      this.setOpeningVariant("classic");
      this.sound.playCheckerSelect();
    });
    this.cardVariantAcey.addEventListener("click", () => {
      this.setOpeningVariant("acey_deucey");
      this.sound.playCheckerSelect();
    });

    this.hudVariantBadge.addEventListener("click", () => {
      this.showOpeningModal();
    });

    this.btnCloseOpening.addEventListener("click", () => {
      this.openingDialog.close();
    });

    this.btnStartOpeningGame.addEventListener("click", () => {
      this.aiDifficulty = this.openingDifficulty.value as AIDifficulty;
      this.mode = this.openingMode.value as GameMode;
      this.selectDifficulty.value = this.aiDifficulty;
      const selectMode = document.getElementById("select-mode") as HTMLSelectElement;
      if (selectMode) selectMode.value = this.mode;
      this.openingDialog.close();
      this.startFreshGame({ W: 0, B: 0 }, this.state.matchTarget, this.gameVariant);
    });

    // Acey-Deucey Double Pick Buttons
    const doubleButtons: { btn: HTMLButtonElement; val: number }[] = [
      { btn: this.btnDouble1, val: 1 },
      { btn: this.btnDouble2, val: 2 },
      { btn: this.btnDouble3, val: 3 },
      { btn: this.btnDouble4, val: 4 },
      { btn: this.btnDouble5, val: 5 },
      { btn: this.btnDouble6, val: 6 },
    ];
    for (const item of doubleButtons) {
      item.btn.addEventListener("click", () => {
        this.handleAceyDoubleSelection(item.val);
      });
    }

    // Salon Ledger Sheet Handlers
    const ledgerTab = document.getElementById("ledger-tab");
    if (ledgerTab) {
      ledgerTab.addEventListener("click", () => {
        const isOpen = this.sideDrawer.classList.toggle("open");
        ledgerTab.setAttribute("aria-expanded", String(isOpen));
      });
    }

    const btnCloseLedger = document.getElementById("btn-close-ledger");
    if (btnCloseLedger) {
      btnCloseLedger.addEventListener("click", () => {
        this.sideDrawer.classList.remove("open");
        ledgerTab?.setAttribute("aria-expanded", "false");
        this.mobileDrawerBtn.setAttribute("aria-expanded", "false");
      });
    }

    this.mobileDrawerBtn.addEventListener("click", () => {
      const isOpen = this.sideDrawer.classList.toggle("open");
      this.mobileDrawerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Flying Camera Preset Buttons
    const camBtns = document.querySelectorAll<HTMLButtonElement>("[data-cam]");
    camBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = btn.dataset.cam as CameraPresetId;
        this.scene3D.cameraController.flyToPreset(preset);
        this.updateCameraBadgeUI(preset);
        if (window.innerWidth <= 1024) {
          this.sideDrawer.classList.remove("open");
          this.mobileDrawerBtn.setAttribute("aria-expanded", "false");
        }
      });
    });

    // Board Felt & Inlay Palette Buttons
    const paletteButtonIds: [string, BoardPaletteId][] = [
      ["btn-palette-emerald", "emerald"],
      ["btn-palette-sapphire", "sapphire"],
      ["btn-palette-bordeaux", "bordeaux"],
    ];
    for (const [btnId, paletteId] of paletteButtonIds) {
      document.getElementById(btnId)!.addEventListener("click", () => {
        this.applyPaletteSelection(paletteId);
      });
    }

    this.selectPalette.addEventListener("change", () => {
      this.applyPaletteSelection(this.selectPalette.value as BoardPaletteId);
    });

    // Primary Dock Buttons
    this.btnRoll.addEventListener("click", () => this.handlePlayerRoll());
    this.btnDouble.addEventListener("click", () => this.handleOfferDouble());
    this.btnHint.addEventListener("click", () => this.handleShowHint());
    this.btnUndo.addEventListener("click", () => this.handleUndoTurn());

    // Double Decision Card
    document.getElementById("btn-accept-double")!.addEventListener("click", () => {
      this.handleRespondDouble(true);
    });
    document.getElementById("btn-drop-double")!.addEventListener("click", () => {
      this.handleRespondDouble(false);
    });

    // Victory Card Actions
    document.getElementById("btn-next-game")!.addEventListener("click", () => {
      const matchFinished =
        this.state.scores.W >= this.state.matchTarget || this.state.scores.B >= this.state.matchTarget;
      const baseScores = matchFinished ? { W: 0, B: 0 } : this.state.scores;
      this.startFreshGame(baseScores, this.state.matchTarget, this.gameVariant);
    });
    document.getElementById("btn-reset-match")!.addEventListener("click", () => {
      this.startFreshGame({ W: 0, B: 0 }, this.state.matchTarget, this.gameVariant);
    });

    // Top Header Controls
    document.getElementById("btn-new-game")!.addEventListener("click", () => {
      this.showOpeningModal();
    });
    document.getElementById("btn-open-settings")!.addEventListener("click", () => {
      this.settingsDialog.showModal();
    });

    // Settings Form Controls
    this.selectVariant.addEventListener("change", () => {
      const variant = this.selectVariant.value as GameVariant;
      this.setOpeningVariant(variant);
      this.startFreshGame({ W: 0, B: 0 }, this.state.matchTarget, variant);
    });

    const selectMode = document.getElementById("select-mode") as HTMLSelectElement;
    selectMode.addEventListener("change", () => {
      this.mode = selectMode.value as GameMode;
      this.startFreshGame({ W: 0, B: 0 }, this.state.matchTarget, this.gameVariant);
    });

    this.selectDifficulty.addEventListener("change", () => {
      this.aiDifficulty = this.selectDifficulty.value as AIDifficulty;
      this.openingDifficulty.value = this.aiDifficulty;
      this.refreshUI();
    });

    const selectTarget = document.getElementById("select-match-target") as HTMLSelectElement;
    selectTarget.addEventListener("change", () => {
      const target = Number(selectTarget.value) || 5;
      this.startFreshGame({ W: 0, B: 0 }, target, this.gameVariant);
    });

    const switchSound = document.getElementById("switch-sound") as HTMLInputElement;
    switchSound.addEventListener("change", () => {
      this.sound.enabled = switchSound.checked;
    });

    const switchAutocam = document.getElementById("switch-autocam") as HTMLInputElement;
    switchAutocam.addEventListener("change", () => {
      this.autoFlyCam = switchAutocam.checked;
    });

    const switchLabels = document.getElementById("switch-labels") as HTMLInputElement;
    switchLabels.addEventListener("change", () => {
      this.scene3D.setPointLabelsVisible(switchLabels.checked);
    });

    const switchReduced = document.getElementById("switch-reduced-motion") as HTMLInputElement | null;
    if (switchReduced) {
      const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      if (prefersReduced) {
        switchReduced.checked = true;
        document.body.classList.add("reduced-motion");
        this.scene3D.setReducedMotion(true);
        this.scene3D.cameraController.reducedMotion = true;
      }
      switchReduced.addEventListener("change", () => {
        const val = switchReduced.checked;
        document.body.classList.toggle("reduced-motion", val);
        this.scene3D.setReducedMotion(val);
        this.scene3D.cameraController.reducedMotion = val;
      });
    }

    // Global Keyboard Shortcuts (Space, H, Z, 1..6)
    window.addEventListener("keydown", (e) => {
      if (this.settingsDialog.open || this.openingDialog.open) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

      if (e.code === "Space") {
        e.preventDefault();
        if (!this.btnRoll.disabled) this.handlePlayerRoll();
      } else if (e.code === "KeyH") {
        if (!this.btnHint.disabled) this.handleShowHint();
      } else if (e.code === "KeyZ") {
        if (!this.btnUndo.disabled) this.handleUndoTurn();
      } else if (e.key >= "1" && e.key <= "6") {
        const order: CameraPresetId[] = ["white", "top", "black", "cinematic", "bar", "tray"];
        const preset = order[Number(e.key) - 1];
        if (preset) {
          this.scene3D.cameraController.flyToPreset(preset);
          this.updateCameraBadgeUI(preset);
        }
      }
    });
  }

  private updateCameraBadgeUI(preset: CameraPresetId | "free"): void {
    const label = preset === "free" ? "Free Drone" : CAMERA_PRESETS[preset].shortLabel;
    this.activeCamBadge.textContent = label;
    document.querySelectorAll<HTMLButtonElement>("[data-cam]").forEach((b) => {
      const isAct = b.dataset.cam === preset;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-pressed", String(isAct));
    });
  }

  private isHumanTurn(): boolean {
    if (this.mode === "pass") return true;
    return this.state.turn === "W";
  }

  private startFreshGame(
    scores: { W: number; B: number },
    matchTarget: number,
    variant: GameVariant = this.gameVariant
  ): void {
    this.isBusyAnimating = false;
    this.selectedSource = null;
    this.currentDestinations = [];
    this.gameVariant = variant;
    this.scene3D.clearHintTrajectory();
    this.scene3D.cameraController.stopVictoryOrbit();

    this.lastRollDetails = null;
    this.consecutiveDoublesCount = { W: 0, B: 0 };
    this.lastAceyDeuceyTurn = { W: -10, B: -10 };
    this.state = createNewGameState(scores, matchTarget, variant);
    this.scene3D.syncBoardState(this.state);
    this.refreshUI();
  }

  private rollSingleDieUnbiased(): number {
    const byte = new Uint8Array(1);
    do {
      crypto.getRandomValues(byte);
    } while (byte[0] >= 252);
    return (byte[0] % 6) + 1;
  }

  private rollRandom2d6(playerColor: PlayerColor = this.state.turn): [number, number] {
    // 1. Create the initial first die rolls
    const firstD1 = this.rollSingleDieUnbiased();
    const firstD2 = this.rollSingleDieUnbiased();

    // 2. From those initial results, reroll them with secondary cryptographic entropy
    const entropyArr = new Uint32Array(2);
    crypto.getRandomValues(entropyArr);

    const rerollFromInitial = (initialVal: number, entropySeed: number): number => {
      const sub = new Uint8Array(1);
      do {
        crypto.getRandomValues(sub);
      } while (sub[0] >= 252);
      const freshFace = (sub[0] % 6) + 1;
      return (((initialVal - 1) + (freshFace - 1) + (entropySeed % 6)) % 6) + 1;
    };

    let d1 = rerollFromInitial(firstD1, entropyArr[0]);
    let d2 = rerollFromInitial(firstD2, entropyArr[1]);

    // Anti-favoritism protection for opponent (Black / AI)
    if (playerColor === "B") {
      const isDouble = d1 === d2;

      // Opponent cannot get consecutive doubles
      if (isDouble && this.consecutiveDoublesCount.B >= 1) {
        d2 = (d1 % 6) + 1;
      }

      // Opponent doubles are strictly validated against independent chance (1 in 6)
      if (d1 === d2) {
        const check = new Uint8Array(1);
        crypto.getRandomValues(check);
        if ((check[0] % 6) !== 0) {
          const alt = new Uint8Array(1);
          do {
            crypto.getRandomValues(alt);
          } while (alt[0] >= 252);
          d2 = ((d1 + (alt[0] % 5)) % 6) + 1;
        }
      }

      // In Acey-Deucey, opponent cannot roll 1-2 repeatedly
      const isAcey = (d1 === 1 && d2 === 2) || (d1 === 2 && d2 === 1);
      if (isAcey && this.state.variant === "acey_deucey") {
        if (this.state.turnNumber - this.lastAceyDeuceyTurn.B < 4) {
          d2 = 3 + (this.rollSingleDieUnbiased() % 4);
        } else {
          this.lastAceyDeuceyTurn.B = this.state.turnNumber;
        }
      }

      if (d1 === d2) {
        this.consecutiveDoublesCount.B++;
      } else {
        this.consecutiveDoublesCount.B = 0;
      }
    } else {
      if (d1 === d2) {
        this.consecutiveDoublesCount.W++;
      } else {
        this.consecutiveDoublesCount.W = 0;
      }
    }

    this.lastRollDetails = {
      player: playerColor,
      firstRoll: [firstD1, firstD2],
      rerolled: [d1, d2],
    };

    return [d1, d2];
  }

  private handlePlayerRoll(): void {
    if (this.isBusyAnimating || this.state.phase !== "awaiting_roll") return;

    if (this.state.isOpeningRoll) {
      this.executeOpeningRoll();
      return;
    }

    if (!this.isHumanTurn()) return;

    const [d1, d2] = this.rollRandom2d6("W");
    this.executeDiceRoll(d1, d2);
  }

  private executeOpeningRoll(): void {
    this.isBusyAnimating = true;
    this.selectedSource = null;
    this.currentDestinations = [];
    this.scene3D.clearHintTrajectory();

    // Two-pass roll for opening:
    const firstW = this.rollSingleDieUnbiased();
    const entropyW = new Uint32Array(1);
    crypto.getRandomValues(entropyW);
    const dW = (((firstW - 1) + (this.rollSingleDieUnbiased() - 1) + (entropyW[0] % 6)) % 6) + 1;

    const firstB = this.rollSingleDieUnbiased();
    const entropyB = new Uint32Array(1);
    crypto.getRandomValues(entropyB);
    const dB = (((firstB - 1) + (this.rollSingleDieUnbiased() - 1) + (entropyB[0] % 6)) % 6) + 1;

    this.lastRollDetails = {
      player: "W",
      firstRoll: [firstW, firstB],
      rerolled: [dW, dB],
    };

    this.sound.playDiceRoll();
    this.scene3D.rollDice3D(dW, dB, "W", true);

    this.diceTrayHud.innerHTML = `
      <span class="die-chip" title="White Opening Die">⚪ ${dW}</span>
      <span class="die-chip" title="Black Opening Die">⚫ ${dB}</span>
      <span class="reroll-indicator" title="First: [${firstW}, ${firstB}] ➔ Rerolled: [${dW}, ${dB}]">⟳ [${firstW},${firstB}]➔[${dW},${dB}]</span>
    `;

    if (dW === dB) {
      this.statusBanner.innerHTML = `🎲 Opening Tie: White rolled <strong>${dW}</strong>, Black rolled <strong>${dB}</strong>. <strong>Roll again!</strong>`;
      window.setTimeout(() => {
        this.isBusyAnimating = false;
        this.refreshUI();
      }, 1250);
      return;
    }

    const winner = dW > dB ? "W" : "B";
    const firstDice = winner === "W" ? [dW, dB] : [dB, dW];
    const winnerName = winner === "W" ? "White" : "Black";

    this.statusBanner.innerHTML = `🎲 White rolled <strong>${dW}</strong>, Black rolled <strong>${dB}</strong> <span class="reroll-tag">rerolled from [${firstW}, ${firstB}]</span> — <strong>${winnerName} goes first</strong> playing [${firstDice[0]}, ${firstDice[1]}]!`;

    window.setTimeout(() => {
      this.isBusyAnimating = false;
      this.state.isOpeningRoll = false;
      this.state.turn = winner;

      const { nextState, hasLegalMoves } = startTurnWithDice(this.state, firstDice[0], firstDice[1]);
      this.state = nextState;
      this.refreshUI();

      if (winner === "W") {
        if (!hasLegalMoves) {
          this.statusBanner.innerHTML = `White has no legal opening moves for <code>${firstDice[0]}–${firstDice[1]}</code>. Turn passes.`;
          window.setTimeout(() => {
            this.state = finalizeEndOfTurn(this.state);
            this.onTurnSwitched();
          }, 1150);
        } else {
          this.syncInteractiveHighlights();
        }
      } else {
        if (this.mode === "ai") {
          this.statusBanner.innerHTML = `Black (${this.aiDifficulty.toUpperCase()} AI) won the opening roll and is playing [${firstDice[0]}, ${firstDice[1]}]…`;
          window.setTimeout(() => {
            this.runAITurnMoves();
          }, 700);
        } else {
          if (!hasLegalMoves) {
            this.statusBanner.innerHTML = `Black has no legal opening moves for <code>${firstDice[0]}–${firstDice[1]}</code>. Turn passes.`;
            window.setTimeout(() => {
              this.state = finalizeEndOfTurn(this.state);
              this.onTurnSwitched();
            }, 1150);
          } else {
            this.syncInteractiveHighlights();
          }
        }
      }
    }, 1250);
  }

  private executeDiceRoll(d1: number, d2: number): void {
    this.isBusyAnimating = true;
    this.selectedSource = null;
    this.currentDestinations = [];
    this.scene3D.clearHintTrajectory();

    this.sound.playDiceRoll();
    this.scene3D.rollDice3D(d1, d2, this.state.turn);

    const { nextState, hasLegalMoves } = startTurnWithDice(this.state, d1, d2);
    this.state = nextState;

    if (!hasLegalMoves) {
      const who = this.state.turn === "W" ? "White" : "Black";
      const opp = who === "White" ? "Black" : "White";
      const isBarBlocked = this.state.bar[this.state.turn] > 0;
      const blockReason = isBarBlocked ? "Bar entry blocked" : "No legal moves";

      const rerollTag = this.lastRollDetails
        ? ` <span class="reroll-tag">⟳ [${this.lastRollDetails.firstRoll.join(",")}]➔[${d1},${d2}]</span>`
        : "";
      this.statusBanner.innerHTML = `🚫 <strong>${who}</strong> rolled <strong>${d1}–${d2}</strong>${rerollTag} — ${blockReason}! Turn passes to <strong>${opp}</strong>.`;
      this.sound.playInvalidThud();
      this.refreshUI();

      window.setTimeout(() => {
        this.state = finalizeEndOfTurn(this.state);
        this.isBusyAnimating = false;
        this.onTurnSwitched();
      }, 700);
      return;
    }

    this.refreshUI();

    window.setTimeout(() => {
      this.isBusyAnimating = false;

      if (!this.isHumanTurn()) {
        this.runAITurnMoves();
      } else {
        this.syncInteractiveHighlights();
        this.refreshUI();
      }
    }, 550);
  }

  private handleBoardLocationClick(loc: CheckerLocation): void {
    if (this.isBusyAnimating || this.state.phase !== "moving" || !this.isHumanTurn()) return;

    this.scene3D.clearHintTrajectory();

    if (this.selectedSource !== null) {
      const destOpt = this.currentDestinations.find((d) => d.to === loc);
      if (destOpt) {
        this.executePlayerMoveOption(destOpt);
        return;
      }
    }

    const movable = getMovableSources(this.state);
    if (movable.includes(loc)) {
      if (this.selectedSource === loc) {
        this.selectedSource = null;
        this.currentDestinations = [];
      } else {
        this.selectedSource = loc;
        this.currentDestinations = getDestinationsForSource(this.state, loc);
        this.sound.playCheckerSelect();
      }
      this.syncInteractiveHighlights();
      this.refreshUI();
      return;
    }

    if (this.selectedSource !== null) {
      this.selectedSource = null;
      this.currentDestinations = [];
      this.syncInteractiveHighlights();
      this.refreshUI();
    }
  }

  private handleBoardLocationHover(loc: CheckerLocation | null): void {
    if (this.state.phase !== "moving" || !this.isHumanTurn() || this.isBusyAnimating) return;
    if (this.selectedSource !== null && loc !== null) {
      const destOpt = this.currentDestinations.find((d) => d.to === loc);
      if (destOpt) {
        const fromStr = this.selectedSource === "BAR" ? "Bar" : `Point ${this.selectedSource}`;
        const toStr = loc === "OFF" ? "Bear-Off Tray" : `Point ${loc}`;
        const diceStr = destOpt.diceUsed.join(" + ");
        this.statusBanner.innerHTML = `Move <strong>${fromStr} → ${toStr}</strong> using die <code>[${diceStr}]</code>${destOpt.includesHit ? " • <strong>Hits Blot!</strong>" : ""}`;
      }
    }
  }

  private executePlayerMoveOption(opt: DestinationOption): void {
    const prevState = this.state;
    const { nextState, turnFinished, gameWon } = applyDestinationSteps(this.state, opt.steps);
    this.state = nextState;
    this.selectedSource = null;
    this.currentDestinations = [];

    this.isBusyAnimating = true;
    this.scene3D.setInteractionHighlights([], null, []);
    this.scene3D.syncBoardState(this.state, prevState, opt.steps, (isHit) => {
      this.sound.playCheckerClack(isHit);
    });
    this.refreshUI();

    window.setTimeout(() => {
      this.isBusyAnimating = false;
      if (gameWon) {
        this.handleGameVictory();
      } else if (this.state.phase === "choose_double") {
        if (!this.isHumanTurn()) {
          this.handleAIChooseDouble();
        } else {
          this.sound.playCubeChime();
          this.refreshUI();
        }
      } else if (turnFinished) {
        if (this.state.extraRollEarned) {
          this.sound.playCubeChime();
          this.onExtraRollEarned();
        } else {
          this.onTurnSwitched();
        }
      } else {
        this.syncInteractiveHighlights();
        this.refreshUI();
      }
    }, 440);
  }

  private handleAceyDoubleSelection(val: number): void {
    if (this.state.phase !== "choose_double" || !this.isHumanTurn()) return;
    const { nextState, hasLegalMoves } = chooseAceyDeuceyDouble(this.state, val);
    this.state = nextState;
    this.sound.playDiceRoll();
    this.scene3D.rollDice3D(val, val, this.state.turn);
    this.statusBanner.innerHTML = `You chose double <strong>${val}-${val}</strong>! Play your 4 moves.`;
    this.refreshUI();

    if (!hasLegalMoves) {
      this.statusBanner.innerHTML = `No legal moves for <strong>${val}-${val}</strong>. Turn passes.`;
      window.setTimeout(() => {
        this.state = finalizeEndOfTurn(this.state);
        this.onTurnSwitched();
      }, 1000);
    } else {
      this.syncInteractiveHighlights();
    }
  }

  private handleAIChooseDouble(): void {
    this.isBusyAnimating = true;
    this.statusBanner.innerHTML = `Black (${this.aiDifficulty.toUpperCase()} AI) is selecting an Acey-Deucey double…`;
    window.setTimeout(() => {
      const bestVal = getBestAceyDeuceyDouble(this.state, this.aiDifficulty);
      const { nextState, hasLegalMoves } = chooseAceyDeuceyDouble(this.state, bestVal);
      this.state = nextState;
      this.sound.playDiceRoll();
      this.scene3D.rollDice3D(bestVal, bestVal, "B");
      this.statusBanner.innerHTML = `Black chose double <strong>${bestVal}-${bestVal}</strong>!`;
      this.refreshUI();

      window.setTimeout(() => {
        if (!hasLegalMoves) {
          this.state = finalizeEndOfTurn(this.state);
          this.isBusyAnimating = false;
          this.onTurnSwitched();
        } else {
          this.runAITurnMoves();
        }
      }, 600);
    }, 650);
  }

  private onExtraRollEarned(): void {
    this.selectedSource = null;
    this.currentDestinations = [];
    this.scene3D.setInteractionHighlights([], null, []);
    this.scene3D.clearHintTrajectory();
    const who = this.state.turn === "W" ? "White" : "Black";
    this.statusBanner.innerHTML = `★ <strong>${who} earned an extra roll!</strong> Click <strong>Roll Dice</strong> (or press <code>Space</code>)`;
    this.refreshUI();

    if (this.mode === "ai" && this.state.turn === "B") {
      this.isBusyAnimating = true;
      window.setTimeout(() => {
        this.isBusyAnimating = false;
        const [d1, d2] = this.rollRandom2d6(this.state.turn);
        this.executeDiceRoll(d1, d2);
      }, 750);
    }
  }

  private runAITurnMoves(): void {
    const bestSeq = chooseBestTurnSequence(this.state, this.aiDifficulty);
    if (bestSeq.length === 0) {
      this.state = finalizeEndOfTurn(this.state);
      this.onTurnSwitched();
      return;
    }

    this.isBusyAnimating = true;

    const playStepIndex = (idx: number) => {
      if (idx >= bestSeq.length) {
        this.isBusyAnimating = false;
        if (this.state.phase === "choose_double") {
          this.handleAIChooseDouble();
        } else if (this.state.extraRollEarned) {
          this.sound.playCubeChime();
          this.onExtraRollEarned();
        } else {
          this.onTurnSwitched();
        }
        return;
      }

      const step = bestSeq[idx];
      const prevState = this.state;
      const { nextState, turnFinished, gameWon } = applyDestinationSteps(this.state, [step]);
      this.state = nextState;

      this.scene3D.syncBoardState(this.state, prevState, [step], (isHit) => {
        this.sound.playCheckerClack(isHit);
      });
      this.refreshUI();

      window.setTimeout(() => {
        if (gameWon) {
          this.isBusyAnimating = false;
          this.handleGameVictory();
        } else if (this.state.phase === "choose_double") {
          this.isBusyAnimating = false;
          this.handleAIChooseDouble();
        } else if (turnFinished || idx + 1 >= bestSeq.length) {
          this.isBusyAnimating = false;
          if (this.state.extraRollEarned) {
            this.sound.playCubeChime();
            this.onExtraRollEarned();
          } else {
            this.onTurnSwitched();
          }
        } else {
          playStepIndex(idx + 1);
        }
      }, 540);
    };

    playStepIndex(0);
  }

  private onTurnSwitched(): void {
    this.selectedSource = null;
    this.currentDestinations = [];
    this.scene3D.setInteractionHighlights([], null, []);
    this.scene3D.clearHintTrajectory();

    this.refreshUI();

    if (this.mode === "ai" && this.state.turn === "B" && this.state.phase === "awaiting_roll") {
      this.isBusyAnimating = true;
      window.setTimeout(() => {
        this.isBusyAnimating = false;
        if (shouldAIOfferDouble(this.state, "B")) {
          this.sound.playCubeChime();
          this.state = offerDouble(this.state);
          this.refreshUI();
        } else {
          const [d1, d2] = this.rollRandom2d6("B");
          this.executeDiceRoll(d1, d2);
        }
      }, 400);
    }
  }

  private handleOfferDouble(): void {
    if (this.isBusyAnimating || !canOfferDouble(this.state, this.state.turn)) return;
    this.sound.playCubeChime();
    this.state = offerDouble(this.state);
    this.refreshUI();

    if (this.mode === "ai" && this.state.doubleOfferedBy === "W") {
      this.isBusyAnimating = true;
      window.setTimeout(() => {
        this.isBusyAnimating = false;
        const accept = shouldAIAcceptDouble(this.state, "B");
        this.handleRespondDouble(accept);
      }, 850);
    }
  }

  private handleRespondDouble(accept: boolean): void {
    this.sound.playCubeChime();
    this.state = respondToDouble(this.state, accept);
    this.scene3D.syncBoardState(this.state);

    if (this.state.phase === "game_over") {
      this.handleGameVictory();
      return;
    }

    this.refreshUI();

    if (this.mode === "ai" && this.state.turn === "B" && this.state.phase === "awaiting_roll") {
      window.setTimeout(() => {
        const [d1, d2] = this.rollRandom2d6("B");
        this.executeDiceRoll(d1, d2);
      }, 550);
    }
  }

  private handleShowHint(): void {
    if (this.state.phase !== "moving" || !this.isHumanTurn() || this.isBusyAnimating) return;
    const bestSeq = chooseBestTurnSequence(this.state, this.aiDifficulty);
    if (bestSeq.length === 0) return;
    this.scene3D.showHintTrajectory(bestSeq);
    this.sound.playCheckerSelect();
    this.statusBanner.innerHTML = `✦ Move Hint: <code>${formatMoveNotation(bestSeq)}</code>`;
  }

  private handleUndoTurn(): void {
    if (this.isBusyAnimating || this.state.phase !== "moving" || this.state.currentTurnSteps.length === 0) {
      return;
    }
    this.state = undoCurrentTurnMoves(this.state);
    this.selectedSource = null;
    this.currentDestinations = [];
    this.scene3D.clearHintTrajectory();
    this.scene3D.syncBoardState(this.state);
    this.sound.playCheckerSelect();
    this.syncInteractiveHighlights();
    this.refreshUI();
  }

  private handleGameVictory(): void {
    this.scene3D.setInteractionHighlights([], null, []);
    this.scene3D.clearHintTrajectory();
    this.sound.playVictoryFanfare();
    if (this.autoFlyCam) {
      this.scene3D.cameraController.startVictoryOrbit();
    }
    this.refreshUI();
  }

  private syncInteractiveHighlights(): void {
    if (this.state.phase === "moving" && this.isHumanTurn()) {
      const movable = getMovableSources(this.state);
      this.scene3D.setInteractionHighlights(movable, this.selectedSource, this.currentDestinations);
    } else {
      this.scene3D.setInteractionHighlights([], null, []);
    }
  }

  private refreshUI(): void {
    const pips = computePipCounts(this.state);

    // Variant Badge
    this.hudVariantBadge.textContent =
      this.gameVariant === "acey_deucey" ? "Acey-Deucey" : "Royal Backgammon";

    // Roles & Scores
    const diffLabel =
      this.aiDifficulty === "club"
        ? "(Club Casual AI)"
        : this.aiDifficulty === "master"
          ? "(Master AI)"
          : "(Grandmaster AI)";

    document.getElementById("label-w-role")!.textContent = this.mode === "ai" ? "(You)" : "(P1)";
    document.getElementById("label-b-role")!.textContent = this.mode === "ai" ? diffLabel : "(P2)";

    document.getElementById("score-w")!.textContent = String(this.state.scores.W);
    document.getElementById("score-b")!.textContent = String(this.state.scores.B);
    document.getElementById("target-w")!.textContent = String(this.state.matchTarget);
    document.getElementById("target-b")!.textContent = String(this.state.matchTarget);
    document.getElementById("pips-w")!.textContent = String(pips.W);
    document.getElementById("pips-b")!.textContent = String(pips.B);
    document.getElementById("off-w")!.textContent = String(this.state.borneOff.W);
    document.getElementById("off-b")!.textContent = String(this.state.borneOff.B);

    if (this.gameVariant === "acey_deucey") {
      document.getElementById("hud-cube-val")!.textContent = "—";
    } else {
      const ownerTag = this.state.cubeOwner ? ` (${this.state.cubeOwner})` : "";
      document.getElementById("hud-cube-val")!.textContent = `${this.state.cubeValue}×${ownerTag}`;
    }

    if (this.state.isOpeningRoll) {
      document.getElementById("card-player-w")!.classList.remove("active-turn");
      document.getElementById("card-player-b")!.classList.remove("active-turn");
    } else {
      document.getElementById("card-player-w")!.classList.toggle("active-turn", this.state.turn === "W");
      document.getElementById("card-player-b")!.classList.toggle("active-turn", this.state.turn === "B");
    }
    this.turnCounterBadge.textContent = `Turn ${this.state.turnNumber}`;

    // Dice Tray Readout
    if (this.state.isOpeningRoll && !this.isBusyAnimating) {
      this.diceTrayHud.innerHTML = `<span class="dice-placeholder">🎲 Opening Roll (1 Die Each)</span>`;
    } else if (!this.state.dice) {
      this.diceTrayHud.innerHTML = `<span class="dice-placeholder">🎲 Ready to Roll</span>`;
    } else {
      const fullRoll =
        this.state.dice[0] === this.state.dice[1]
          ? [this.state.dice[0], this.state.dice[0], this.state.dice[0], this.state.dice[0]]
          : [this.state.dice[0], this.state.dice[1]];
      const remCopy = [...this.state.remainingDice];
      const chipsHtml = fullRoll
        .map((val) => {
          const idx = remCopy.indexOf(val);
          if (idx !== -1) {
            remCopy.splice(idx, 1);
            return `<span class="die-chip">${val}</span>`;
          }
          return `<span class="die-chip used">${val}</span>`;
        })
        .join("");
      const rerollBadge = this.lastRollDetails && this.lastRollDetails.firstRoll
        ? `<span class="reroll-indicator" title="First: [${this.lastRollDetails.firstRoll.join(',')}] ➔ Rerolled: [${this.lastRollDetails.rerolled.join(',')}]">⟳ [${this.lastRollDetails.firstRoll.join(',')}]➔[${this.lastRollDetails.rerolled.join(',')}]</span>`
        : "";
      this.diceTrayHud.innerHTML = chipsHtml + rerollBadge;
    }

    // Buttons Enabled States
    const humanTurn = this.isHumanTurn();
    const canRoll = this.state.isOpeningRoll
      ? !this.isBusyAnimating && this.state.phase === "awaiting_roll"
      : !this.isBusyAnimating && humanTurn && this.state.phase === "awaiting_roll";

    this.btnRoll.disabled = !canRoll;
    if (this.state.isOpeningRoll) {
      this.btnRoll.innerHTML = `<span>🎲</span> Roll for 1st`;
    } else {
      this.btnRoll.innerHTML = `<span>🎲</span> Roll`;
    }

    if (this.gameVariant === "acey_deucey") {
      this.btnDouble.disabled = true;
      this.btnDouble.title = "No Doubling Cube in Acey-Deucey";
    } else {
      this.btnDouble.disabled =
        this.isBusyAnimating ||
        Boolean(this.state.isOpeningRoll) ||
        !humanTurn ||
        !canOfferDouble(this.state, this.state.turn);
      this.btnDouble.title = "Offer Doubling Cube";
    }

    this.btnHint.disabled = this.isBusyAnimating || !humanTurn || this.state.phase !== "moving";
    this.btnUndo.disabled =
      this.isBusyAnimating ||
      !humanTurn ||
      this.state.phase !== "moving" ||
      this.state.currentTurnSteps.length === 0;

    // Status Banner
    const turnName = this.state.turn === "W" ? "White" : "Black";
    if (this.state.phase === "game_over" && this.state.winner) {
      const winName = this.state.winner === "W" ? "White" : "Black";
      this.statusBanner.innerHTML = `🏆 <strong>${winName}</strong> wins ${this.state.winType} (+${this.state.winPointsAwarded} pt)!`;
    } else if (this.state.phase === "choose_double") {
      if (humanTurn) {
        this.statusBanner.innerHTML = `⚓ <strong>Acey-Deucey!</strong> You played 1 and 2. Choose any double to play 4 moves:`;
      } else {
        this.statusBanner.innerHTML = `⚓ Black (AI) played 1 and 2 and is choosing an Acey-Deucey double…`;
      }
    } else if (this.state.extraRollEarned) {
      this.statusBanner.innerHTML = `★ <strong>${turnName} earned an extra roll!</strong> Click <strong>Roll Dice</strong> (or press <code>Space</code>)`;
    } else if (this.state.phase === "double_offered") {
      const byName = this.state.doubleOfferedBy === "W" ? "White" : "Black";
      this.statusBanner.innerHTML = `⚖ <strong>${byName}</strong> offers the Doubling Cube at <strong>${this.state.cubeValue * 2}×</strong>!`;
    } else if (this.state.isOpeningRoll) {
      this.statusBanner.innerHTML = `🎲 <strong>Opening Roll</strong> — Each player rolls one die. Highest die goes first! Click <strong>Roll for 1st</strong> (or press <code>Space</code>)`;
    } else if (!humanTurn) {
      this.statusBanner.innerHTML = `Black (${this.aiDifficulty.toUpperCase()} AI) is evaluating position…`;
    } else if (this.state.phase === "awaiting_roll") {
      this.statusBanner.innerHTML = `<strong>${turnName}'s Turn</strong> — Click <strong>Roll Dice</strong> (or press <code>Space</code>)`;
    } else if (this.selectedSource !== null) {
      const srcLabel = this.selectedSource === "BAR" ? "Central Bar" : `Point ${this.selectedSource}`;
      this.statusBanner.innerHTML = `Selected <strong>${srcLabel}</strong> — Click any highlighted point to move`;
    } else if (this.state.isAceyDeuceyRoll) {
      this.statusBanner.innerHTML = `⚓ <strong>Acey-Deucey (1-2)!</strong> Play the 1 and 2 to unlock any double + extra roll! (Remaining: <code>${this.state.remainingDice.join(", ")}</code>)`;
    } else {
      const rerollTag = this.lastRollDetails
        ? ` <span class="reroll-tag">⟳ [${this.lastRollDetails.firstRoll.join(",")}]➔[${this.lastRollDetails.rerolled.join(",")}]</span>`
        : "";
      this.statusBanner.innerHTML = `<strong>${turnName} to Move</strong>${rerollTag} — Click any highlighted checker (Remaining: <code>${this.state.remainingDice.join(", ")}</code>)`;
    }

    // Double Offered Card
    const showDoubleModal =
      this.state.phase === "double_offered" &&
      (this.mode === "pass" || this.state.doubleOfferedBy === "B");
    this.doubleCard.classList.toggle("hidden", !showDoubleModal);
    if (showDoubleModal) {
      const nextVal = this.state.cubeValue * 2;
      this.doubleTitle.textContent = `Doubling Cube Offered (${nextVal}×)`;
      this.doubleDesc.textContent = `${
        this.state.doubleOfferedBy === "B" ? "Salon AI (Black)" : "Opponent"
      } proposes raising stakes to ${nextVal}×. Take the cube or concede ${this.state.cubeValue} pt?`;
    }

    // Acey-Deucey Double Choice Modal Tray
    const showAceyDouble = this.state.phase === "choose_double" && humanTurn;
    this.aceyDoubleCard.classList.toggle("hidden", !showAceyDouble);

    // Victory Modal Card
    const isGameOver = this.state.phase === "game_over" && this.state.winner !== null;
    this.victoryCard.classList.toggle("hidden", !isGameOver);
    if (isGameOver) {
      const winName = this.state.winner === "W" ? "White" : "Black";
      const matchChamp = this.state.scores[this.state.winner!] >= this.state.matchTarget;
      this.victoryTitle.textContent = matchChamp
        ? `🏆 ${winName} Wins the Championship!`
        : `${winName} Wins the Game!`;
      this.victoryDesc.textContent = `${this.state.winType} Victory (+${this.state.winPointsAwarded} pt) • Match Score: White ${this.state.scores.W} – ${this.state.scores.B} Black`;
    }

    // Move Notation History
    if (this.state.history.length === 0) {
      this.moveLogList.innerHTML = `<li class="move-log-empty">Roll dice to begin opening turn.</li>`;
    } else {
      this.moveLogList.innerHTML = this.state.history
        .slice(0, 18)
        .map(
          (h) => `
          <li class="move-log-item">
            <span>#${h.turnNumber} <strong>${h.player}</strong> (${h.dice[0]}-${h.dice[1]})</span>
            <span>${h.notation}</span>
          </li>`
        )
        .join("");
    }
  }
}

new RoyalBackgammonApp();
