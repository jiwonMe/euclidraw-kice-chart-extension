import rawConfig from '../extension.json' with { type: 'json' };

export const EXTENSION_ID = rawConfig.id;
export const CHART_ASPECT_ID = `${EXTENSION_ID}.chart`;
export const STUDIO_PANEL_ID = `${EXTENSION_ID}.studio`;
export const INSPECTOR_PANEL_ID = `${EXTENSION_ID}.inspector`;

export const COMMAND_NAMES = Object.freeze([...rawConfig.commands]);

export const settingsSchema = Object.freeze([
  {
    key: 'defaultColorScheme',
    label: '기본 색상 모드',
    kind: 'select',
    defaultValue: 'light',
    options: [
      { value: 'light', label: '라이트 (시험지 인쇄)' },
      { value: 'dark', label: '다크 (화면 프레젠테이션)' },
    ],
  },
  {
    key: 'defaultThemePreset',
    label: '기본 KICE 서체',
    kind: 'select',
    defaultValue: 'kice-print',
    options: [
      { value: 'kice-print', label: '평가원 인쇄 (고딕 + 수식 세리프)' },
      { value: 'kice-gothic', label: '고딕 워크시트' },
    ],
  },
  {
    key: 'defaultRenderMode',
    label: '기본 캔버스 표시 방식',
    kind: 'select',
    defaultValue: 'interactive',
    options: [
      { value: 'interactive', label: '인터랙티브 (애니메이션·툴팁)' },
      { value: 'print', label: '정적 인쇄 SVG' },
    ],
  },
] as const);

export interface ExtensionConfigMetadata {
  id: string;
  title: string;
  version: string;
  summary: string;
  engine: string;
  dependencies: Record<string, string>;
  optionalDependencies: Record<string, string>;
  conflicts: string[];
  provides: {
    services: string[];
    hsmSlots: string[];
  };
  commands: string[];
}

export function createPackageManifest(metadata: ExtensionConfigMetadata = rawConfig) {
  return {
    id: metadata.id,
    settingsSchema,
    version: metadata.version,
    engine: metadata.engine,
    dependencies: { ...metadata.dependencies },
    optionalDependencies: { ...metadata.optionalDependencies },
    conflicts: [...metadata.conflicts],
    provides: {
      services: [...metadata.provides.services],
      aspects: [`${metadata.id}.chart`],
      hsmSlots: [...metadata.provides.hsmSlots],
    },
  };
}

export const EXTENSION_MANIFEST = Object.freeze(createPackageManifest(rawConfig));
