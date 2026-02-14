/**
 * PDF Character Parser
 * Parses D&D character sheet PDFs and extracts character data
 */

import type { Character, Ruleset } from '@/types/character';
import { SKILL_NAMES } from '@/core/enums/constants';

/**
 * Parses text extracted from a PDF character sheet
 * @param pdfText - Raw text extracted from PDF
 * @returns Parsed Character object
 */
export function parsePDFCharacter(pdfText: string): Character {
  // Determine ruleset (5e or 2024) based on PDF content
  const ruleset: Ruleset = pdfText.includes('PHB-2024') || pdfText.includes('2024') ? '2024' : '5e';

  // Extract basic information - try multiple patterns
  let name = extractField(pdfText, /CHARACTER NAME\s+([A-Za-z\s]+)/i);
  if (!name) {
    // Try alternative pattern: look for name at start of document
    const nameMatch = pdfText.match(/^([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/m);
    name = nameMatch ? nameMatch[1] : 'Imported Character';
  }
  
  // Extract class and level - try multiple patterns
  let classLevel = pdfText.match(/CLASS\s*[&|]\s*LEVEL\s+([A-Za-z]+)\s+(\d+)/i);
  if (!classLevel) {
    classLevel = pdfText.match(/([A-Za-z]+)\s+(\d+)\s+CLASS/i);
  }
  if (!classLevel) {
    classLevel = pdfText.match(/([A-Za-z]+)\s+(\d+)/);
  }
  
  const className = classLevel?.[1]?.trim() || 'Unknown';
  const level = parseInt(classLevel?.[2] || '1', 10);
  
  // Extract species/race - try multiple patterns
  let species = extractField(pdfText, /SPECIES\s+([A-Za-z\s]+)/i);
  if (!species) {
    species = extractField(pdfText, /RACE\s+([A-Za-z\s]+)/i);
  }
  species = species || 'Unknown';
  
  // Extract background
  let background = extractField(pdfText, /BACKGROUND\s+([A-Za-z\s]+)/i);
  background = background || 'Unknown';
  
  // Extract alignment
  let alignment = extractField(pdfText, /ALIGNMENT\s+([A-Za-z\s]+)/i);
  alignment = alignment || 'Neutral';

  // Extract ability scores - try multiple patterns
  const abilities = extractAbilityScores(pdfText);
  
  // If abilities weren't found, try alternative format
  if (abilities.strength === 10 && abilities.dexterity === 10) {
    // Look for ability scores in table format
    const strAlt = extractNumber(pdfText, /STR\s+(\d+)\s+[+-]?\d+/i);
    const dexAlt = extractNumber(pdfText, /DEX\s+(\d+)\s+[+-]?\d+/i);
    const conAlt = extractNumber(pdfText, /CON\s+(\d+)\s+[+-]?\d+/i);
    const intAlt = extractNumber(pdfText, /INT\s+(\d+)\s+[+-]?\d+/i);
    const wisAlt = extractNumber(pdfText, /WIS\s+(\d+)\s+[+-]?\d+/i);
    const chaAlt = extractNumber(pdfText, /CHA\s+(\d+)\s+[+-]?\d+/i);
    
    if (strAlt) abilities.strength = strAlt;
    if (dexAlt) abilities.dexterity = dexAlt;
    if (conAlt) abilities.constitution = conAlt;
    if (intAlt) abilities.intelligence = intAlt;
    if (wisAlt) abilities.wisdom = wisAlt;
    if (chaAlt) abilities.charisma = chaAlt;
  }

  // Extract combat stats
  const hitPoints = extractHitPoints(pdfText);
  const armorClass = extractNumber(pdfText, /AC\s+(\d+)/i) || 10;
  const speed = extractNumber(pdfText, /SPEED\s+(\d+)/i) || 30;
  const proficiencyBonus = calculateProficiencyBonus(level);

  // Extract skills
  const skills = extractSkills(pdfText);

  // Extract saving throws
  const savingThrows = extractSavingThrows(pdfText, classLevel?.[1] || '');

  // Extract spellcasting information
  const spellcasting = extractSpellcasting(pdfText, abilities, proficiencyBonus);

  // Extract equipment
  const equipment = extractEquipment(pdfText);
  const weapons = extractWeapons(pdfText);
  const coins = extractCoins(pdfText);

  // Create character ID
  const id = `imported-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Build character object
  const character: Character = {
    id,
    name: name.trim(),
    class: className.trim(),
    level,
    species: species.trim(),
    background: background.trim(),
    alignment: alignment.trim(),
    experiencePoints: 0,
    ruleset,
    abilities,
    hitPoints,
    armorClass,
    initiative: abilities.dexterity ? Math.floor((abilities.dexterity - 10) / 2) : 0,
    speed,
    proficiencyBonus,
    hitDice: {
      type: getHitDiceType(className),
      current: level,
      max: level,
    },
    deathSaves: {
      successes: 0,
      failures: 0,
    },
    heroicInspiration: 0,
    skills,
    savingThrows,
    weapons,
    equipment,
    coins,
    spellcasting,
    classFeatures: [],
    speciesTraits: [],
    feats: [],
    proficiencies: {
      weapons: [],
      armor: [],
      tools: [],
      languages: extractLanguages(pdfText),
    },
    appearance: extractAppearance(pdfText),
  };

  return character;
}

/**
 * Extracts a field value from PDF text using regex
 */
function extractField(text: string, regex: RegExp): string | null {
  const match = text.match(regex);
  return match ? match[1]?.trim() || null : null;
}

/**
 * Extracts a number from PDF text using regex
 */
function extractNumber(text: string, regex: RegExp): number | null {
  const match = text.match(regex);
  return match ? parseInt(match[1] || '0', 10) : null;
}

/**
 * Extracts ability scores from PDF text
 */
function extractAbilityScores(text: string): Character['abilities'] {
  // Try to find ability scores in various formats
  const strMatch = text.match(/STR\s+(\d+)/i);
  const dexMatch = text.match(/DEX\s+(\d+)/i);
  const conMatch = text.match(/CON\s+(\d+)/i);
  const intMatch = text.match(/INT\s+(\d+)/i);
  const wisMatch = text.match(/WIS\s+(\d+)/i);
  const chaMatch = text.match(/CHA\s+(\d+)/i);

  return {
    strength: strMatch ? parseInt(strMatch[1], 10) : 10,
    dexterity: dexMatch ? parseInt(dexMatch[1], 10) : 10,
    constitution: conMatch ? parseInt(conMatch[1], 10) : 10,
    intelligence: intMatch ? parseInt(intMatch[1], 10) : 10,
    wisdom: wisMatch ? parseInt(wisMatch[1], 10) : 10,
    charisma: chaMatch ? parseInt(chaMatch[1], 10) : 10,
  };
}

/**
 * Extracts hit points from PDF text
 */
function extractHitPoints(text: string): Character['hitPoints'] {
  // Look for HP patterns like "HP 45/45" or "Hit Points: 45"
  const hpMatch = text.match(/HP\s+(\d+)\s*\/\s*(\d+)/i) || text.match(/Hit Points[:\s]+(\d+)/i);
  
  if (hpMatch) {
    return {
      current: parseInt(hpMatch[1] || hpMatch[2] || '0', 10),
      max: parseInt(hpMatch[2] || hpMatch[1] || '0', 10),
    };
  }

  return { current: 10, max: 10 };
}

/**
 * Extracts skills from PDF text
 */
function extractSkills(text: string): Character['skills'] {
  const skills: Character['skills'] = {};

  // Look for skill proficiency indicators
  // D&D Beyond uses checkboxes or proficiency markers
  for (const skillName of SKILL_NAMES) {
    // Look for skill name followed by proficiency indicators
    const skillRegex = new RegExp(`${skillName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*[✓☑☐●○]`, 'i');
    const match = text.match(skillRegex);
    
    if (match) {
      // Check if it's marked as proficient (has checkmark or filled circle)
      const isProficient = /[✓☑●]/.test(match[0]);
      const hasExpertise = text.includes(`${skillName}*`) || text.includes(`${skillName} (E)`);
      
      if (isProficient || hasExpertise) {
        skills[skillName] = {
          proficient: true,
          expertise: hasExpertise,
        };
      }
    }
  }

  return skills;
}

/**
 * Extracts saving throw proficiencies
 */
function extractSavingThrows(_text: string, className: string): Character['savingThrows'] {
  const savingThrows: Character['savingThrows'] = {
    strength: { proficient: false },
    dexterity: { proficient: false },
    constitution: { proficient: false },
    intelligence: { proficient: false },
    wisdom: { proficient: false },
    charisma: { proficient: false },
  };

  // Class-based saving throw proficiencies
  const classSavingThrows: Record<string, string[]> = {
    fighter: ['strength', 'constitution'],
    rogue: ['dexterity', 'intelligence'],
    wizard: ['intelligence', 'wisdom'],
    cleric: ['wisdom', 'charisma'],
    druid: ['intelligence', 'wisdom'],
    ranger: ['strength', 'dexterity'],
    paladin: ['wisdom', 'charisma'],
    barbarian: ['strength', 'constitution'],
    bard: ['dexterity', 'charisma'],
    sorcerer: ['constitution', 'charisma'],
    warlock: ['wisdom', 'charisma'],
    monk: ['strength', 'dexterity'],
  };

  const classKey = className.toLowerCase();
  if (classSavingThrows[classKey]) {
    for (const ability of classSavingThrows[classKey]) {
      savingThrows[ability] = { proficient: true };
    }
  }

  return savingThrows;
}

/**
 * Extracts spellcasting information
 */
function extractSpellcasting(
  text: string,
  abilities: Character['abilities'],
  proficiencyBonus: number
): Character['spellcasting'] | undefined {
  // Check if character has spellcasting
  if (!text.includes('SPELL') && !text.includes('SPELLCASTING')) {
    return undefined;
  }

  // Determine spellcasting ability based on class
  const spellAbilityMatch = text.match(/SPELLCASTING\s+ABILITY[:\s]+([A-Z]+)/i);
  let spellcastingAbility = 'WIS';
  
  if (spellAbilityMatch) {
    spellcastingAbility = spellAbilityMatch[1].substring(0, 3).toUpperCase();
  }

  // Extract spell slots
  const spellSlots: Record<number, { total: number; expended: number }> = {};
  
  // Look for spell slot patterns like "1st LEVEL 4 Slots" or "=== 1st LEVEL === 4 Slots OOO"
  for (let level = 1; level <= 9; level++) {
    // Pattern 1: "=== 1st LEVEL === 3 Slots OOO"
    const pattern1 = new RegExp(`===\\s+${level}(?:st|nd|rd|th)?\\s+LEVEL\\s+===\\s+(\\d+)\\s+Slots`, 'i');
    let match = text.match(pattern1);
    
    // Pattern 2: "1st LEVEL 4 Slots"
    if (!match) {
      const pattern2 = new RegExp(`${level}(?:st|nd|rd|th)?\\s+LEVEL[:\s]+(\\d+)\\s+Slots`, 'i');
      match = text.match(pattern2);
    }
    
    // Pattern 3: "Level 1: 4 slots"
    if (!match) {
      const pattern3 = new RegExp(`Level\\s+${level}[:\s]+(\\d+)\\s+slots?`, 'i');
      match = text.match(pattern3);
    }
    
    if (match) {
      const total = parseInt(match[1], 10);
      // Count expended slots (look for filled circles or X marks)
      const slotLine = text.match(new RegExp(`===\\s+${level}(?:st|nd|rd|th)?\\s+LEVEL[\\s\\S]{0,200}`, 'i'))?.[0] || '';
      const expended = (slotLine.match(/[●X]/g) || []).length;
      spellSlots[level] = { total, expended: Math.min(expended, total) };
    }
  }

  // If no slots found, try alternative pattern
  if (Object.keys(spellSlots).length === 0) {
    const altMatch = text.match(/(\d+)\s+Slots?\s+[O●X]+/i);
    if (altMatch) {
      const total = parseInt(altMatch[1], 10);
      const expended = (altMatch[0].match(/[●X]/g) || []).length;
      spellSlots[1] = { total, expended: Math.min(expended, total) };
    }
  }

  // Extract cantrips and spells
  const cantrips: Array<{ id: string; name: string; level: number; school: string; castingTime: string; range: string; components: string; duration: string; description: string }> = [];
  const spells: Array<{ id: string; name: string; level: number; school: string; castingTime: string; range: string; components: string; duration: string; description: string }> = [];

  // Look for spell lists - find lines with spell information
  // D&D Beyond format: "| Spell Name | Source | Save | Cast Time | Range | Comp | Duration |"
  const spellLines = text.split('\n').filter((line) => {
    const hasPipe = line.includes('|');
    const hasSpellIndicators = line.toLowerCase().includes('cantrip') || 
                               line.toLowerCase().includes('spell') ||
                               /^\s*[○●☐☑✓]/.test(line) ||
                               line.match(/[A-Z][a-z]+\s+\|\s+[A-Za-z]/); // Pattern: "SpellName | Source"
    return hasPipe && hasSpellIndicators && line.trim().length > 10;
  });

  for (const line of spellLines) {
    // Skip header rows
    if (line.match(/SPELL\s+NAME|PREF|SOURCE|SAVE/i)) continue;
    
    // Split by pipe and extract columns
    const columns = line.split('|').map((col) => col.trim()).filter((col) => col.length > 0);
    
    if (columns.length >= 2) {
      // First column is usually spell name (may have checkbox prefix)
      let spellName = columns[0].replace(/^[○●☐☑✓]\s*/, '').trim();
      
      // If first column is just a checkbox, try second column
      if (spellName.length < 2 && columns.length > 1) {
        spellName = columns[1].trim();
      }
      
      if (spellName && spellName.length > 2 && !spellName.match(/^(NAME|PREF|SPELL|Cantrip|Level)/i)) {
        // Determine if it's a cantrip (look for "0" or "Cantrip" in the line)
        const isCantrip = line.toLowerCase().includes('cantrip') || 
                         line.includes('| 0 |') ||
                         line.match(/\|\s*0\s*\|/);
        
        // Extract spell level
        let level = 0;
        if (!isCantrip) {
          // Look for level in columns or line
          const levelMatch = line.match(/\|\s*(\d+)\s*\|/) || line.match(/Level\s+(\d+)/i);
          level = levelMatch ? parseInt(levelMatch[1], 10) : 1;
        }
        
        // Extract casting time, range, components, duration from columns if available
        const castingTime = columns.find((col) => col.match(/\d+[A|BA|R]/i)) || '1 Action';
        const range = columns.find((col) => col.match(/\d+\s*ft/i)) || 'Self';
        const components = columns.find((col) => col.match(/[VSM]/i)) || 'V, S';
        const duration = columns.find((col) => col.match(/(Instant|Concentration|\d+)/i)) || 'Instantaneous';

        const spell = {
          id: `spell-${spellName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          name: spellName,
          level,
          school: 'Unknown',
          castingTime,
          range,
          components,
          duration,
          description: '',
        };

        if (isCantrip || level === 0) {
          cantrips.push(spell);
        } else {
          spells.push(spell);
        }
      }
    }
  }

  // Calculate spell save DC and attack bonus
  const abilityKey = spellcastingAbility.toLowerCase() as keyof typeof abilities;
  const abilityModifier = Math.floor((abilities[abilityKey] - 10) / 2);
  const saveDC = 8 + proficiencyBonus + abilityModifier;
  const attackBonus = proficiencyBonus + abilityModifier;

  if (Object.keys(spellSlots).length === 0 && cantrips.length === 0 && spells.length === 0) {
    return undefined;
  }

  return {
    ability: spellcastingAbility,
    saveDC,
    attackBonus,
    spellSlots,
    cantrips,
    spells,
  };
}

/**
 * Extracts equipment from PDF text
 */
function extractEquipment(text: string): Character['equipment'] {
  const equipment: Character['equipment'] = [];
  
  // Look for equipment section - try multiple patterns
  let equipmentMatch = text.match(/EQUIPMENT[\s\S]*?NAME[\s|]+QTY[\s|]+WEIGHT([\s\S]*?)(?:ATTUNED|MAGIC|$)/i);
  
  if (!equipmentMatch) {
    // Try alternative pattern without header
    equipmentMatch = text.match(/\|\s*NAME\s*\|\s*QTY\s*\|\s*WEIGHT([\s\S]*?)(?:ATTUNED|MAGIC|$)/i);
  }
  
  if (equipmentMatch) {
    const equipmentText = equipmentMatch[1];
    const lines = equipmentText.split('\n');
    
    for (const line of lines) {
      // Skip empty lines and headers
      if (!line.trim() || line.match(/^(NAME|QTY|WEIGHT|---)/i)) continue;
      
      // Parse equipment line: "| Item Name | 1 | 5 lb. |" or "Item Name | 1 | 5 lb."
      const columns = line.split('|').map((col) => col.trim()).filter((col) => col.length > 0);
      
      if (columns.length >= 2) {
        const itemName = columns[0].trim();
        const quantityStr = columns[1].trim();
        const quantity = parseInt(quantityStr, 10) || 1;
        
        // Skip if it's a header or invalid
        if (itemName && 
            !itemName.match(/^(NAME|QTY|WEIGHT|ATTUNED|MAGIC)$/i) &&
            itemName.length > 1 &&
            !isNaN(quantity)) {
          equipment.push({
            id: `item-${itemName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            name: itemName,
            quantity,
          });
        }
      }
    }
  }

  return equipment;
}

/**
 * Extracts weapons from PDF text
 */
function extractWeapons(text: string): Character['weapons'] {
  const weapons: Character['weapons'] = [];
  const foundWeapons = new Set<string>();
  
  // Common weapon patterns - check equipment section first
  const weaponNames = [
    'Sword', 'Axe', 'Mace', 'Dagger', 'Bow', 'Crossbow', 'Staff', 'Spear',
    'Sickle', 'Shortbow', 'Longbow', 'Rapier', 'Scimitar', 'Club', 'Quarterstaff',
    'Warhammer', 'Halberd', 'Glaive', 'Whip', 'Flail', 'Morningstar',
  ];

  // Look in equipment section for weapons
  const equipmentSection = text.match(/EQUIPMENT[\s\S]*?(?:ATTUNED|MAGIC|$)/i)?.[0] || text;
  
  for (const weaponName of weaponNames) {
    const regex = new RegExp(`\\b${weaponName}\\b`, 'i');
    const match = equipmentSection.match(regex);
    
    if (match && !foundWeapons.has(weaponName.toLowerCase())) {
      foundWeapons.add(weaponName.toLowerCase());
      
      // Try to extract damage from nearby text
      const weaponContext = text.substring(Math.max(0, match.index! - 50), match.index! + 200);
      const damageMatch = weaponContext.match(/(\d+d\d+(?:\s*\+\s*\d+)?)/i);
      const damage = damageMatch ? damageMatch[1] : getDefaultWeaponDamage(weaponName);
      
      weapons.push({
        id: `weapon-${weaponName.toLowerCase()}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        name: weaponName,
        type: weaponName.toLowerCase().includes('bow') || weaponName.toLowerCase().includes('crossbow') ? 'ranged' : 'melee',
        damage,
        damageType: getDefaultDamageType(weaponName),
      });
    }
  }

  return weapons;
}

/**
 * Gets default weapon damage based on weapon name
 */
function getDefaultWeaponDamage(weaponName: string): string {
  const weapon = weaponName.toLowerCase();
  if (weapon.includes('dagger')) return '1d4';
  if (weapon.includes('sickle')) return '1d4';
  if (weapon.includes('shortbow')) return '1d6';
  if (weapon.includes('staff') || weapon.includes('quarterstaff')) return '1d6';
  if (weapon.includes('sword') || weapon.includes('rapier')) return '1d8';
  return '1d6';
}

/**
 * Gets default damage type based on weapon name
 */
function getDefaultDamageType(weaponName: string): string {
  const weapon = weaponName.toLowerCase();
  if (weapon.includes('bow') || weapon.includes('crossbow')) return 'piercing';
  if (weapon.includes('axe') || weapon.includes('sword')) return 'slashing';
  if (weapon.includes('mace') || weapon.includes('club')) return 'bludgeoning';
  return 'slashing';
}

/**
 * Extracts coins from PDF text
 */
function extractCoins(text: string): Character['coins'] {
  // Look for coin patterns
  const cp = extractNumber(text, /(\d+)\s*CP/i) || 0;
  const sp = extractNumber(text, /(\d+)\s*SP/i) || 0;
  const ep = extractNumber(text, /(\d+)\s*EP/i) || 0;
  const gp = extractNumber(text, /(\d+)\s*GP/i) || 0;
  const pp = extractNumber(text, /(\d+)\s*PP/i) || 0;

  return { cp, sp, ep, gp, pp };
}

/**
 * Extracts languages from PDF text
 */
function extractLanguages(text: string): string[] {
  const languages: string[] = ['Common'];
  
  // Look for language mentions
  const languageMatch = text.match(/Languages?[:\s]+([A-Za-z,\s]+)/i);
  if (languageMatch) {
    const langList = languageMatch[1].split(',').map((l) => l.trim());
    languages.push(...langList.filter((l) => l && l !== 'Common'));
  }

  return languages;
}

/**
 * Extracts appearance information
 */
function extractAppearance(text: string): Character['appearance'] {
  const appearance: Character['appearance'] = {};

  const genderMatch = text.match(/GENDER\s+([A-Za-z]+)/i);
  if (genderMatch) appearance.gender = genderMatch[1].trim();

  const ageMatch = extractNumber(text, /AGE\s+(\d+)/i);
  if (ageMatch) appearance.age = ageMatch;

  const heightMatch = extractField(text, /HEIGHT\s+([\d'"]+)/i);
  if (heightMatch) appearance.height = heightMatch;

  const weightMatch = extractNumber(text, /WEIGHT\s+(\d+)/i);
  if (weightMatch) appearance.weight = weightMatch;

  const skinMatch = extractField(text, /SKIN\s+([A-Za-z\s-]+)/i);
  if (skinMatch) appearance.skin = skinMatch;

  const eyesMatch = extractField(text, /EYES\s+([A-Za-z\s-]+)/i);
  if (eyesMatch) appearance.eyes = eyesMatch;

  const hairMatch = extractField(text, /HAIR\s+([A-Za-z\s-]+)/i);
  if (hairMatch) appearance.hair = hairMatch;

  return appearance;
}

/**
 * Calculates proficiency bonus based on level
 */
function calculateProficiencyBonus(level: number): number {
  return Math.floor((level - 1) / 4) + 2;
}

/**
 * Gets hit dice type based on class
 */
function getHitDiceType(className: string): string {
  const classHitDice: Record<string, string> = {
    wizard: 'd6',
    sorcerer: 'd6',
    bard: 'd8',
    cleric: 'd8',
    druid: 'd8',
    rogue: 'd8',
    ranger: 'd10',
    paladin: 'd10',
    fighter: 'd10',
    barbarian: 'd12',
    monk: 'd8',
    warlock: 'd8',
  };

  const classKey = className.toLowerCase();
  return classHitDice[classKey] || 'd8';
}
