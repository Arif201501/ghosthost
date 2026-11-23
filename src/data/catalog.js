// ── GhostHost local knowledge base ──────────────────────────────────────────
// Everything here is curated local data. No external API, no API key, no
// network call is needed for any recommendation in the app.

export const SPOOK_LEVELS = [
  { id: 1, label: 'Cute & Cozy', emoji: '🎃', desc: 'Pumpkins, candy, family-friendly' },
  { id: 2, label: 'Spooky Fun', emoji: '👻', desc: 'Ghosts, cobwebs, light scares' },
  { id: 3, label: 'Properly Haunted', emoji: '🧟', desc: 'Zombies, fog, jump scares' },
  { id: 4, label: 'Nightmare Fuel', emoji: '😱', desc: 'Full horror house, 18+ only' },
]

export const THEMES = [
  { id: 'haunted-mansion', name: 'Haunted Mansion', emoji: '🏚️', vibe: 'classic' },
  { id: 'witch-coven', name: "Witch's Coven", emoji: '🧙', vibe: 'mystic' },
  { id: 'zombie-apocalypse', name: 'Zombie Apocalypse', emoji: '🧟', vibe: 'gore' },
  { id: 'vampire-ball', name: 'Vampire Ball', emoji: '🧛', vibe: 'elegant' },
  { id: 'mad-science', name: 'Mad Science Lab', emoji: '🧪', vibe: 'weird' },
  { id: 'graveyard-picnic', name: 'Graveyard Picnic', emoji: '🪦', vibe: 'quirky' },
  { id: 'pumpkin-patch', name: 'Pumpkin Patch Party', emoji: '🎃', vibe: 'cozy' },
  { id: 'ghost-ship', name: 'Ghost Ship', emoji: '🚢', vibe: 'adventure' },
]

export const COSTUMES = [
  { id: 'c1', name: 'Classic Ghost', emoji: '👻', vibe: 'classic', difficulty: 1, cost: 5, group: false, scare: 1, tip: 'White sheet + black sunglasses. Zero effort, maximum charm.' },
  { id: 'c2', name: 'Pumpkin King', emoji: '🎃', vibe: 'cozy', difficulty: 2, cost: 18, group: false, scare: 1, tip: 'Orange hoodie, green felt stem, jack-o-lantern face paint.' },
  { id: 'c3', name: 'Witch of the Woods', emoji: '🧙', vibe: 'mystic', difficulty: 2, cost: 25, group: false, scare: 2, tip: 'Thrifted black dress + pointed hat + a broom from the garden.' },
  { id: 'c4', name: 'Vampire Aristocrat', emoji: '🧛', vibe: 'elegant', difficulty: 3, cost: 40, group: false, scare: 2, tip: 'Cape, slicked hair, fake fangs. Speak in a Transylvanian accent all night.' },
  { id: 'c5', name: 'Zombie Survivor', emoji: '🧟', vibe: 'gore', difficulty: 2, cost: 12, group: false, scare: 3, tip: 'Rip an old shirt, add fake blood and dirt. Walk slowly everywhere.' },
  { id: 'c6', name: 'Mad Scientist', emoji: '🧪', vibe: 'weird', difficulty: 2, cost: 22, group: false, scare: 1, tip: 'Lab coat, wild wig, test tubes of green jelly. Cackle at your own jokes.' },
  { id: 'c7', name: 'Headless Horseman', emoji: '🎃', vibe: 'classic', difficulty: 4, cost: 55, group: false, scare: 4, tip: 'Carry a jack-o-lantern under your arm. Advanced: hidden-head illusion.' },
  { id: 'c8', name: 'Skeleton Dancer', emoji: '💀', vibe: 'classic', difficulty: 2, cost: 20, group: false, scare: 2, tip: 'Black bodysuit + glow-in-the-dark skeleton paint. Dance all night.' },
  { id: 'c9', name: 'Ghost Pirate Crew', emoji: '🏴‍☠️', vibe: 'adventure', difficulty: 3, cost: 30, group: true, scare: 2, tip: 'Group costume: torn striped shirts, eye patches, a cardboard ship.' },
  { id: 'c10', name: 'Coven of Three', emoji: '🔮', vibe: 'mystic', difficulty: 3, cost: 28, group: true, scare: 2, tip: 'Matching hats in three colours. One carries the spellbook, one the cauldron.' },
  { id: 'c11', name: 'Zombie Horde', emoji: '🧟‍♂️', vibe: 'gore', difficulty: 1, cost: 8, group: true, scare: 3, tip: 'Easiest group costume ever: everyone ruins an old outfit together.' },
  { id: 'c12', name: 'Pumpkin Patch Family', emoji: '🎃', vibe: 'cozy', difficulty: 1, cost: 15, group: true, scare: 1, tip: 'One big pumpkin, two little pumpkins, one very grumpy scarecrow.' },
  { id: 'c13', name: 'Grim Reaper', emoji: '💀', vibe: 'classic', difficulty: 2, cost: 35, group: false, scare: 4, tip: 'Black robe + scythe (pool noodle + cardboard). Speak only in whispers.' },
  { id: 'c14', name: 'Swamp Creature', emoji: '🐸', vibe: 'weird', difficulty: 4, cost: 45, group: false, scare: 3, tip: 'Green face paint, moss, pondweed. Best near the fog machine.' },
  { id: 'c15', name: 'Vampire Court', emoji: '🦇', vibe: 'elegant', difficulty: 4, cost: 60, group: true, scare: 2, tip: 'Group: one count, one countess, two loyal bats. Velvet capes required.' },
  { id: 'c16', name: 'Haunted Doll', emoji: '🎎', vibe: 'classic', difficulty: 3, cost: 26, group: false, scare: 4, tip: 'Cracked-porcelain makeup, stiff movements, head tilts. Deeply unsettling.' },
  { id: 'c17', name: 'Ghostbusters Team', emoji: '👻', vibe: 'adventure', difficulty: 3, cost: 38, group: true, scare: 1, tip: 'Khaki coveralls + cardboard proton packs. Who you gonna call?' },
  { id: 'c18', name: 'Scarecrow', emoji: '🌾', vibe: 'cozy', difficulty: 2, cost: 16, group: false, scare: 1, tip: 'Plaid shirt, straw hat, straw sticking out of the sleeves.' },
  { id: 'c19', name: 'Plague Doctor', emoji: '🐦', vibe: 'mystic', difficulty: 3, cost: 42, group: false, scare: 4, tip: 'Beaked mask + black cloak. Carry a lantern and offer "cures".' },
  { id: 'c20', name: 'Mummy', emoji: '🧻', vibe: 'classic', difficulty: 1, cost: 10, group: false, scare: 2, tip: 'Toilet paper + patience. Or gauze bandages for the deluxe version.' },
  { id: 'c21', name: 'Werewolf', emoji: '🐺', vibe: 'gore', difficulty: 3, cost: 32, group: false, scare: 3, tip: 'Torn flannel, fake fur, fangs. Howl at the moon at 9pm sharp.' },
  { id: 'c22', name: 'Graveyard Gardener', emoji: '🪦', vibe: 'quirky', difficulty: 2, cost: 14, group: false, scare: 1, tip: 'Overalls, a tiny tombstone prop, and a watering can full of "blood".' },
  { id: 'c23', name: 'Spider Queen', emoji: '🕷️', vibe: 'mystic', difficulty: 4, cost: 48, group: false, scare: 3, tip: 'Black gown + extra arms made from tights stuffed with newspaper.' },
  { id: 'c24', name: 'Candy Corn Kid', emoji: '🍬', vibe: 'cozy', difficulty: 1, cost: 9, group: false, scare: 1, tip: 'Yellow, orange and white layers. Sweetest costume in the graveyard.' },
]

export const MENU = [
  { id: 'm1', name: "Mummy Dogs", emoji: '🌭', type: 'snack', costPer: 1.2, difficulty: 1, veg: false, vegan: false, gf: false, scare: 1, desc: 'Hot dogs wrapped in pastry bandages with mustard eyes.' },
  { id: 'm2', name: 'Pumpkin Soup Cauldron', emoji: '🎃', type: 'main', costPer: 2.5, difficulty: 2, veg: true, vegan: true, gf: true, scare: 1, desc: 'Creamy spiced pumpkin soup served from a black cauldron.' },
  { id: 'm3', name: 'Witch Finger Cookies', emoji: '🍪', type: 'dessert', costPer: 0.8, difficulty: 2, veg: true, vegan: false, gf: false, scare: 2, desc: 'Almond shortbread fingers with green-tinted nails.' },
  { id: 'm4', name: "Devil's Eyeball Punch", emoji: '🧪', type: 'drink', costPer: 1.5, difficulty: 1, veg: true, vegan: true, gf: true, scare: 2, desc: 'Red fruit punch with lychee-and-blueberry eyeballs, dry-ice fog.' },
  { id: 'm5', name: 'Graveyard Dirt Cups', emoji: '🪦', type: 'dessert', costPer: 1.1, difficulty: 1, veg: true, vegan: false, gf: false, scare: 1, desc: 'Chocolate mousse, crushed cookies, gummy worms, tombstone biscuit.' },
  { id: 'm6', name: 'Spider Web Pizza', emoji: '🕷️', type: 'main', costPer: 3.0, difficulty: 2, veg: true, vegan: false, gf: false, scare: 1, desc: 'Pizza with a sour-cream web and an olive spider on top.' },
  { id: 'm7', name: 'Bloody Mary Bar', emoji: '🍅', type: 'drink', costPer: 2.2, difficulty: 1, veg: true, vegan: true, gf: true, scare: 2, desc: 'Spiced tomato juice bar with celery "bones" and hot sauce.' },
  { id: 'm8', name: 'Brain Cupcakes', emoji: '🧠', type: 'dessert', costPer: 1.4, difficulty: 3, veg: true, vegan: false, gf: false, scare: 3, desc: 'Pink frosting piped like brains, with a strawberry "blood" drizzle.' },
  { id: 'm9', name: 'Ghost Quesadillas', emoji: '👻', type: 'snack', costPer: 1.6, difficulty: 1, veg: true, vegan: false, gf: false, scare: 1, desc: 'Cheese quesadillas cut into ghost shapes with olive eyes.' },
  { id: 'm10', name: 'Zombie Brains Dip', emoji: '🧟', type: 'snack', costPer: 1.9, difficulty: 2, veg: true, vegan: false, gf: true, scare: 3, desc: 'Guacamole "brains" with salsa blood and tortilla tombstones.' },
  { id: 'm11', name: 'Black Cat Brownies', emoji: '🐈‍⬛', type: 'dessert', costPer: 1.0, difficulty: 1, veg: true, vegan: false, gf: false, scare: 1, desc: 'Fudgy brownies with candy-cat ears and green icing eyes.' },
  { id: 'm12', name: 'Cursed Corn Chowder', emoji: '🌽', type: 'main', costPer: 2.1, difficulty: 2, veg: true, vegan: false, gf: true, scare: 1, desc: 'Smoky sweetcorn chowder with a swirl of black-bean "curse".' },
  { id: 'm13', name: 'Vampire Bite Sliders', emoji: '🧛', type: 'main', costPer: 3.4, difficulty: 2, veg: false, vegan: false, gf: false, scare: 2, desc: 'Mini burgers with red-pepper "bite marks" and garlic aioli.' },
  { id: 'm14', name: 'Worms in Dirt Jello', emoji: '🪱', type: 'dessert', costPer: 0.9, difficulty: 1, veg: true, vegan: false, gf: true, scare: 2, desc: 'Grape jelly cups with gummy worms and cookie-crumb soil.' },
  { id: 'm15', name: 'Pumpkin Spice Cider', emoji: '🍎', type: 'drink', costPer: 1.3, difficulty: 1, veg: true, vegan: true, gf: true, scare: 1, desc: 'Warm spiced apple cider with cinnamon "broomsticks".' },
  { id: 'm16', name: 'Severed Finger Pretzels', emoji: '🥨', type: 'snack', costPer: 0.7, difficulty: 2, veg: true, vegan: false, gf: false, scare: 3, desc: 'Pretzel sticks dipped in white chocolate with almond nails.' },
  { id: 'm17', name: 'Haunted Harvest Salad', emoji: '🥗', type: 'main', costPer: 2.8, difficulty: 1, veg: true, vegan: true, gf: true, scare: 1, desc: 'Roasted squash, kale, pomegranate "blood drops" and pumpkin seeds.' },
  { id: 'm18', name: 'Toxic Slime Lemonade', emoji: '🧃', type: 'drink', costPer: 1.1, difficulty: 1, veg: true, vegan: true, gf: true, scare: 2, desc: 'Lime lemonade with a green glow (food colouring) and gummy frogs.' },
]

export const DECOR = [
  { id: 'd1', name: 'Carved jack-o-lanterns (x3)', room: 'Entrance', cost: 12, effort: 2, scare: 2, essential: true },
  { id: 'd2', name: 'Fake cobwebs + plastic spiders', room: 'Living Room', cost: 8, effort: 1, scare: 1, essential: true },
  { id: 'd3', name: 'Fog machine + fog juice', room: 'Entrance', cost: 35, effort: 2, scare: 3, essential: false },
  { id: 'd4', name: 'Black tablecloths + skull centrepieces', room: 'Dining', cost: 18, effort: 1, scare: 1, essential: true },
  { id: 'd5', name: 'String lights (orange & purple)', room: 'Living Room', cost: 15, effort: 1, scare: 1, essential: true },
  { id: 'd6', name: 'Cardboard tombstones in the yard', room: 'Yard', cost: 10, effort: 2, scare: 2, essential: false },
  { id: 'd7', name: 'Hanging ghosts from the ceiling', room: 'Living Room', cost: 9, effort: 1, scare: 1, essential: false },
  { id: 'd8', name: 'Bloody handprint window clings', room: 'Entrance', cost: 6, effort: 1, scare: 2, essential: false },
  { id: 'd9', name: 'Cauldron punch bowl with dry ice', room: 'Dining', cost: 22, effort: 2, scare: 2, essential: false },
  { id: 'd10', name: 'Creepy portrait gallery (printables)', room: 'Hallway', cost: 5, effort: 1, scare: 2, essential: false },
  { id: 'd11', name: 'Motion-activated screaming skeleton', room: 'Hallway', cost: 28, effort: 1, scare: 4, essential: false },
  { id: 'd12', name: 'Pumpkin pathway lanterns', room: 'Yard', cost: 14, effort: 2, scare: 1, essential: false },
  { id: 'd13', name: 'Spider web photo backdrop', room: 'Living Room', cost: 16, effort: 2, scare: 1, essential: false },
  { id: 'd14', name: 'Candle cluster (LED, flameless)', room: 'Dining', cost: 11, effort: 1, scare: 2, essential: true },
  { id: 'd15', name: 'Graveyard fence + "KEEP OUT" sign', room: 'Yard', cost: 13, effort: 2, scare: 2, essential: false },
  { id: 'd16', name: 'Bats flying across the ceiling', room: 'Hallway', cost: 7, effort: 1, scare: 1, essential: false },
]

export const PLAYLIST = [
  { id: 'p1', title: 'Monster Mash', artist: 'Bobby "Boris" Pickett', mood: 'fun', mins: 3, energy: 3 },
  { id: 'p2', title: 'Thriller', artist: 'Michael Jackson', mood: 'dance', mins: 6, energy: 5 },
  { id: 'p3', title: 'Ghostbusters', artist: 'Ray Parker Jr.', mood: 'fun', mins: 4, energy: 4 },
  { id: 'p4', title: 'This Is Halloween', artist: 'The Citizens of Halloween', mood: 'spooky', mins: 3, energy: 4 },
  { id: 'p5', title: 'Spooky, Scary Skeletons', artist: 'Andrew Gold', mood: 'fun', mins: 3, energy: 3 },
  { id: 'p6', title: 'The Addams Family Theme', artist: 'Vic Mizzy', mood: 'fun', mins: 2, energy: 3 },
  { id: 'p7', title: 'Somebody’s Watching Me', artist: 'Rockwell', mood: 'spooky', mins: 4, energy: 3 },
  { id: 'p8', title: 'Werewolves of London', artist: 'Warren Zevon', mood: 'dance', mins: 3, energy: 4 },
  { id: 'p9', title: 'Disturbia', artist: 'Rihanna', mood: 'dark', mins: 4, energy: 4 },
  { id: 'p10', title: 'Heads Will Roll', artist: 'Yeah Yeah Yeahs', mood: 'dance', mins: 4, energy: 5 },
  { id: 'p11', title: 'Bury a Friend', artist: 'Billie Eilish', mood: 'dark', mins: 3, energy: 3 },
  { id: 'p12', title: 'Time Warp', artist: 'Rocky Horror Cast', mood: 'dance', mins: 3, energy: 5 },
  { id: 'p13', title: 'Tubular Bells (Exorcist Theme)', artist: 'Mike Oldfield', mood: 'spooky', mins: 4, energy: 2 },
  { id: 'p14', title: 'Creep', artist: 'Radiohead', mood: 'dark', mins: 4, energy: 2 },
  { id: 'p15', title: 'I Put a Spell on You', artist: 'Screamin’ Jay Hawkins', mood: 'spooky', mins: 3, energy: 3 },
  { id: 'p16', title: 'Highway to Hell', artist: 'AC/DC', mood: 'dark', mins: 3, energy: 5 },
  { id: 'p17', title: 'Purple People Eater', artist: 'Sheb Wooley', mood: 'fun', mins: 3, energy: 3 },
  { id: 'p18', title: 'Season of the Witch', artist: 'Donovan', mood: 'spooky', mins: 5, energy: 2 },
  { id: 'p19', title: 'Dead Man’s Party', artist: 'Oingo Boingo', mood: 'dance', mins: 4, energy: 4 },
  { id: 'p20', title: 'The Monster (Halloween Remix)', artist: 'DJ Haunt', mood: 'dance', mins: 4, energy: 5 },
]

export const ACTIVITIES = [
  { id: 'a1', name: 'Costume contest with prizes', mins: 30, scare: 2, guests: 'all' },
  { id: 'a2', name: 'Pumpkin carving race', mins: 25, scare: 1, guests: 'all' },
  { id: 'a3', name: 'Murder mystery game', mins: 60, scare: 2, guests: 'adults' },
  { id: 'a4', name: 'Horror movie marathon corner', mins: 90, scare: 4, guests: 'adults' },
  { id: 'a5', name: 'Bobbing for apples', mins: 15, scare: 1, guests: 'all' },
  { id: 'a6', name: 'Haunted house walkthrough', mins: 20, scare: 4, guests: 'brave' },
  { id: 'a7', name: 'Witch hat ring toss', mins: 15, scare: 1, guests: 'kids' },
  { id: 'a8', name: 'Tarot & fortune telling', mins: 30, scare: 2, guests: 'adults' },
  { id: 'a9', name: 'Mummy wrap relay', mins: 15, scare: 1, guests: 'all' },
  { id: 'a10', name: 'Scary story circle by candlelight', mins: 25, scare: 3, guests: 'all' },
]
