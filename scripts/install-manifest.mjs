import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { validateConfig } from './validate-config.mjs';

export const root = new URL('../', import.meta.url);

export const SETTINGS_SCHEMA = [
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
];

export async function readConfig() {
  return validateConfig(JSON.parse(await readFile(new URL('extension.json', root), 'utf8')));
}

export async function createInstallManifest(outDir = new URL('dist/', root)) {
  const metadata = await readConfig();
  const aspectId = `${metadata.id}.chart`;
  const files = await readdir(outDir);
  if (files.length !== 1 || files[0] !== 'plugin.js') {
    throw new Error('The installer expects one self-contained dist/plugin.js bundle.');
  }
  const bundle = await readFile(new URL('plugin.js', outDir));
  const manifest = {
    apiVersion: 2,
    id: metadata.id,
    settingsSchema: SETTINGS_SCHEMA,
    version: metadata.version,
    engine: metadata.engine,
    dependencies: { ...metadata.dependencies },
    optionalDependencies: { ...metadata.optionalDependencies },
    conflicts: [...metadata.conflicts],
    provides: {
      services: [...metadata.provides.services],
      aspects: [aspectId],
      hsmSlots: [...metadata.provides.hsmSlots],
    },
    title: metadata.title,
    summary: metadata.summary,
    entry: 'dist/plugin.js',
    sha256: createHash('sha256').update(bundle).digest('hex'),
    aspectIds: [aspectId],
    capabilities: {
      readAspects: [aspectId, 'core.transform', 'core.bounds'],
      writeAspects: [aspectId, 'core.transform', 'core.bounds'],
      services: [
        'canvas.creation',
        'canvas.active-tool-surface',
        'extensions.preferences',
        'workspace.tools',
      ],
      commands: metadata.commands.map(name => `${metadata.id}:${name}`),
    },
  };
  return { manifest, manifestText: `${JSON.stringify(manifest, null, 2)}\n`, bundle };
}

export async function writeInstallManifest() {
  const { manifest, manifestText } = await createInstallManifest();
  await writeFile(new URL('alid.extension.json', root), manifestText);
  return manifest;
}
