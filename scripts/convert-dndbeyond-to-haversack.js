/**
 * Converts D&D Beyond character API response to Haversack Character format.
 * Usage: node scripts/convert-dndbeyond-to-haversack.js [input.json] [output.json]
 * Default: reads character-159790518.json, writes character-159790518-haversack.json
 */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const SKILL_NAMES = [
  'Acrobatics', 'Animal Handling', 'Arcana', 'Athletics', 'Deception',
  'History', 'Insight', 'Intimidation', 'Investigation', 'Medicine',
  'Nature', 'Perception', 'Performance', 'Persuasion', 'Religion',
  'Sleight of Hand', 'Stealth', 'Survival',
];

const DDB_SKILL_SUBTYPE_TO_NAME = {
  'acrobatics': 'Acrobatics',
  'animal-handling': 'Animal Handling',
  'arcana': 'Arcana',
  'athletics': 'Athletics',
  'deception': 'Deception',
  'history': 'History',
  'insight': 'Insight',
  'intimidation': 'Intimidation',
  'investigation': 'Investigation',
  'medicine': 'Medicine',
  'nature': 'Nature',
  'perception': 'Perception',
  'performance': 'Performance',
  'persuasion': 'Persuasion',
  'religion': 'Religion',
  'sleight-of-hand': 'Sleight of Hand',
  'stealth': 'Stealth',
  'survival': 'Survival',
};

const ALIGNMENT_IDS = {
  1: 'Lawful Good',
  2: 'Neutral Good',
  3: 'Chaotic Good',
  4: 'Lawful Neutral',
  5: 'True Neutral',
  6: 'Chaotic Neutral',
  7: 'Lawful Evil',
  8: 'Neutral Evil',
  9: 'Chaotic Evil',
};

const SAVE_SUBTYPE_TO_ABILITY = {
  'strength-saving-throws': 'strength',
  'dexterity-saving-throws': 'dexterity',
  'constitution-saving-throws': 'constitution',
  'intelligence-saving-throws': 'intelligence',
  'wisdom-saving-throws': 'wisdom',
  'charisma-saving-throws': 'charisma',
};

const HIT_DICE_BY_CLASS = {
  barbarian: 'd12', fighter: 'd10', paladin: 'd10', ranger: 'd10',
  bard: 'd8', cleric: 'd8', druid: 'd8', monk: 'd8', rogue: 'd8', warlock: 'd8',
  sorcerer: 'd6', wizard: 'd6',
};

function mod(score) {
  return Math.floor((score - 10) / 2);
}

function proficiencyBonus(level) {
  return Math.floor((level - 1) / 4) + 2;
}

function stripHtml(html) {
  if (!html || typeof html !== 'string') return '';
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&#?\w+;/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * @param {object} apiResponse - D&D Beyond API response (with .data) or raw .data object
 * @returns {object} Haversack Character
 */
function convertDDBToHaversack(apiResponse) {
  const d = apiResponse.data ?? apiResponse;
  const stats = (d.stats || []).reduce((acc, s) => {
    const key = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'][s.id - 1];
    if (key) acc[key] = s.value ?? 10;
    return acc;
  }, {});

  const abilities = {
    strength: stats.strength ?? 10,
    dexterity: stats.dexterity ?? 10,
    constitution: stats.constitution ?? 10,
    intelligence: stats.intelligence ?? 10,
    wisdom: stats.wisdom ?? 10,
    charisma: stats.charisma ?? 10,
  };

  const classes = d.classes || [];
  const totalLevel = classes.reduce((sum, c) => sum + (c.level || 0), 0);
  const primaryClass = classes[0];
  const className = primaryClass?.definition?.name || 'Fighter';
  const level = totalLevel || 1;
  const pb = proficiencyBonus(level);

  const hitDiceType = HIT_DICE_BY_CLASS[className.toLowerCase()] || 'd8';

  const baseHP = d.baseHitPoints ?? 0;
  const removed = d.removedHitPoints ?? 0;
  const temp = d.temporaryHitPoints ?? 0;
  const maxHP = baseHP || (level * (4 + mod(abilities.constitution)));
  const currentHP = Math.max(0, baseHP - removed);

  const modifiers = d.modifiers || {};
  const allMods = [
    ...(modifiers.race || []),
    ...(modifiers.class || []),
    ...(modifiers.background || []),
    ...(modifiers.feat || []),
    ...(modifiers.item || []),
  ];

  const skills = {};
  for (const name of SKILL_NAMES) {
    skills[name] = { proficient: false, expertise: false };
  }
  for (const m of allMods) {
    if (m.type !== 'proficiency') continue;
    const skillName = DDB_SKILL_SUBTYPE_TO_NAME[m.subType];
    if (skillName) {
      skills[skillName] = { proficient: true, expertise: m.subType?.includes('expertise') || false };
    }
  }

  const savingThrows = {
    strength: { proficient: false },
    dexterity: { proficient: false },
    constitution: { proficient: false },
    intelligence: { proficient: false },
    wisdom: { proficient: false },
    charisma: { proficient: false },
  };
  for (const m of allMods) {
    if (m.type !== 'proficiency') continue;
    const ability = SAVE_SUBTYPE_TO_ABILITY[m.subType];
    if (ability) savingThrows[ability] = { proficient: true };
  }

  const alignmentId = d.alignmentId;
  const alignment = ALIGNMENT_IDS[alignmentId] ?? 'True Neutral';

  const inventory = d.inventory || [];
  const weapons = [];
  let armor = undefined;
  let shield = undefined;
  const equipment = [];

  for (const inv of inventory) {
    const def = inv.definition || {};
    const name = def.name || 'Unknown';
    const quantity = inv.quantity ?? 1;
    const weight = def.weight ?? undefined;
    const id = `inv-${inv.id ?? Math.random().toString(36).slice(2)}`;

    if (def.type === 'Shield') {
      shield = { id, name, acBonus: def.armorClass ?? 2, notes: def.description ? stripHtml(def.description) : undefined };
      continue;
    }
    if ((def.type || '').includes('Armor')) {
      const baseAC = def.armorClass ?? 10;
      const type = (def.type || 'Light Armor').toLowerCase();
      armor = {
        id,
        name,
        type: type.includes('heavy') ? 'heavy' : type.includes('medium') ? 'medium' : 'light',
        baseAC,
        maxDexBonus: type.includes('light') ? 999 : type.includes('medium') ? 2 : undefined,
        stealthDisadvantage: def.stealthCheck === 0,
        notes: def.description ? stripHtml(def.description) : undefined,
      };
      continue;
    }
    if (def.damage && def.attackType) {
      weapons.push({
        id,
        name,
        type: (def.range || 0) > 5 ? 'ranged' : 'melee',
        damage: `${def.damage?.diceCount || 1}d${def.damage?.diceValue || 6}${def.fixedDamage ? `+${def.fixedDamage}` : ''}`.replace('+0', ''),
        damageType: def.damageType || 'bludgeoning',
        properties: def.properties || [],
        notes: def.description ? stripHtml(def.description) : undefined,
      });
      continue;
    }
    equipment.push({ id, name, quantity, weight, description: def.description ? stripHtml(def.description) : undefined });
  }

  const currencies = d.currencies || {};
  const coins = {
    cp: currencies.cp ?? 0,
    sp: currencies.sp ?? 0,
    ep: currencies.ep ?? 0,
    gp: currencies.gp ?? 0,
    pp: currencies.pp ?? 0,
  };

  const spellAbilityId = primaryClass?.definition?.spellCastingAbilityId;
  const spellAbilityKey = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'][(spellAbilityId ?? 5) - 1];
  const spellAbility = (spellAbilityKey || 'wisdom').slice(0, 3).toUpperCase();
  const spellDC = 8 + pb + mod(abilities[spellAbilityKey || 'wisdom']);
  const spellAttack = pb + mod(abilities[spellAbilityKey || 'wisdom']);

  const spellSlotsByLevel = {
    1: { total: Math.min(2 + level, 4), expended: 0 },
    2: { total: level >= 3 ? (level >= 4 ? 2 : 1) : 0, expended: 0 },
    3: { total: level >= 5 ? 1 : 0, expended: 0 },
    4: { total: 0, expended: 0 },
    5: { total: 0, expended: 0 },
    6: { total: 0, expended: 0 },
    7: { total: 0, expended: 0 },
    8: { total: 0, expended: 0 },
    9: { total: 0, expended: 0 },
  };
  if (level >= 4) spellSlotsByLevel[1].total = 4;
  if (level >= 4) spellSlotsByLevel[2].total = 2;

  const cantrips = [];
  const spells = [];
  const spellData = d.spells || {};
  const spellSources = [...(spellData.class || []), ...(spellData.race || []), ...(spellData.feat || [])];
  for (const entry of spellSources) {
    const def = entry.definition || {};
    const levelNum = def.level ?? 0;
    const spell = {
      id: `spell-${entry.id ?? def.id ?? Math.random().toString(36).slice(2)}`,
      name: def.name || 'Unknown',
      level: levelNum,
      school: def.school || '',
      castingTime: def.activation?.activationTime ? `${def.activation.activationTime}` : '',
      range: def.range?.origin ?? '',
      components: Array.isArray(def.components) ? (def.components.includes(1) ? 'V' : '') + (def.components.includes(2) ? 'S' : '') + (def.components.includes(3) ? 'M' : '') : '',
      duration: def.duration?.durationType ?? '',
      description: stripHtml(def.description || ''),
      ritual: def.ritual ?? false,
      concentration: def.concentration ?? false,
      prepared: entry.alwaysPrepared || entry.prepared || false,
    };
    if (levelNum === 0) cantrips.push(spell);
    else spells.push(spell);
  }

  const spellcasting = (cantrips.length > 0 || spells.length > 0) ? {
    ability: spellAbility,
    saveDC: spellDC,
    attackBonus: spellAttack,
    spellSlots: spellSlotsByLevel,
    cantrips,
    spells,
  } : undefined;

  const classFeatures = [];
  for (const c of classes) {
    const feats = c.definition?.classFeatures || [];
    for (const f of feats) {
      if ((f.requiredLevel ?? 1) > level) continue;
      classFeatures.push({
        id: `cf-${f.id}`,
        name: f.name || 'Feature',
        source: 'class',
        description: stripHtml(f.description || ''),
      });
    }
  }

  const speciesTraits = [];
  const race = d.race;
  if (race?.definition?.racialTraits) {
    for (const t of race.definition.racialTraits) {
      speciesTraits.push({
        id: `rt-${t.id ?? Math.random().toString(36).slice(2)}`,
        name: t.name || 'Trait',
        source: 'species',
        description: stripHtml(t.description || t.fullDescription || ''),
      });
    }
  }

  const feats = (d.feats || []).map((f) => ({
    id: `feat-${f.definition?.id ?? f.componentId ?? Math.random().toString(36).slice(2)}`,
    name: f.definition?.name || 'Feat',
    description: stripHtml(f.definition?.description || ''),
    source: 'feat',
  }));

  const tools = [];
  const languages = [];
  const weaponProfs = [];
  const armorProfs = [];
  for (const m of allMods) {
    if (m.type === 'language') {
      languages.push(m.friendlySubtypeName || m.subType || '');
      continue;
    }
    if (m.type !== 'proficiency') continue;
    const sub = (m.subType || '').toLowerCase();
    const name = m.friendlySubtypeName || m.subType;
    if (DDB_SKILL_SUBTYPE_TO_NAME[sub]) continue;
    if (SAVE_SUBTYPE_TO_ABILITY[sub]) continue;
    if (sub.includes('weapon') || sub === 'simple-weapons' || sub === 'martial-weapons') weaponProfs.push(name);
    else if (sub.includes('armor') || sub === 'shields') armorProfs.push(name);
    else if (sub.includes('tools') || sub.includes('kit')) tools.push(name);
  }

  const proficiencies = {
    weapons: [...new Set(weaponProfs)],
    armor: [...new Set(armorProfs)],
    tools: [...new Set(tools)],
    languages: [...new Set(languages)],
  };

  const dexMod = mod(abilities.dexterity);
  const shieldBonus = shield?.acBonus ?? 0;
  const computedAC = armor
    ? armor.baseAC + (armor.type === 'light' ? Math.min(dexMod, 999) : armor.type === 'medium' ? Math.min(dexMod, 2) : 0) + shieldBonus
    : 10 + dexMod + shieldBonus;

  return {
    id: `dndbeyond-${d.id}`,
    name: d.name || 'Unknown',
    class: className,
    level,
    species: race?.baseRaceName || race?.fullName || 'Unknown',
    background: d.background?.definition?.name || 'Unknown',
    subclass: primaryClass?.subclassDefinitionId ? 'Unknown' : undefined,
    alignment,
    experiencePoints: d.currentXp ?? 0,
    ruleset: '2024',
    abilities,
    hitPoints: { current: currentHP, max: maxHP, temporary: temp || undefined },
    armorClass: computedAC,
    initiative: mod(abilities.dexterity),
    speed: 30,
    proficiencyBonus: pb,
    hitDice: { type: hitDiceType, current: level, max: level },
    deathSaves: { successes: 0, failures: 0 },
    heroicInspiration: d.inspiration ? 1 : 0,
    skills,
    savingThrows,
    weapons,
    armor,
    shield,
    equipment,
    coins,
    spellcasting,
    classFeatures,
    speciesTraits,
    feats,
    proficiencies,
    appearance: {
      gender: d.gender ?? undefined,
      age: d.age ?? undefined,
      height: d.height ?? undefined,
      weight: d.weight ?? undefined,
      skin: d.skin ?? undefined,
      eyes: d.eyes ?? undefined,
      hair: d.hair ?? undefined,
    },
  };
}

const inputPath = process.argv[2] || join(ROOT, 'character-159790518.json');
const outputPath = process.argv[3] || join(ROOT, 'character-159790518-haversack.json');

const raw = readFileSync(inputPath, 'utf8');
let parsed;
try {
  parsed = JSON.parse(raw);
} catch (e) {
  const firstQuote = raw.indexOf('"');
  const end = raw.indexOf('"}', firstQuote + 1);
  let inner = raw;
  if (firstQuote === 0 && raw[1] === '{') {
    let depth = 0;
    let i = 1;
    while (i < raw.length) {
      if (raw[i] === '\\' && raw[i - 1] !== '\\') { i += 2; continue; }
      if (raw[i] === '"' && raw[i - 1] !== '\\') break;
      i++;
    }
    inner = raw.slice(1, i).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
  parsed = JSON.parse(inner);
}
const character = convertDDBToHaversack(parsed);
const array = [character];
writeFileSync(outputPath, JSON.stringify(array, null, 2), 'utf8');
console.log('Wrote', outputPath, '– 1 character:', character.name);
