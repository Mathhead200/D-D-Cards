// Go to https://www.dndbeyond.com/spells
// Expand the spells you want. Copy functions into JS console. Run downloadSpells();

function download(filename, text) {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();

    URL.revokeObjectURL(url);
}

function extractSpells() {
	spells = [];
	for (let ele2 of document.querySelectorAll(".listing-rpgspell .more-info")) {
		let ele1 = ele2.previousElementSibling;
		info = {}
		info.name = ele1.querySelector(".spell-name .name a")?.innerHTML.trim();
		info.level = ele2.querySelector(".ddb-statblock-item-level .ddb-statblock-item-value")?.innerHTML.trim();
		info.castingTime = ele2.querySelector(".ddb-statblock-item-casting-time .ddb-statblock-item-value")?.innerHTML.trim();
		info.range = ele2.querySelector(".ddb-statblock-item-range-area .ddb-statblock-item-value")?.innerHTML.trim();
		info.components = ele2.querySelector(".ddb-statblock-item-components .ddb-statblock-item-value")?.innerHTML.trim();
		info.duration = ele2.querySelector(".ddb-statblock-item-duration .ddb-statblock-item-value")?.innerHTML.trim();
		info.school = ele2.querySelector(".ddb-statblock-item-school .ddb-statblock-item-value")?.innerHTML.trim();
		info.summary = null;
		info.description = ele2.querySelector(".more-info-body-description")?.innerHTML.trim();
		info.source = ele2.querySelector(".more-info-footer-source")?.innerHTML.trim();
		info.icon = null;
		info.dndbeyond = ele2.querySelector(".more-info-footer-details-button a")?.href;
		spells.push(info);
	}
	return spells;
}

function downloadSpells() {
	download("extracted-spells.json", JSON.stringify(extractSpells(), null, "\t"));
}


window.druid2014Cantrips = [
	{
		"name": "Shillelagh",
		"level": "Cantrip",
		"castingTime": "1 Bonus Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "1 Minute",
		"school": "Transmutation",
		"summary": "Transform your club or staff into a Shillelagh: <br> 1d8 + spellcasting ability magical damage.",
		"description": "<p>The wood of a club or quarterstaff you are holding is imbued with nature's power. For the duration, you can use your spellcasting ability instead of Strength for the attack and damage rolls of melee attacks using that weapon, and the weapon's damage die becomes a d8. The weapon also becomes magical, if it isn't already. The spell ends if you cast it again or if you let go of the weapon.</p>\n                \n                        <span class=\"components-blurb\">* - (mistletoe, a shamrock leaf, and a club or quarterstaff)</span>",
		"source": "Basic Rules (2014), , pg. 275",
		"icon": "img/Shillelagh-removebg.png",
		"dndbeyond": "https://www.dndbeyond.com/spells/2249-shillelagh"
	},
	{
		"name": "Spare the Dying",
		"level": "Cantrip",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Necromancy",
		"summary": null,
		"description": "<p>You touch a living creature that has 0 hit points. The creature becomes stable. This spell has no effect on undead or constructs.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2257-spare-the-dying"
	},
	{
		"name": "Message",
		"level": "Cantrip",
		"castingTime": "1 Action",
		"range": "120 ft.",
		"components": "<span class=\"component-asterisks\">S, M *</span>",
		"duration": "1 Round",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>You point toward a creature within range and whisper a message. The target (and only the target) hears the message and can reply in a whisper that only you can hear.</p>\n<p>You can cast this spell through solid objects if you are familiar with the target and know it is beyond the barrier. Magical silence; 1 foot of stone, metal, or wood; or a thin sheet of lead blocks the spell.</p>\n                \n                        <span class=\"components-blurb\">* - (a copper wire)</span>",
		"source": "Player’s Handbook",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2619034-message"
	}
];

window.druid2014FirstLevel = [
	{
		"name": "Absorb Elements",
		"level": "1st",
		"castingTime": "1 Reaction  *",
		"range": "Self",
		"components": "<span class=\"component-asterisks\">S</span>",
		"duration": "1 Round",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>The spell captures some of the incoming energy, lessening its effect on you and storing it for your next melee attack. You have resistance to the triggering damage type until the start of your next turn. Also, the first time you hit with a melee attack on your next turn, the target takes an extra 1d6 damage of the triggering type, and the spell ends.</p>\n<p><strong><em>At Higher Levels.</em></strong> When you cast this spell using a spell slot of 2nd level or higher, the extra damage increases by 1d6 for each slot level above 1st.</p>\n                \n                    <span class=\"casting-time-blurb\">* - which you take when you take acid, cold, fire, lightning, or thunder damage</span>",
		"source": "Elemental Evil Player's Companion",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2368-absorb-elements"
	},
	{
		"name": "Animal Friendship",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "24 Hours",
		"school": "Enchantment",
		"summary": null,
		"description": "<p>This spell lets you convince a beast that you mean it no harm. Choose a beast that you can see within range. It must see and hear you. If the beast's Intelligence is 4 or higher, the spell fails. Otherwise, the beast must succeed on a Wisdom saving throw or be <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#CharmedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/2-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">charmed</a> by you for the spell's duration. If you or one of your companions harms the target, the spell ends.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you can affect one additional beast for each slot level above 1st.</p>\n                \n                        <span class=\"components-blurb\">* - (a morsel of food)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/1993-animal-friendship"
	},
	{
		"name": "Beast Bond",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Divination",
		"summary": null,
		"description": "<p>You establish a telepathic link with one beast you touch that is friendly to you or charmed by you. The spell fails if the beast’s Intelligence is 4 or higher. Until the spell ends, the link is active while you and the beast are within line of sight of each other. Through the link, the beast can understand your telepathic messages to it, and it can telepathically communicate simple emotions and concepts back to you. While the link is active, the beast gains advantage on attack rolls against any creature within 5 feet of you that you can see.</p>\n                \n                        <span class=\"components-blurb\">* - (a bit of fur wrapped in a cloth)</span>",
		"source": "Elemental Evil Player's Companion",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2370-beast-bond"
	},
	{
		"name": "Charm Person",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "1 Hour",
		"school": "Enchantment",
		"summary": null,
		"description": "<p>You attempt to charm a humanoid you can see within range. It must make a Wisdom saving throw, and does so with advantage if you or your companions are fighting it. If it fails the saving throw, it is <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#CharmedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/2-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">charmed</a> by you until the spell ends or until you or your companions do anything harmful to it. The <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#CharmedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/2-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">charmed</a> creature regards you as a friendly acquaintance. When the spell ends, the creature knows it was <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#CharmedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/2-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">charmed</a> by you.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st. The creatures must be within 30 feet of each other when you target them.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2025-charm-person"
	},
	{
		"name": "Create or Destroy Water",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "30 ft.\n                        \n                                    <span class=\"aoe-size\">(30 ft. <i class=\"i-aoe-cube\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "Instantaneous",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>You either create or destroy water.</p>\n<p><strong>Create Water.</strong> You create up to 10 gallons of clean water within range in an open container. Alternatively, the water falls as rain in a 30-foot cube within range, extinguishing exposed flames in the area.</p>\n<p><strong>Destroy Water.</strong> You destroy up to 10 gallons of water in an open container within range. Alternatively, you destroy fog in a 30-foot cube within range.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you create or destroy 10 additional gallons of water, or the size of the cube increases by 5 feet, for each slot level above 1st.</p>\n                \n                        <span class=\"components-blurb\">* - (a drop of water if creating water or a few grains of sand if destroying it)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2053-create-or-destroy-water"
	},
	{
		"name": "Cure Wounds",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Evocation",
		"summary": null,
		"description": "<p>A creature you touch regains a number of hit points equal to 1d8 + your spellcasting ability modifier. This spell has no effect on undead or constructs.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 2nd level or higher, the healing increases by 1d8 for each slot level above 1st.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2056-cure-wounds"
	},
	{
		"name": "Detect Magic",
		"level": "1st",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "Self\n                        \n                                    <span class=\"aoe-size\">(30 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Divination",
		"summary": null,
		"description": "<p>For the duration, you sense the presence of magic within 30 feet of you. If you sense magic in this way, you can use your action to see a faint aura around any visible creature or object in the area that bears magic, and you learn its school of magic, if any.</p>\n<p>The spell can penetrate most barriers, but it is blocked by 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood or dirt.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2065-detect-magic"
	},
	{
		"name": "Detect Poison and Disease",
		"level": "1st",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "Self\n                        \n                                    <span class=\"aoe-size\">(30 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Divination",
		"summary": null,
		"description": "<p>For the duration, you can sense the presence and location of poisons, poisonous creatures, and diseases within 30 feet of you. You also identify the kind of poison, poisonous creature, or disease in each case.</p>\n<p>The spell can penetrate most barriers, but it is blocked by 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood or dirt.</p>\n                \n                        <span class=\"components-blurb\">* - (a yew leaf)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2066-detect-poison-and-disease"
	},
	{
		"name": "Earth Tremor",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "10 ft.",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Evocation",
		"summary": null,
		"description": "<p class=\"Core-Styles_Core-Body\">You cause a tremor in the ground within range. Each creature other than you in that area must make a Dexterity saving throw. On a failed save, a creature takes 1d6 bludgeoning damage and is knocked <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#ProneCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/12-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">prone</a>. If the ground in that area is loose earth or stone, it becomes difficult terrain until cleared, with each 5-foot-diameter portion requiring at least 1 minute to clear by hand.</p>\n<p class=\"Core-Styles_Core-Body\"><span class=\"Serif-Character-Style_Inline-Subhead-Serif\"><strong>At Higher Levels.</strong>&nbsp;</span>When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d6 for each slot level above 1st.</p>\n<p class=\"s19\"><span class=\"p\">&nbsp;</span></p>",
		"source": "Elemental Evil Player's Companion",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2378-earth-tremor"
	},
	{
		"name": "Entangle",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "90 ft.\n                        \n                                    <span class=\"aoe-size\">(20 ft. <i class=\"i-aoe-square\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Conjuration",
		"summary": null,
		"description": "<p>Grasping weeds and vines sprout from the ground in a 20-foot square starting from a point within range. For the duration, these plants turn the ground in the area into difficult terrain.</p>\n<p>A creature in the area when you cast the spell must succeed on a Strength saving throw or be <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#RestrainedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/13-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">restrained</a> by the entangling plants until the spell ends. A creature <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#RestrainedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/13-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">restrained</a> by the plants can use its action to make a Strength check against your spell save DC. On a success, it frees itself.</p>\n<p>When the spell ends, the conjured plants wilt away.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2085-entangle"
	},
	{
		"name": "Faerie Fire",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "60 ft.\n                        \n                                    <span class=\"aoe-size\">(20 ft. <i class=\"i-aoe-cube\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Evocation",
		"summary": null,
		"description": "<p>Each object in a 20-foot cube within range is outlined in blue, green, or violet light (your choice). Any creature in the area when the spell is cast is also outlined in light if it fails a Dexterity saving throw. For the duration, objects and affected creatures shed dim light in a 10-foot radius.</p>\n<p>Any attack roll against an affected creature or object has advantage if the attacker can see it, and the affected creature or object can't benefit from being <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#InvisibleCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/8-tooltip?disable-webm=1&amp;disable-webm=1\">invisible</a>.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2091-faerie-fire"
	},
	{
		"name": "Fog Cloud",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "120 ft.\n                        \n                                    <span class=\"aoe-size\">(20 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Hour",
		"school": "Conjuration",
		"summary": null,
		"description": "<p>You create a 20-foot-radius sphere of fog centered on a point within range. The sphere spreads around corners, and its area is heavily obscured. It lasts for the duration or until a wind of moderate or greater speed (at least 10 miles per hour) disperses it.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the radius of the fog increases by 20 feet for each slot level above 1st.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2112-fog-cloud"
	},
	{
		"name": "Goodberry",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "Instantaneous",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>Up to ten berries appear in your hand and are infused with magic for the duration. A creature can use its action to eat one berry. Eating a berry restores 1 hit point, and the berry provides enough nourishment to sustain a creature for one day.</p>\n<p>The berries lose their potency if they have not been consumed within 24 hours of the casting of this spell.</p>\n                \n                        <span class=\"components-blurb\">* - (a sprig of mistletoe)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2126-goodberry"
	},
	{
		"name": "Healing Word",
		"level": "1st",
		"castingTime": "1 Bonus Action",
		"range": "60 ft.",
		"components": "<span class=\"component-asterisks\">V</span>",
		"duration": "Instantaneous",
		"school": "Evocation",
		"summary": null,
		"description": "<p>A creature of your choice that you can see within range regains hit points equal to 1d4 + your spellcasting ability modifier. This spell has no effect on undead or constructs.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 2nd level or higher, the healing increases by 1d4 for each slot level above 1st.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2140-healing-word"
	},
	{
		"name": "Ice Knife",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "60 ft.\n                        \n                                    <span class=\"aoe-size\">(5 ft. <i class=\"i-aoe-sphere\"></i> *)</span>",
		"components": "<span class=\"component-asterisks\">S, M *</span>",
		"duration": "Instantaneous",
		"school": "Conjuration",
		"summary": null,
		"description": "<p class=\"Core-Styles_Core-Body\">You create a shard of ice and fling it at one creature within range. Make a ranged spell attack against the target. On a hit, the target takes 1d10 piercing damage. Hit or miss, the shard then explodes. The target and each creature within 5 feet of it must succeed on a Dexterity saving throw or take 2d6 cold damage.</p>\n<p class=\"Core-Styles_Core-Body\"><span class=\"Serif-Character-Style_Inline-Subhead-Serif\"><strong>At Higher Levels.</strong>&nbsp;</span>When you cast this spell using a spell slot of 2nd level or higher, the cold damage increases by 1d6 for each slot level above 1st.</p>\n                \n                        <span class=\"components-blurb\">* - (a drop of water or a piece of ice)</span>",
		"source": "Elemental Evil Player's Companion",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2384-ice-knife"
	},
	{
		"name": "Jump",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "1 Minute",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>You touch a creature. The creature's jump distance is tripled until the spell ends.</p>\n                \n                        <span class=\"components-blurb\">* - (a grasshopper's hind leg)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2161-jump"
	},
	{
		"name": "Longstrider",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "1 Hour",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>You touch a creature. The target’s speed increases by 10 feet until the spell ends.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st.</p>\n                \n                        <span class=\"components-blurb\">* - (a pinch of dirt)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2171-longstrider"
	},
	{
		"name": "Protection from Evil and Good",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>Until the spell ends, one willing creature you touch is protected against creatures that are Aberrations, Celestials, Elementals, Fey, Fiends, or Undead. The protection grants several benefits. Creatures of those types have Disadvantage on attack rolls against the target. The target also can’t be <a class=\"tooltip-hover rule-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#Possession\" data-tooltip-href=\"//www.dndbeyond.com/rules-glossary/92-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">possessed</a> by or gain the <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#CharmedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/2-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">Charmed</a> or <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#FrightenedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/5-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">Frightened</a> conditions from them. If the target is already possessed, Charmed, or Frightened by such a creature, the target has Advantage on any new saving throw against the relevant effect.</p>\n                \n                        <span class=\"components-blurb\">* - (a flask of Holy Water worth 25+ GP, which the spell consumes)</span>",
		"source": "Player’s Handbook",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2618912-protection-from-evil-and-good"
	},
	{
		"name": "Purify Food and Drink",
		"level": "1st",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "10 ft.\n                        \n                                    <span class=\"aoe-size\">(5 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>All nonmagical food and drink within a 5-foot-radius sphere centered on a point of your choice within range is purified and rendered free of poison and disease.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2223-purify-food-and-drink"
	},
	{
		"name": "Snare",
		"summary": null,
		"icon": null
	},
	{
		"name": "Speak with Animals",
		"level": "1st",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "Self",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "10 Minutes",
		"school": "Divination",
		"summary": null,
		"description": "<p>You gain the ability to comprehend and verbally communicate with beasts for the duration. The knowledge and awareness of many beasts is limited by their intelligence, but at minimum, beasts can give you information about nearby locations and monsters, including whatever they can perceive or have perceived within the past day. You might be able to persuade a beast to perform a small favor for you, at the GM's discretion.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2258-speak-with-animals"
	},
	{
		"name": "Thunderwave",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "Self\n                        \n                                    <span class=\"aoe-size\">(15 ft. <i class=\"i-aoe-cube\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Evocation",
		"summary": null,
		"description": "<p>A wave of thunderous force sweeps out from you. Each creature in a 15-foot cube originating from you must make a Constitution saving throw. On a failed save, a creature takes 2d8 thunder damage and is pushed 10 feet away from you. On a successful save, the creature takes half as much damage and isn't pushed.</p>\n<p>In addition, unsecured objects that are completely within the area of effect are automatically pushed 10 feet away from you by the spell's effect, and the spell emits a thunderous boom audible out to 300 feet.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d8 for each slot level above 1st.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2278-thunderwave"
	}
];

window.druid2014SecondLevel = [
	{
		"name": "Aid",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "8 Hours",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>Choose up to three creatures within range. Each target’s Hit Point maximum and current Hit Points increase by 5 for the duration.</p>\n<p><strong><em>Using a Higher-Level Spell Slot.</em></strong> Each target’s Hit Points increase by 5 for each spell slot level above 2.</p>\n                \n                        <span class=\"components-blurb\">* - (a strip of white cloth)</span>",
		"source": "Player’s Handbook",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2618845-aid"
	},
	{
		"name": "Air Bubble",
		"summary": null,
		"icon": null
	},
	{
		"name": "Animal Messenger",
		"level": "2nd",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "24 Hours",
		"school": "Enchantment",
		"summary": null,
		"description": "<p>By means of this spell, you use an animal to deliver a message. Choose a Tiny beast you can see within range, such as a squirrel, a blue jay, or a bat. You specify a location, which you must have visited, and a recipient who matches a general description, such as \"a man or woman dressed in the uniform of the town guard\" or \"a red-haired dwarf wearing a pointed hat.\" You also speak a message of up to twenty-five words. The target beast travels for the duration of the spell toward the specified location, covering about 50 miles per 24 hours for a flying messenger, or 25 miles for other animals.</p>\n<p>When the messenger arrives, it delivers your message to the creature that you described, replicating the sound of your voice. The messenger speaks only to a creature matching the description you gave. If the messenger doesn't reach its destination before the spell ends, the message is lost, and the beast makes its way back to where you cast this spell.</p>\n<p><strong>At Higher Levels.</strong> If you cast this spell using a spell slot of 3rd level or higher, the duration of the spell increases by 48 hours for each slot level above 2nd.</p>\n                \n                        <span class=\"components-blurb\">* - (a morsel of food)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/1994-animal-messenger"
	},
	{
		"name": "Augury",
		"level": "2nd",
		"castingTime": "1 Minute \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "Self",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "Instantaneous",
		"school": "Divination",
		"summary": null,
		"description": "<p>You receive an omen from an otherworldly entity about the results of a course of action that you plan to take within the next 30 minutes. The DM chooses the omen from the Omens table.</p>\n<table class=\"table-compendium table--left-all\" style=\"--sb-table-row-bg-hover: #b3d3df; --sb-table-row-bg-dark: #d7e8ee; --sb-table-row-bg-light: #f1f7f9; --dark-sb-table-row-bg-light: #5e7982; --dark-sb-table-row-bg-dark: #5c7f8c; --dark-sb-table-row-bg-hover: #78a2b0\"><caption>Omens</caption>\n<thead>\n<tr>\n<th>Omen</th>\n<th>For Results That Will Be...</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Weal</td>\n<td>Good</td>\n</tr>\n<tr>\n<td>Woe</td>\n<td>Bad</td>\n</tr>\n<tr>\n<td>Weal and woe</td>\n<td>Good and bad</td>\n</tr>\n<tr>\n<td>Indifference</td>\n<td>Neither good nor bad</td>\n</tr>\n</tbody>\n</table>\n<p>The spell doesn’t account for circumstances, such as other spells, that might change the results.</p>\n<p>If you cast the spell more than once before finishing a Long Rest, there is a cumulative 25 percent chance for each casting after the first that you get no answer.</p>\n                \n                        <span class=\"components-blurb\">* - (specially marked sticks, bones, cards, or other divinatory tokens worth 25+ GP)</span>",
		"source": "Player’s Handbook",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2618882-augury"
	},
	{
		"name": "Barkskin",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Hour",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>You touch a willing creature. Until the spell ends, the target's skin has a rough, bark-like appearance, and the target's AC can't be less than 16, regardless of what kind of armor it is wearing.</p>\n                \n                        <span class=\"components-blurb\">* - (a handful of oak bark)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2011-barkskin"
	},
	{
		"name": "Beast Sense",
		"summary": null,
		"icon": null
	},
	{
		"name": "Continual Flame",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "Until Dispelled",
		"school": "Evocation",
		"summary": null,
		"description": "<p>A flame springs from an object that you touch. The effect casts <a class=\"tooltip-hover rule-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#BrightLight\" data-tooltip-href=\"//www.dndbeyond.com/rules-glossary/21-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">Bright Light</a> in a 20-foot radius and <a class=\"tooltip-hover rule-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#DimLight\" data-tooltip-href=\"//www.dndbeyond.com/rules-glossary/52-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">Dim Light</a> for an additional 20 feet. It looks like a regular flame, but it creates no heat and consumes no fuel. The flame can be covered or hidden but not smothered or quenched.</p>\n                \n                        <span class=\"components-blurb\">* - (ruby dust worth 50+ GP, which the spell consumes)</span>",
		"source": "Player’s Handbook",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2619065-continual-flame"
	},
	{
		"name": "Darkvision",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "8 Hours",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>You touch a willing creature to grant it the ability to see in the dark. For the duration, that creature has <a class=\"tooltip-hover sense-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#Darkvision\" data-tooltip-href=\"//www.dndbeyond.com/senses/2-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">darkvision</a> out to a range of 60 feet.</p>\n                \n                        <span class=\"components-blurb\">* - (either a pinch of dried carrot or an agate)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2059-darkvision"
	},
	{
		"name": "Dust Devil",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "60 ft.\n                        \n                                    <span class=\"aoe-size\">(5 ft. <i class=\"i-aoe-cube\"></i> *)</span>",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Conjuration",
		"summary": null,
		"description": "<p>Choose an unoccupied 5-foot cube of air that you can see within range. An elemental force that resembles a dust devil appears in the cube and lasts for the spell’s duration.</p>\n<p>Any creature that ends its turn within 5 feet of the dust devil must make a Strength saving throw. On a failed save, the creature takes 1d8 bludgeoning damage and is pushed 10 feet away. On a successful save, the creature takes half as much damage and isn’t pushed.</p>\n<p>As a bonus action, you can move the dust devil up to 30 feet in any direction. If the dust devil moves over sand, dust, loose dirt, or small gravel, it sucks up the material and forms a 10-foot-radius cloud of debris around itself that lasts until the start of your next turn. The cloud heavily obscures its area.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d8 for each slot level above 2nd.</p>\n                \n                        <span class=\"components-blurb\">* - (a pinch of dust)</span>",
		"source": "Elemental Evil Player's Companion",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2376-dust-devil"
	},
	{
		"name": "Earthbind",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "300 ft.",
		"components": "<span class=\"component-asterisks\">V</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>Choose one creature you can see within range. Yellow strips of magical energy loop around the creature. The target must succeed on a Strength saving throw, or its flying speed (if any) is reduced to 0 feet for the spell’s duration. An airborne creature affected by this spell safely descends at 60 feet per round until it reaches the ground or the spell ends.</p>",
		"source": "Elemental Evil Player's Companion",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2377-earthbind"
	},
	{
		"name": "Enhance Ability",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Hour",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>You touch a creature and bestow upon it a magical enhancement. Choose one of the following effects; the target gains that effect until the spell ends.</p>\n<p><strong>Bear's Endurance.</strong> The target has advantage on Constitution checks. It also gains 2d6 temporary hit points, which are lost when the spell ends.</p>\n<p><strong>Bull's Strength.</strong> The target has advantage on Strength checks, and his or her carrying capacity doubles.</p>\n<p><strong>Cat's Grace.</strong> The target has advantage on Dexterity checks. It also doesn't take damage from falling 20 feet or less if it isn't <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#IncapacitatedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/7-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">incapacitated</a>.</p>\n<p><strong>Eagle's Splendor.</strong> The target has advantage on Charisma checks.</p>\n<p><strong>Fox's Cunning.</strong> The target has advantage on Intelligence checks.</p>\n<p><strong>Owl's Wisdom.</strong> The target has advantage on Wisdom checks.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, you can target one additional creature for each slot level above 2nd.</p>\n                \n                        <span class=\"components-blurb\">* - (fur or a feather from a beast)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2083-enhance-ability"
	},
	{
		"name": "Enlarge/Reduce",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>For the duration, the spell enlarges or reduces a creature or an object you can see within range (see the chosen effect below). A targeted object must be neither worn nor carried. If the target is an unwilling creature, it can make a Constitution saving throw. On a successful save, the spell has no effect.</p>\n<p>Everything that a targeted creature is wearing and carrying changes size with it. Any item it drops returns to normal size at once. A thrown weapon or piece of ammunition returns to normal size immediately after it hits or misses a target.</p>\n<p><strong><em>Enlarge.</em></strong> The target’s size increases by one category—from Medium to Large, for example. The target also has Advantage on Strength checks and Strength saving throws. The target’s attacks with its enlarged weapons or Unarmed Strikes deal an extra 1d4 damage on a hit.</p>\n<p><strong><em>Reduce.</em></strong> The target’s size decreases by one category—from Medium to Small, for example. The target also has Disadvantage on Strength checks and Strength saving throws. The target’s attacks with its reduced weapons or Unarmed Strikes deal 1d4 less damage on a hit (this can’t reduce the damage below 1).</p>\n                \n                        <span class=\"components-blurb\">* - (a pinch of powdered iron)</span>",
		"source": "Player’s Handbook",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2619170-enlarge-reduce"
	},
	{
		"name": "Find Traps",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "120 ft.",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Divination",
		"summary": null,
		"description": "<p>You sense the presence of any trap within range that is within line of sight. A trap, for the purpose of this spell, includes anything that would inflict a sudden or unexpected effect you consider harmful or undesirable, which was specifically intended as such by its creator. Thus, the spell would sense an area affected by the <a class=\"tooltip-hover spell-tooltip\" href=\"/spells/1991-alarm\" data-tooltip-href=\"//www.dndbeyond.com/spells/1991-tooltip?disable-webm=1&amp;disable-webm=1\">alarm</a> spell, a <a class=\"tooltip-hover spell-tooltip\" href=\"/spells/2125-glyph-of-warding\" data-tooltip-href=\"//www.dndbeyond.com/spells/2125-tooltip?disable-webm=1&amp;disable-webm=1\">glyph of warding</a>, or a mechanical pit trap, but it would not reveal a natural weakness in the floor, an unstable ceiling, or a hidden sinkhole.</p>\n<p>This spell merely reveals that a trap is present. You don't learn the location of each trap, but you do learn the general nature of the danger posed by a trap you sense.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2100-find-traps"
	},
	{
		"name": "Flame Blade",
		"level": "2nd",
		"castingTime": "1 Bonus Action",
		"range": "Self",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Evocation",
		"summary": null,
		"description": "<p>You evoke a fiery blade in your free hand. The blade is similar in size and shape to a scimitar, and it lasts for the duration. If you let go of the blade, it disappears, but you can evoke the blade again as a bonus action.</p>\n<p>You can use your action to make a melee spell attack with the fiery blade. On a hit, the target takes 3d6 fire damage.</p>\n<p>The flaming blade sheds bright light in a 10-foot radius and dim light for an additional 10 feet.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d6 for every two slot levels above 2nd.</p>\n                \n                        <span class=\"components-blurb\">* - (leaf of sumac)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2106-flame-blade"
	},
	{
		"name": "Flaming Sphere",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "60 ft.\n                        \n                                    <span class=\"aoe-size\">(5 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Conjuration",
		"summary": null,
		"description": "<p>A 5-foot-diameter sphere of fire appears in an unoccupied space of your choice within range and lasts for the duration. Any creature that ends its turn within 5 feet of the sphere must make a Dexterity saving throw. The creature takes 2d6 fire damage on a failed save, or half as much damage on a successful one.</p>\n<p>As a bonus action, you can move the sphere up to 30 feet. If you ram the sphere into a creature, that creature must make the saving throw against the sphere's damage, and the sphere stops moving this turn.</p>\n<p>When you move the sphere, you can direct it over barriers up to 5 feet tall and jump it across pits up to 10 feet wide. The sphere ignites flammable objects not being worn or carried, and it sheds bright light in a 20-foot radius and dim light for an additional 20 feet.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d6 for each slot level above 2nd.</p>\n                \n                        <span class=\"components-blurb\">* - (a bit of tallow, a pinch of brimstone, and a dusting of powdered iron)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2108-flaming-sphere"
	},
	{
		"name": "Gust of Wind",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Self",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Evocation",
		"summary": null,
		"description": "<p>A line of strong wind 60 feet long and 10 feet wide blasts from you in a direction you choose for the spell's duration. Each creature that starts its turn in the line must succeed on a Strength saving throw or be pushed 15 feet away from you in a direction following the line.</p>\n<p>Any creature in the line must spend 2 feet of movement for every 1 foot it moves when moving closer to you.</p>\n<p>The gust disperses gas or vapor, and it extinguishes candles, torches, and similar unprotected flames in the area. It causes protected flames, such as those of lanterns, to dance wildly and has a 50 percent chance to extinguish them.</p>\n<p>As a bonus action on each of your turns before the spell ends, you can change the direction in which the line blasts from you.</p>\n                \n                        <span class=\"components-blurb\">* - (a legume seed)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2134-gust-of-wind"
	},
	{
		"name": "Healing Spirit",
		"summary": null,
		"icon": null
	},
	{
		"name": "Heat Metal",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "60 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>Choose a manufactured metal object, such as a metal weapon or a suit of heavy or medium metal armor, that you can see within range. You cause the object to glow red-hot. Any creature in physical contact with the object takes 2d8 fire damage when you cast the spell. Until the spell ends, you can use a bonus action on each of your subsequent turns to cause this damage again.</p>\n<p>If a creature is holding or wearing the object and takes the damage from it, the creature must succeed on a Constitution saving throw or drop the object if it can. If it doesn’t drop the object, it has disadvantage on attack rolls and ability checks until the start of your next turn.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d8 for each slot level above 2nd.</p>\n                \n                        <span class=\"components-blurb\">* - (a piece of iron and a flame)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2141-heat-metal"
	},
	{
		"name": "Hold Person",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "60 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Enchantment",
		"summary": null,
		"description": "<p>Choose a humanoid that you can see within range. The target must succeed on a Wisdom saving throw or be <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#ParalyzedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/9-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">paralyzed</a> for the duration. At the end of each of its turns, the target can make another Wisdom saving throw. On a success, the spell ends on the target.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, you can target one additional humanoid for each slot level above 2nd. The humanoids must be within 30 feet of each other when you target them.</p>\n                \n                        <span class=\"components-blurb\">* - (a small, straight piece of iron)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2147-hold-person"
	},
	{
		"name": "Lesser Restoration",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>You touch a creature and can end either one disease or one condition afflicting it. The condition can be <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#BlindedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/1-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">blinded</a>, <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#DeafenedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/3-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">deafened</a>, <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#ParalyzedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/9-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">paralyzed</a>, or <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#PoisonedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/11-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">poisoned</a>.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2164-lesser-restoration"
	},
	{
		"name": "Locate Animals or Plants",
		"level": "2nd",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "Self",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "Instantaneous",
		"school": "Divination",
		"summary": null,
		"description": "<p>Describe or name a specific kind of beast or plant. Concentrating on the voice of nature in your surroundings, you learn the direction and distance to the closest creature or plant of that kind within 5 miles, if any are present.</p>\n                \n                        <span class=\"components-blurb\">* - (a bit of fur from a bloodhound)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2168-locate-animals-or-plants"
	},
	{
		"name": "Locate Object",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Self",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Divination",
		"summary": null,
		"description": "<p>Describe or name an object that is familiar to you. You sense the direction to the object's location, as long as that object is within 1,000 feet of you. If the object is in motion, you know the direction of its movement.</p>\n<p>The spell can locate a specific object known to you, as long as you have seen it up close--within 30 feet--at least once. Alternatively, the spell can locate the nearest object of a particular kind, such as a certain kind of apparel, jewelry, furniture, tool, or weapon.</p>\n<p>This spell can't locate an object if any thickness of lead, even a thin sheet, blocks a direct path between you and the object.</p>\n                \n                        <span class=\"components-blurb\">* - (a forked twig)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2170-locate-object"
	},
	{
		"name": "Moonbeam",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "120 ft.\n                        \n                                    <span class=\"aoe-size\">(5 ft. <i class=\"i-aoe-cylinder\"></i> *)</span>",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Evocation",
		"summary": null,
		"description": "<p>A silvery beam of pale light shines down in a 5-foot-radius, 40-foot-high cylinder centered on a point within range. Until the spell ends, dim light fills the cylinder.</p>\n<p>When a creature enters the spell’s area for the first time on a turn or starts its turn there, it is engulfed in ghostly flames that cause searing pain, and it must make a Constitution saving throw. It takes 2d10 radiant damage on a failed save, or half as much damage on a successful one.</p>\n<p>A shapechanger makes its saving throw with disadvantage. If it fails, it also instantly reverts to its original form and can’t assume a different form until it leaves the spell’s light.</p>\n<p>On each of your turns after you cast this spell, you can use an action to move the beam up to 60 feet in any direction.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d10 for each slot level above 2nd.</p>\n                \n                        <span class=\"components-blurb\">* - (several seeds of any moonseed plant and a piece of opalescent feldspar)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2197-moonbeam"
	},
	{
		"name": "Pass without Trace",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Self",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Hour",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>A veil of shadows and silence radiates from you, masking you and your companions from detection. For the duration, each creature you choose within 30 feet of you (including you) has a +10 bonus to Dexterity (<a class=\"tooltip-hover skill-tooltip\" href=\"/sources/dnd/free-rules/playing-the-game#Skills\" data-tooltip-href=\"//www.dndbeyond.com/skills/5-tooltip?disable-webm=1\">Stealth</a>) checks and can't be tracked except by magical means. A creature that receives this bonus leaves behind no tracks or other traces of its passage.</p>\n                \n                        <span class=\"components-blurb\">* - (ashes from a burned leaf of mistletoe and a sprig of spruce)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2201-pass-without-trace"
	},
	{
		"name": "Protection from Poison",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "1 Hour",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>You touch a creature. If it is <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#PoisonedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/11-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">poisoned</a>, you neutralize the poison. If more than one poison afflicts the target, you neutralize one poison that you know is present, or you neutralize one at random.</p>\n<p>For the duration, the target has advantage on saving throws against being <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#PoisonedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/11-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">poisoned</a>, and it has resistance to poison damage.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2222-protection-from-poison"
	},
	{
		"name": "Skywrite",
		"level": "2nd",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "Sight",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Hour",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>You cause up to ten words to form in a part of the sky you can see. The words appear to be made of cloud and remain in place for the spell’s duration. The words dissipate when the spell ends. A strong wind can disperse the clouds and end the spell early.</p>",
		"source": "Elemental Evil Player's Companion",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2398-skywrite"
	},
	{
		"name": "Spike Growth",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "150 ft.\n                        \n                                    <span class=\"aoe-size\">(20 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>The ground in a 20-foot radius centered on a point within range twists and sprouts hard spikes and thorns. The area becomes <a class=\"tooltip-hover rule-tooltip\" href=\"https://www.dndbeyond.com/sources/basic-rules/adventuring#DifficultTerrain\" data-tooltip-href=\"//www.dndbeyond.com/rules/86-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">difficult terrain</a> for the duration. When a creature moves into or within the area, it takes 2d4 piercing damage for every 5 feet it travels.</p>\n<p>The transformation of the ground is camouflaged to look natural. Any creature that can't see the area at the time the spell is cast must make a Wisdom (<a class=\"tooltip-hover skill-tooltip\" href=\"/sources/dnd/free-rules/playing-the-game#Skills\" data-tooltip-href=\"//www.dndbeyond.com/skills/14-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">Perception</a>) check against your spell save DC to recognize the terrain as hazardous before entering it.</p>\n                \n                        <span class=\"components-blurb\">* - (seven sharp thorns or seven small twigs, each sharpened to a point)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2262-spike-growth"
	},
	{
		"name": "Spike Growth",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "150 ft.\n                        \n                                    <span class=\"aoe-size\">(20 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>The ground in a 20-foot-radius <a class=\"tooltip-hover rule-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#SphereAreaofEffect\" data-tooltip-href=\"//www.dndbeyond.com/rules-glossary/109-tooltip?disable-webm=1&amp;disable-webm=1\">Sphere</a> centered on a point within range sprouts hard spikes and thorns. The area becomes <a class=\"tooltip-hover rule-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#DifficultTerrain\" data-tooltip-href=\"//www.dndbeyond.com/rules-glossary/50-tooltip?disable-webm=1&amp;disable-webm=1\">Difficult Terrain</a> for the duration. When a creature moves into or within the area, it takes 2d4 Piercing damage for every 5 feet it travels.</p>\n<p>The transformation of the ground is camouflaged to look natural. Any creature that can’t see the area when the spell is cast must take a <a class=\"tooltip-hover action-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#SearchAction\" data-tooltip-href=\"//www.dndbeyond.com/actions/10-tooltip?disable-webm=1&amp;disable-webm=1\">Search</a> action and succeed on a Wisdom (<a class=\"tooltip-hover skill-tooltip\" href=\"/sources/dnd/free-rules/playing-the-game#Skills\" data-tooltip-href=\"//www.dndbeyond.com/skills/14-tooltip?disable-webm=1&amp;disable-webm=1\">Perception</a> or <a class=\"tooltip-hover skill-tooltip\" href=\"/sources/dnd/free-rules/playing-the-game#Skills\" data-tooltip-href=\"//www.dndbeyond.com/skills/15-tooltip?disable-webm=1&amp;disable-webm=1\">Survival</a>) check against your spell save DC to recognize the terrain as hazardous before entering it.</p>\n                \n                        <span class=\"components-blurb\">* - (seven thorns)</span>",
		"source": "Player’s Handbook",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2619075-spike-growth"
	},
	{
		"name": "Summon Beast",
		"summary": null,
		"icon": null
	},
	{
		"name": "Warding Wind",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Self\n                        \n                                    <span class=\"aoe-size\">(10 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Evocation",
		"summary": null,
		"description": "<p>A strong wind (20 miles per hour) blows around you in a 10-foot radius and moves with you, remaining centered on you. The wind lasts for the spell’s duration.</p>\n<p>The wind has the following effects:</p>\n<ul>\n<li>It deafens you and other creatures in its area.</li>\n<li>It extinguishes unprotected flames in its area that are torch-sized or smaller.</li>\n<li>It hedges out vapor, gas, and fog that can be dispersed by strong wind.</li>\n<li>The area is difficult terrain for creatures other than you.</li>\n<li>The attack rolls of ranged weapon attacks have disadvantage if the attacks pass in or out of the wind.</li>\n</ul>",
		"source": "Elemental Evil Player's Companion",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2407-warding-wind"
	},
	{
		"name": "Wither and Bloom",
		"summary": null,
		"icon": null
	}
];

window.cleric2014Cantrips = [
	{
		"name": "Guidance",
		"level": "Cantrip",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Divination",
		"summary": null,
		"description": "<p>You touch one willing creature. Once before the spell ends, the target can roll a d4 and add the number rolled to one ability check of its choice. It can roll the die before or after making the ability check. The spell then ends.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2132-guidance"
	},
	{
		"name": "Thaumaturgy",
		"level": "Cantrip",
		"castingTime": "1 Action",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V</span>",
		"duration": "1 Minute",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>You manifest a minor wonder, a sign of supernatural power, within range. You create one of the following magical effects within range:</p>\n<ul>\n<li>Your voice booms up to three times as loud as normal for 1 minute.</li>\n<li>You cause flames to flicker, brighten, dim, or change color for 1 minute.</li>\n<li>You cause harmless tremors in the ground for 1 minute.</li>\n<li>You create an instantaneous sound that originates from a point of your choice within range, such as a rumble of thunder, the cry of a raven, or ominous whispers.</li>\n<li>You instantaneously cause an unlocked door or window to fly open or slam shut.</li>\n<li>You alter the appearance of your eyes for 1 minute.</li>\n</ul>\n<p><br>If you cast this spell multiple times, you can have up to three of its 1-minute effects active at a time, and you can dismiss such an effect as an action.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2277-thaumaturgy"
	},
	{
		"name": "Toll the Dead",
		"summary": null,
		"icon": null
	}
];

window.cleric2014FirstLevel = [
	{
		"name": "Bane",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Enchantment",
		"summary": null,
		"description": "<p>Up to three creatures of your choice that you can see within range must make Charisma saving throws. Whenever a target that fails this saving throw makes an attack roll or a saving throw before the spell ends, the target must roll a d4 and subtract the number rolled from the attack roll or saving throw.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st.</p>\n                \n                        <span class=\"components-blurb\">* - (a drop of blood)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2009-bane"
	},
	{
		"name": "Bless",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Enchantment",
		"summary": null,
		"description": "<p>You bless up to three creatures of your choice within range. Whenever a target makes an attack roll or a saving throw before the spell ends, the target can roll a d4 and add the number rolled to the attack roll or saving throw.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st.</p>\n                \n                        <span class=\"components-blurb\">* - (a sprinkling of holy water)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2016-bless"
	},
	{
		"name": "Ceremony",
		"summary": null,
		"icon": null
	},
	{
		"name": "Command",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "60 ft.",
		"components": "<span class=\"component-asterisks\">V</span>",
		"duration": "1 Round",
		"school": "Enchantment",
		"summary": null,
		"description": "<p>You speak a one-word command to a creature you can see within range. The target must succeed on a Wisdom saving throw or follow the command on its next turn. The spell has no effect if the target is undead, if it doesn't understand your language, or if your command is directly harmful to it.</p>\n<p>Some typical commands and their effects follow. You might issue a command other than one described here. If you do so, the DM determines how the target behaves. If the target can't follow your command, the spell ends.</p>\n<p><em><strong>Approach.</strong></em> The target moves toward you by the shortest and most direct route, ending its turn if it moves within 5 feet of you.</p>\n<p><em><strong>Drop.</strong></em> The target drops whatever it is holding and then ends its turn.</p>\n<p><em><strong>Flee.</strong></em> The target spends its turn moving away from you by the fastest available means.</p>\n<p><em><strong>Grovel.</strong></em> The target falls <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#ProneCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/12-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">prone</a> and then ends its turn.</p>\n<p><em><strong>Halt.</strong></em> The target doesn't move and takes no actions. A flying creature stays aloft, provided that it is able to do so. If it must move to stay aloft, it flies the minimum distance needed to remain in the air.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 2nd level or higher, you can affect one additional creature for each slot level above 1st. The creatures must be within 30 feet of each other when you target them.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2032-command"
	},
	{
		"name": "Create or Destroy Water",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "30 ft.\n                        \n                                    <span class=\"aoe-size\">(30 ft. <i class=\"i-aoe-cube\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "Instantaneous",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>You either create or destroy water.</p>\n<p><strong>Create Water.</strong> You create up to 10 gallons of clean water within range in an open container. Alternatively, the water falls as rain in a 30-foot cube within range, extinguishing exposed flames in the area.</p>\n<p><strong>Destroy Water.</strong> You destroy up to 10 gallons of water in an open container within range. Alternatively, you destroy fog in a 30-foot cube within range.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you create or destroy 10 additional gallons of water, or the size of the cube increases by 5 feet, for each slot level above 1st.</p>\n                \n                        <span class=\"components-blurb\">* - (a drop of water if creating water or a few grains of sand if destroying it)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2053-create-or-destroy-water"
	},
	{
		"name": "Cure Wounds",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Evocation",
		"summary": null,
		"description": "<p>A creature you touch regains a number of hit points equal to 1d8 + your spellcasting ability modifier. This spell has no effect on undead or constructs.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 2nd level or higher, the healing increases by 1d8 for each slot level above 1st.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2056-cure-wounds"
	},
	{
		"name": "Detect Evil and Good",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "Self\n                        \n                                    <span class=\"aoe-size\">(30 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Divination",
		"summary": null,
		"description": "<p>For the duration, you know if there is an aberration, celestial, elemental, fey, fiend, or undead within 30 feet of you, as well as where the creature is located. Similarly, you know if there is a place or object within 30 feet of you that has been magically consecrated or desecrated.</p>\n<p>The spell can penetrate most barriers, but it is blocked by 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood or dirt.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2064-detect-evil-and-good"
	},
	{
		"name": "Detect Magic",
		"level": "1st",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "Self\n                        \n                                    <span class=\"aoe-size\">(30 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Divination",
		"summary": null,
		"description": "<p>For the duration, you sense the presence of magic within 30 feet of you. If you sense magic in this way, you can use your action to see a faint aura around any visible creature or object in the area that bears magic, and you learn its school of magic, if any.</p>\n<p>The spell can penetrate most barriers, but it is blocked by 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood or dirt.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2065-detect-magic"
	},
	{
		"name": "Detect Poison and Disease",
		"level": "1st",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "Self\n                        \n                                    <span class=\"aoe-size\">(30 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Divination",
		"summary": null,
		"description": "<p>For the duration, you can sense the presence and location of poisons, poisonous creatures, and diseases within 30 feet of you. You also identify the kind of poison, poisonous creature, or disease in each case.</p>\n<p>The spell can penetrate most barriers, but it is blocked by 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood or dirt.</p>\n                \n                        <span class=\"components-blurb\">* - (a yew leaf)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2066-detect-poison-and-disease"
	},
	{
		"name": "Guiding Bolt",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "120 ft.",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "1 Round",
		"school": "Evocation",
		"summary": null,
		"description": "<p>A flash of light streaks toward a creature of your choice within range. Make a ranged spell attack against the target. On a hit, the target takes 4d6 radiant damage, and the next attack roll made against this target before the end of your next turn has advantage, thanks to the mystical dim light glittering on the target until then.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d6 for each slot level above 1st.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2133-guiding-bolt"
	},
	{
		"name": "Healing Word",
		"level": "1st",
		"castingTime": "1 Bonus Action",
		"range": "60 ft.",
		"components": "<span class=\"component-asterisks\">V</span>",
		"duration": "Instantaneous",
		"school": "Evocation",
		"summary": null,
		"description": "<p>A creature of your choice that you can see within range regains hit points equal to 1d4 + your spellcasting ability modifier. This spell has no effect on undead or constructs.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 2nd level or higher, the healing increases by 1d4 for each slot level above 1st.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2140-healing-word"
	},
	{
		"name": "Inflict Wounds",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Necromancy",
		"summary": null,
		"description": "<p>Make a melee spell attack against a creature you can reach. On a hit, the target takes 3d10 necrotic damage.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d10 for each slot level above 1st.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2156-inflict-wounds"
	},
	{
		"name": "Protection from Evil and Good",
		"level": "1st",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>Until the spell ends, one willing creature you touch is protected against certain types of creatures: aberrations, celestials, elementals, fey, fiends, and undead.</p>\n<p>The protection grants several benefits. Creatures of those types have disadvantage on attack rolls against the target. The target also can't be <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#CharmedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/2-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">charmed</a>, <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#FrightenedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/5-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">frightened</a>, or possessed by them. If the target is already <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#CharmedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/2-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">charmed</a>, <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#FrightenedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/5-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">frightened</a>, or possessed by such a creature, the target has advantage on any new saving throw against the relevant effect.</p>\n                \n                        <span class=\"components-blurb\">* - (holy water or powdered silver and iron, which the spell consumes)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2221-protection-from-evil-and-good"
	},
	{
		"name": "Purify Food and Drink",
		"level": "1st",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "10 ft.\n                        \n                                    <span class=\"aoe-size\">(5 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>All nonmagical food and drink within a 5-foot-radius sphere centered on a point of your choice within range is purified and rendered free of poison and disease.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2223-purify-food-and-drink"
	},
	{
		"name": "Sanctuary",
		"level": "1st",
		"castingTime": "1 Bonus Action",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "1 Minute",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>You ward a creature within range against attack. Until the spell ends, any creature who targets the warded creature with an attack or a harmful spell must first make a Wisdom saving throw. On a failed save, the creature must choose a new target or lose the attack or spell. This spell doesn't protect the warded creature from area effects, such as the explosion of a <a class=\"tooltip-hover spell-tooltip\" href=\"/spells/2102-fireball\" data-tooltip-href=\"//www.dndbeyond.com/spells/2102-tooltip?disable-webm=1&amp;disable-webm=1\">fireball</a>.</p>\n<p>If the warded creature makes an attack, casts a spell that affects an enemy, or deals damage to another creature, this spell ends.</p>\n                \n                        <span class=\"components-blurb\">* - (a small silver mirror)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2237-sanctuary"
	},
	{
		"name": "Shield of Faith",
		"level": "1st",
		"castingTime": "1 Bonus Action",
		"range": "60 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>A shimmering field appears and surrounds a creature of your choice within range, granting it a +2 bonus to AC for the duration.</p>\n                \n                        <span class=\"components-blurb\">* - (a small parchment with a bit of holy text written on it)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2248-shield-of-faith"
	},
	{
		"name": "Wardaway",
		"summary": null,
		"icon": null
	}
];

window.cleric2014SecondLevel = [
	{
		"name": "Aid",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "8 Hours",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>Your spell bolsters your allies with toughness and resolve. Choose up to three creatures within range. Each target's hit point maximum and current hit points increase by 5 for the duration.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 3rd level or higher, a target's hit points increase by an additional 5 for each slot level above 2nd.</p>\n                \n                        <span class=\"components-blurb\">* - (a tiny strip of white cloth)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/1990-aid"
	},
	{
		"name": "Augury",
		"level": "2nd",
		"castingTime": "1 Minute \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "Self",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "Instantaneous",
		"school": "Divination",
		"summary": null,
		"description": "<p>By casting gem-inlaid sticks, rolling dragon bones, laying out ornate cards, or employing some other divining tool, you receive an omen from an otherworldly entity about the results of a specific course of action that you plan to take within the next 30 minutes. The DM chooses from the following possible omens:</p>\n<ul>\n<li><strong>Weal</strong>, for good results</li>\n<li><strong>Woe</strong>, for bad results</li>\n<li><strong>Weal and woe</strong>, for both good and bad results</li>\n<li><strong>Nothing</strong>, for results that aren't especially good or bad</li>\n</ul>\n<p><br>The spell doesn't take into account any possible circumstances that might change the outcome, such as the casting of additional spells or the loss or gain of a companion.</p>\n<p>If you cast the spell two or more times before completing your next long rest, there is a cumulative 25 percent chance for each casting after the first that you get a random reading. The DM makes this roll in secret.</p>\n                \n                        <span class=\"components-blurb\">* - (specially marked sticks, bones, or similar tokens worth at least 25 gp)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2007-augury"
	},
	{
		"name": "Blindness/Deafness",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V</span>",
		"duration": "1 Minute",
		"school": "Necromancy",
		"summary": null,
		"description": "<p>You can blind or deafen a foe. Choose one creature that you can see within range to make a Constitution saving throw. If it fails, the target is either <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#BlindedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/1-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">blinded</a> or <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#DeafenedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/3-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">deafened</a> (your choice) for the duration. At the end of each of its turns, the target can make a Constitution saving throw. On a success, the spell ends.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, you can target one additional creature for each slot level above 2nd.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2018-blindness-deafness"
	},
	{
		"name": "Borrowed Knowledge",
		"summary": null,
		"icon": null
	},
	{
		"name": "Calm Emotions",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "60 ft.\n                        \n                                    <span class=\"aoe-size\">(20 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Enchantment",
		"summary": null,
		"description": "<p>You attempt to suppress strong emotions in a group of people. Each humanoid in a 20-foot-radius sphere centered on a point you choose within range must make a Charisma saving throw; a creature can choose to fail this saving throw if it wishes. If a creature fails its saving throw, choose one of the following two effects.</p>\n<p>You can suppress any effect causing a target to be <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#CharmedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/2-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">charmed</a> or <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#FrightenedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/5-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">frightened</a>. When this spell ends, any suppressed effect resumes, provided that its duration has not expired in the meantime.</p>\n<p>Alternatively, you can make a target indifferent about creatures of your choice that it is hostile toward. This indifference ends if the target is attacked or harmed by a spell or if it witnesses any of its friends being harmed. When the spell ends, the creature becomes hostile again, unless the DM rules otherwise.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2023-calm-emotions"
	},
	{
		"name": "Continual Flame",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "Until Dispelled",
		"school": "Evocation",
		"summary": null,
		"description": "<p>A flame, equivalent in brightness to a torch, springs forth from an object that you touch. The effect looks like a regular flame, but it creates no heat and doesn't use oxygen. A <strong>continual flame</strong> can be covered or hidden but not smothered or quenched.</p>\n                \n                        <span class=\"components-blurb\">* - (ruby dust worth 50 gp, which the spell consumes)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2048-continual-flame"
	},
	{
		"name": "Deryan's Helpful Homunculi",
		"summary": null,
		"icon": null
	},
	{
		"name": "Enhance Ability",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Hour",
		"school": "Transmutation",
		"summary": null,
		"description": "<p>You touch a creature and bestow upon it a magical enhancement. Choose one of the following effects; the target gains that effect until the spell ends.</p>\n<p><strong>Bear's Endurance.</strong> The target has advantage on Constitution checks. It also gains 2d6 temporary hit points, which are lost when the spell ends.</p>\n<p><strong>Bull's Strength.</strong> The target has advantage on Strength checks, and his or her carrying capacity doubles.</p>\n<p><strong>Cat's Grace.</strong> The target has advantage on Dexterity checks. It also doesn't take damage from falling 20 feet or less if it isn't <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#IncapacitatedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/7-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">incapacitated</a>.</p>\n<p><strong>Eagle's Splendor.</strong> The target has advantage on Charisma checks.</p>\n<p><strong>Fox's Cunning.</strong> The target has advantage on Intelligence checks.</p>\n<p><strong>Owl's Wisdom.</strong> The target has advantage on Wisdom checks.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, you can target one additional creature for each slot level above 2nd.</p>\n                \n                        <span class=\"components-blurb\">* - (fur or a feather from a beast)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2083-enhance-ability"
	},
	{
		"name": "Find Traps",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "120 ft.",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Divination",
		"summary": null,
		"description": "<p>You sense the presence of any trap within range that is within line of sight. A trap, for the purpose of this spell, includes anything that would inflict a sudden or unexpected effect you consider harmful or undesirable, which was specifically intended as such by its creator. Thus, the spell would sense an area affected by the <a class=\"tooltip-hover spell-tooltip\" href=\"/spells/1991-alarm\" data-tooltip-href=\"//www.dndbeyond.com/spells/1991-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">alarm</a> spell, a <a class=\"tooltip-hover spell-tooltip\" href=\"/spells/2125-glyph-of-warding\" data-tooltip-href=\"//www.dndbeyond.com/spells/2125-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">glyph of warding</a>, or a mechanical pit trap, but it would not reveal a natural weakness in the floor, an unstable ceiling, or a hidden sinkhole.</p>\n<p>This spell merely reveals that a trap is present. You don't learn the location of each trap, but you do learn the general nature of the danger posed by a trap you sense.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2100-find-traps"
	},
	{
		"name": "Gentle Repose",
		"level": "2nd",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "10 Days",
		"school": "Necromancy",
		"summary": null,
		"description": "<p>You touch a corpse or other remains. For the duration, the target is protected from decay and can't become undead.</p>\n<p>The spell also effectively extends the time limit on raising the target from the dead, since days spent under the influence of this spell don't count against the time limit of spells such as <a class=\"tooltip-hover spell-tooltip\" href=\"/spells/2224-raise-dead\" data-tooltip-href=\"//www.dndbeyond.com/spells/2224-tooltip?disable-webm=1&amp;disable-webm=1\">raise dead</a>.</p>\n                \n                        <span class=\"components-blurb\">* - (a pinch of salt and one copper piece placed on each of the corpse's eyes, which must remain there for the duration)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2121-gentle-repose"
	},
	{
		"name": "Hold Person",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "60 ft.",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         1 Minute",
		"school": "Enchantment",
		"summary": null,
		"description": "<p>Choose a humanoid that you can see within range. The target must succeed on a Wisdom saving throw or be <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#ParalyzedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/9-tooltip?disable-webm=1\">paralyzed</a> for the duration. At the end of each of its turns, the target can make another Wisdom saving throw. On a success, the spell ends on the target.</p>\n<p><strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, you can target one additional humanoid for each slot level above 2nd. The humanoids must be within 30 feet of each other when you target them.</p>\n                \n                        <span class=\"components-blurb\">* - (a small, straight piece of iron)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2147-hold-person"
	},
	{
		"name": "Lesser Restoration",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "Instantaneous",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>You touch a creature and can end either one disease or one condition afflicting it. The condition can be <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#BlindedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/1-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">blinded</a>, <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#DeafenedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/3-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">deafened</a>, <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#ParalyzedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/9-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">paralyzed</a>, or <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#PoisonedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/11-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">poisoned</a>.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2164-lesser-restoration"
	},
	{
		"name": "Locate Object",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Self",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Divination",
		"summary": null,
		"description": "<p>Describe or name an object that is familiar to you. You sense the direction to the object's location, as long as that object is within 1,000 feet of you. If the object is in motion, you know the direction of its movement.</p>\n<p>The spell can locate a specific object known to you, as long as you have seen it up close--within 30 feet--at least once. Alternatively, the spell can locate the nearest object of a particular kind, such as a certain kind of apparel, jewelry, furniture, tool, or weapon.</p>\n<p>This spell can't locate an object if any thickness of lead, even a thin sheet, blocks a direct path between you and the object.</p>\n                \n                        <span class=\"components-blurb\">* - (a forked twig)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2170-locate-object"
	},
	{
		"name": "Prayer of Healing",
		"level": "2nd",
		"castingTime": "10 Minutes",
		"range": "30 ft.",
		"components": "<span class=\"component-asterisks\">V</span>",
		"duration": "Instantaneous",
		"school": "Evocation",
		"summary": null,
		"description": "<p>Up to six creatures of your choice that you can see within range each regain hit points equal to 2d8 + your spellcasting ability modifier. This spell has no effect on undead or constructs.</p>\n<p><strong>At Higher Levels.&nbsp;</strong>When you cast this spell using a spell slot of 3rd level or higher, the healing increases by 1d8 for each slot level above 2nd.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2212-prayer-of-healing"
	},
	{
		"name": "Protection from Poison",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "1 Hour",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>You touch a creature. If it is <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#PoisonedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/11-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">poisoned</a>, you neutralize the poison. If more than one poison afflicts the target, you neutralize one poison that you know is present, or you neutralize one at random.</p>\n<p>For the duration, the target has advantage on saving throws against being <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#PoisonedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/11-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">poisoned</a>, and it has resistance to poison damage.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2222-protection-from-poison"
	},
	{
		"name": "Silence",
		"level": "2nd",
		"castingTime": "1 Action \n                        \n                            <i class=\"i-ritual\">Ritual</i>",
		"range": "120 ft.\n                        \n                                    <span class=\"aoe-size\">(20 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "<i class=\"i-concentration\">Concentration</i>\n                         10 Minutes",
		"school": "Illusion",
		"summary": null,
		"description": "<p>For the duration, no sound can be created within or pass through a 20-foot-radius sphere centered on a point you choose within range. Any creature or object entirely inside the sphere is immune to thunder damage, and creatures are <a class=\"tooltip-hover condition-tooltip\" href=\"/sources/dnd/free-rules/rules-glossary#DeafenedCondition\" data-tooltip-href=\"//www.dndbeyond.com/conditions/3-tooltip?disable-webm=1&amp;disable-webm=1&amp;disable-webm=1&amp;disable-webm=1\">deafened</a> while entirely inside it. Casting a spell that includes a verbal component is impossible there.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2251-silence"
	},
	{
		"name": "Spiritual Weapon",
		"level": "2nd",
		"castingTime": "1 Bonus Action",
		"range": "60 ft.",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "1 Minute",
		"school": "Evocation",
		"summary": null,
		"description": "<p>You create a floating, spectral weapon within range that lasts for the duration or until you cast this spell again. When you cast the spell, you can make a melee spell attack against a creature within 5 feet of the weapon. On a hit, the target takes force damage equal to 1d8 + your spellcasting ability modifier.</p>\n<p>As a bonus action on your turn, you can move the weapon up to 20 feet and repeat the attack against a creature within 5 feet of it.</p>\n<p>The weapon can take whatever form you choose. Clerics of deities who are associated with a particular weapon (as St. Cuthbert is known for his mace and Thor for his hammer) make this spell's effect resemble that weapon.</p>\n<p><em><strong>At Higher Levels.</strong></em> When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d8 for every two slot levels above 2nd.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2263-spiritual-weapon"
	},
	{
		"name": "Warding Bond",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "Touch",
		"components": "<span class=\"component-asterisks\">V, S, M *</span>",
		"duration": "1 Hour",
		"school": "Abjuration",
		"summary": null,
		"description": "<p>This spell wards a willing creature you touch and creates a mystic connection between you and the target until the spell ends. While the target is within 60 feet of you, it gains a +1 bonus to AC and saving throws, and it has resistance to all damage. Also, each time it takes damage, you take the same amount of damage.</p>\n<p>The spell ends if you drop to 0 hit points or if you and the target become separated by more than 60 feet. It also ends if the spell is cast again on either of the connected creatures. You can also dismiss the spell as an action.</p>\n                \n                        <span class=\"components-blurb\">* - (a pair of platinum rings worth at least 50 gp each, which you and the target must wear for the duration)</span>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2296-warding-bond"
	},
	{
		"name": "Zone of Truth",
		"level": "2nd",
		"castingTime": "1 Action",
		"range": "60 ft.\n                        \n                                    <span class=\"aoe-size\">(15 ft. <i class=\"i-aoe-sphere\"></i>)</span>",
		"components": "<span class=\"component-asterisks\">V, S</span>",
		"duration": "10 Minutes",
		"school": "Enchantment",
		"summary": null,
		"description": "<p>You create a magical zone that guards against deception in a 15-foot-radius sphere centered on a point of your choice within range. Until the spell ends, a creature that enters the spell's area for the first time on a turn or starts its turn there must make a Charisma saving throw. On a failed save, a creature can't speak a deliberate lie while in the radius. You know whether each creature succeeds or fails on its saving throw.</p>\n<p>An affected creature is aware of the spell and can thus avoid answering questions to which it would normally respond with a lie. Such a creature can be evasive in its answers as long as it remains within the boundaries of the truth.</p>",
		"source": "Basic Rules (2014)",
		"icon": null,
		"dndbeyond": "https://www.dndbeyond.com/spells/2305-zone-of-truth"
	}
];

window.spells = [
	...window.druid2014Cantrips,
	...window.druid2014FirstLevel,
	...window.druid2014SecondLevel,
	...window.cleric2014Cantrips,
	...window.cleric2014FirstLevel,
	...window.cleric2014SecondLevel
];

// Remove duplicates (some spells appear in multiple classes' spell lists)
for (let i = window.spells.length - 1; i >= 0; i--)
	for (let j = window.spells.length - 1; j > i; j--)
		if (window.spells[i].dndbeyond === window.spells[j].dndbeyond)
			window.spells.splice(j, 1);
