/**
 * Public structural contracts for alid external extensions (apiVersion 2).
 * Zero runtime coupling to host internals — matches alid-extension-template.
 */

export interface DerivedGeometry {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
}

export interface CanonicalTransform {
  x?: number;
  y?: number;
  rotation?: number;
}

export interface CanonicalBounds {
  width?: number;
  height?: number;
}

export interface WorldReadView {
  getCanonical(entityId: string, aspectId: string): unknown;
  listEntityIds?(): Iterable<string>;
  isAlive?(entityId: string): boolean;
  exportCanonicalSnapshot?(): Record<string, Record<string, unknown>>;
}

export interface WorldMutateView extends WorldReadView {
  applyCanonicalTransaction?(caller: string, ops: CanonicalPatchOp[]): void;
  setCanonical?(entityId: string, aspectId: string, patch: Record<string, unknown>): void;
  patchCanonical?(entityId: string, aspectId: string, patch: Record<string, unknown>): void;
  subscribe?(listener: () => void): (() => void) | void;
}

export interface CreationService {
  create(request: {
    caller: string;
    aspects: Record<string, Record<string, unknown>>;
    x?: number;
    y?: number;
    width: number;
    height: number;
  }): string;
}

export interface ActiveToolSurface {
  selection?: { getSelection?(): string[] };
  host?: {
    history?: {
      begin?(): void;
      commit?(): void;
      abort?(): void;
    };
  };
}

export interface PreferencesService {
  get?(key: string): unknown;
}

export interface CanonicalPatchOp {
  id: string;
  aspect?: string;
  patch?: Record<string, unknown>;
  delete?: boolean;
}

export interface WorkspaceToolsService {
  register(spec: {
    id: string;
    description: string;
    inputSchema: Record<string, unknown>;
    execute: (input: Record<string, unknown>, meta?: { signal?: AbortSignal }) => Promise<unknown> | unknown;
  }): () => void;
  registerDescriptor?(descriptor: {
    aspect: string;
    description: string;
    fields: Record<string, string>;
  }): () => void;
  prepareChange?(ops: CanonicalPatchOp[]): unknown;
}

export interface CommandRegistration {
  id: string;
  title: string;
  summary: string;
  shortcutScope?: string;
  run: (args?: Record<string, unknown>) => unknown;
}

export interface HostContext {
  world: WorldMutateView;
  services: {
    get(name: 'canvas.creation'): CreationService | undefined;
    get(name: 'canvas.active-tool-surface'): { get?(): ActiveToolSurface | null; subscribe?(fn: () => void): () => void } | undefined;
    get(name: 'extensions.preferences'): PreferencesService | undefined;
    get(name: 'workspace.tools'): WorkspaceToolsService | undefined;
    get(name: string): unknown;
  };
  commands: {
    register(cmd: CommandRegistration): () => void;
  };
}

export interface PanelHostContext {
  world?: WorldReadView;
  getSelectedIds?(): string[];
  onSelectionChange?(fn: () => void): (() => void) | void;
  onWorldMutated?(fn: () => void): (() => void) | void;
  executeCommand(commandId: string, args?: Record<string, unknown>): Promise<unknown> | unknown;
}

export interface ExtensionPanelSpec {
  panelId: string;
  title: string;
  icon?: { paths: readonly string[] };
  defaultZone: 'left' | 'right' | 'bottom';
  inspectorFor?: string;
  isolation?: 'container' | 'iframe';
  navigation?: {
    group: 'document' | 'application';
    order?: number;
    command?: string;
  };
  mount(container: HTMLElement, context: PanelHostContext): () => void;
}
