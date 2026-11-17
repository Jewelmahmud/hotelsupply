/**
 * Permission catalogue. Endpoints check permission keys, never role names, so hotels can
 * shape their own roles later without code changes. New modules add their keys here.
 */
export const PERMISSIONS = [
  'organization.manage',
  'property.view',
  'property.manage',
  'user.view',
  'user.invite',
  'user.manage',
  'role.manage',
  'audit.view',
  'file.view',
  'file.upload',
] as const;
export type Permission = (typeof PERMISSIONS)[number];

export function isPermission(value: string): value is Permission {
  return (PERMISSIONS as readonly string[]).includes(value);
}

type LocalizedName = { en: string; de: string };

export type SystemRoleDefinition = {
  key: string;
  name: LocalizedName;
  permissions: readonly Permission[];
};

const ALL = PERMISSIONS;

/** Roles created for every new organization. Organizations can add custom roles later. */
export const SYSTEM_ROLES: readonly SystemRoleDefinition[] = [
  { key: 'owner', name: { en: 'Owner', de: 'Inhaber' }, permissions: ALL },
  {
    key: 'admin',
    name: { en: 'Administrator', de: 'Administrator' },
    permissions: ALL.filter((p) => p !== 'organization.manage'),
  },
  {
    key: 'general_manager',
    name: { en: 'General Manager', de: 'Direktion' },
    permissions: [
      'property.view',
      'property.manage',
      'user.view',
      'user.invite',
      'audit.view',
      'file.view',
      'file.upload',
    ],
  },
  {
    key: 'front_office',
    name: { en: 'Front Office', de: 'Rezeption' },
    permissions: ['property.view', 'file.view', 'file.upload'],
  },
  {
    key: 'housekeeping',
    name: { en: 'Housekeeping', de: 'Housekeeping' },
    permissions: ['property.view', 'file.view', 'file.upload'],
  },
  {
    key: 'accountant',
    name: { en: 'Accountant', de: 'Buchhaltung' },
    permissions: ['property.view', 'audit.view', 'file.view'],
  },
  { key: 'viewer', name: { en: 'Viewer', de: 'Nur lesen' }, permissions: ['property.view', 'file.view'] },
];
