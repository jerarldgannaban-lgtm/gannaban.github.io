const cards = [
  {
    name: "Astra, Starweaver",
    type: "Celestial mage · Skybound",
    quote: "“She stitches wishes into the spaces between stars.”",
    rarity: "Common",
    power: "2 / 4",
    mana: "✦ 3",
    sigil: "✧",
    label: "THE STARWEAVER",
    theme: "common"
  },
  {
    name: "Morrow, Tidecaller",
    type: "Ocean spirit · Deepwild",
    quote: "“The moon pulls. Morrow answers.”",
    rarity: "Rare",
    power: "4 / 5",
    mana: "✦ 4",
    sigil: "◈",
    label: "THE TIDECALLER",
    theme: "rare"
  },
  {
    name: "Solenne, First Light",
    type: "Ancient phoenix · Mythic",
    quote: "“Even the end of worlds is only a beginning.”",
    rarity: "Mythic",
    power: "7 / 7",
    mana: "✦ 7",
    sigil: "☼",
    label: "THE FIRST LIGHT",
    theme: "mythic"
  },
  {
    name: "Pip, Lantern Fox",
    type: "Wisp fox · Moonfen",
    quote: "“A little light can lead you anywhere.”",
    rarity: "Common",
    power: "2 / 2",
    mana: "✦ 1",
    sigil: "❋",
    label: "THE LANTERN FOX",
    theme: "common"
  },
  {
    name: "Brindle, Moss Guardian",
    type: "Forest sentinel · Greenhollow",
    quote: "“The old trees remember every footstep.”",
    rarity: "Common",
    power: "3 / 4",
    mana: "✦ 3",
    sigil: "♧",
    label: "THE MOSS GUARDIAN",
    theme: "common"
  },
  {
    name: "Nix, Cloud Skipper",
    type: "Sky sprite · Cloudreach",
    quote: "“Catch the breeze before it changes its mind.”",
    rarity: "Common",
    power: "2 / 3",
    mana: "✦ 2",
    sigil: "〰",
    label: "THE CLOUD SKIPPER",
    theme: "common"
  },
  {
    name: "Pebble, Little Mountain",
    type: "Stone elemental · Highridge",
    quote: "“Small steps still shake the earth.”",
    rarity: "Common",
    power: "3 / 3",
    mana: "✦ 2",
    sigil: "◆",
    label: "THE LITTLE MOUNTAIN",
    theme: "common"
  },
  {
    name: "Wren, Bellflower Bard",
    type: "Meadow minstrel · Sunmeadow",
    quote: "“Every flower knows the chorus.”",
    rarity: "Common",
    power: "2 / 3",
    mana: "✦ 2",
    sigil: "♫",
    label: "THE BELLFLOWER BARD",
    theme: "common"
  },
  {
    name: "Cinder, Hearth Sprite",
    type: "Ember spirit · Ashenvale",
    quote: "“Save a spark for the way home.”",
    rarity: "Common",
    power: "3 / 2",
    mana: "✦ 2",
    sigil: "♨",
    label: "THE HEARTH SPRITE",
    theme: "common"
  },
  {
    name: "Maribel, Shell Keeper",
    type: "Shore guardian · Pearl Coast",
    quote: "“The sea leaves its secrets with her.”",
    rarity: "Common",
    power: "2 / 4",
    mana: "✦ 3",
    sigil: "❈",
    label: "THE SHELL KEEPER",
    theme: "common"
  },
  {
    name: "Tumble, Dune Runner",
    type: "Desert hare · Suncleft",
    quote: "“By the time you blink, he is a story.”",
    rarity: "Common",
    power: "3 / 2",
    mana: "✦ 1",
    sigil: "◌",
    label: "THE DUNE RUNNER",
    theme: "common"
  },
  {
    name: "Luma, Candle Wisp",
    type: "Glimmer spirit · Gloamwood",
    quote: "“She shines brightest when you are lost.”",
    rarity: "Common",
    power: "1 / 3",
    mana: "✦ 1",
    sigil: "♧",
    label: "THE CANDLE WISP",
    theme: "common"
  },
  {
    name: "Ollie, Clockwork Owl",
    type: "Brass familiar · Gearhaven",
    quote: "“His little heart keeps perfect time.”",
    rarity: "Common",
    power: "2 / 3",
    mana: "✦ 2",
    sigil: "◷",
    label: "THE CLOCKWORK OWL",
    theme: "common"
  },
  {
    name: "Fern, Rain Dancer",
    type: "Grove dancer · Verdant Vale",
    quote: "“The dry earth never forgets her steps.”",
    rarity: "Common",
    power: "2 / 4",
    mana: "✦ 3",
    sigil: "❋",
    label: "THE RAIN DANCER",
    theme: "common"
  },
  {
    name: "Bram, Bridge Troll",
    type: "River troll · Stonewater",
    quote: "“He asks for riddles, not tolls.”",
    rarity: "Common",
    power: "3 / 4",
    mana: "✦ 3",
    sigil: "▱",
    label: "THE BRIDGE TROLL",
    theme: "common"
  },
  {
    name: "Poppy, Starling Scout",
    type: "Winged scout · Farfield",
    quote: "“She always spots the silver lining.”",
    rarity: "Common",
    power: "2 / 2",
    mana: "✦ 1",
    sigil: "⌁",
    label: "THE STARLING SCOUT",
    theme: "common"
  },
  {
    name: "Mica, Crystal Mender",
    type: "Cavern artisan · Prismdeep",
    quote: "“Broken things can still catch the light.”",
    rarity: "Common",
    power: "1 / 4",
    mana: "✦ 2",
    sigil: "◇",
    label: "THE CRYSTAL MENDER",
    theme: "common"
  },
  {
    name: "Rook, Rooftop Raven",
    type: "Clever familiar · Dusktown",
    quote: "“He knows a shortcut through every shadow.”",
    rarity: "Common",
    power: "3 / 2",
    mana: "✦ 2",
    sigil: "♠",
    label: "THE ROOFTOP RAVEN",
    theme: "common"
  },
  {
    name: "Dewdrop, Spring Herald",
    type: "Dawn spirit · Newbloom",
    quote: "“With her comes the promise of green.”",
    rarity: "Common",
    power: "2 / 3",
    mana: "✦ 2",
    sigil: "❀",
    label: "THE SPRING HERALD",
    theme: "common"
  },
  {
    name: "Glim, Candlecap Mage",
    type: "Tiny wizard · Toadstool Glen",
    quote: "“His spells are small. His hat is not.”",
    rarity: "Common",
    power: "2 / 3",
    mana: "✦ 2",
    sigil: "✺",
    label: "THE CANDLECAP MAGE",
    theme: "common"
  },
  {
    name: "Sable, Quiet Gardener",
    type: "Night gardener · Silvergrove",
    quote: "“Some flowers only bloom after sunset.”",
    rarity: "Common",
    power: "2 / 4",
    mana: "✦ 3",
    sigil: "❁",
    label: "THE QUIET GARDENER",
    theme: "common"
  },
  {
    name: "Kestrel, Stormrider",
    type: "Tempest knight · Thunderpeak",
    quote: "“She rides the lightning home.”",
    rarity: "Rare",
    power: "5 / 4",
    mana: "✦ 4",
    sigil: "ϟ",
    label: "THE STORMRIDER",
    theme: "rare"
  },
  {
    name: "Vesper, Dream Thief",
    type: "Night fey · Somnia",
    quote: "“She borrows your dreams and returns them brighter.”",
    rarity: "Rare",
    power: "4 / 3",
    mana: "✦ 4",
    sigil: "☾",
    label: "THE DREAM THIEF",
    theme: "rare"
  },
  {
    name: "Thorne, Briar Knight",
    type: "Verdant champion · Thornwall",
    quote: "“No path is closed to the patient.”",
    rarity: "Rare",
    power: "4 / 6",
    mana: "✦ 5",
    sigil: "♜",
    label: "THE BRIAR KNIGHT",
    theme: "rare"
  },
  {
    name: "Echo, Prismwing",
    type: "Crystal gryphon · Shard Isles",
    quote: "“Her wings remember every color of dawn.”",
    rarity: "Rare",
    power: "5 / 4",
    mana: "✦ 4",
    sigil: "◇",
    label: "THE PRISMWING",
    theme: "rare"
  },
  {
    name: "Orin, Rune Smith",
    type: "Dwarven artisan · Emberforge",
    quote: "“A good rune outlasts the mountain.”",
    rarity: "Rare",
    power: "3 / 6",
    mana: "✦ 5",
    sigil: "⚒",
    label: "THE RUNE SMITH",
    theme: "rare"
  },
  {
    name: "Lyra, Comet Archer",
    type: "Astral ranger · Starfall",
    quote: "“She never misses a falling star.”",
    rarity: "Rare",
    power: "5 / 3",
    mana: "✦ 4",
    sigil: "➶",
    label: "THE COMET ARCHER",
    theme: "rare"
  },
  {
    name: "Gale, Windkeeper",
    type: "Cloud sage · High Aerie",
    quote: "“He keeps a little thunder in his pocket.”",
    rarity: "Rare",
    power: "4 / 5",
    mana: "✦ 4",
    sigil: "〰",
    label: "THE WINDKEEPER",
    theme: "rare"
  },
  {
    name: "Nerissa, Moonlit Oracle",
    type: "Tide seer · Moonwell",
    quote: "“The future ripples where the moon touches water.”",
    rarity: "Rare",
    power: "3 / 5",
    mana: "✦ 5",
    sigil: "☽",
    label: "THE MOONLIT ORACLE",
    theme: "rare"
  },
  {
    name: "Ash, Emberwing",
    type: "Phoenix fledgling · Cinderpeak",
    quote: "“A brave heart needs only one spark.”",
    rarity: "Rare",
    power: "5 / 4",
    mana: "✦ 4",
    sigil: "♨",
    label: "THE EMBERWING",
    theme: "rare"
  },
  {
    name: "Ilyan, Worldroot Keeper",
    type: "Ancient dryad · Firstwood",
    quote: "“All roads begin beneath the oldest tree.”",
    rarity: "Mythic",
    power: "7 / 8",
    mana: "✦ 8",
    sigil: "♧",
    label: "THE WORLDROOT KEEPER",
    theme: "mythic"
  },
  {
    name: "Vael, The Unwritten",
    type: "Nameless wanderer · Beyond",
    quote: "“Some legends have not found their ending.”",
    rarity: "Mythic",
    power: "6 / 6",
    mana: "✦ 7",
    sigil: "∞",
    label: "THE UNWRITTEN",
    theme: "mythic"
  },
  {
    name: "Nymera, Eclipse Queen",
    type: "Lunar sovereign · Umbral Court",
    quote: "“She wears the night as a crown.”",
    rarity: "Mythic",
    power: "8 / 6",
    mana: "✦ 9",
    sigil: "☯",
    label: "THE ECLIPSE QUEEN",
    theme: "mythic"
  },
  {
    name: "Aurelion, Dawn Eternal",
    type: "Solar dragon · Sunspire",
    quote: "“The first sunrise was only his beginning.”",
    rarity: "Mythic",
    power: "9 / 8",
    mana: "✦ 10",
    sigil: "☼",
    label: "THE DAWN ETERNAL",
    theme: "mythic"
  },
  {
    name: "Seraphel, Keeper of Hours",
    type: "Timeless archmage · Hourglass Sanctum",
    quote: "“She holds a thousand tomorrows in her hands.”",
    rarity: "Mythic",
    power: "7 / 7",
    mana: "✦ 8",
    sigil: "◷",
    label: "THE KEEPER OF HOURS",
    theme: "mythic"
  }
];

const rarityWeights = {
  common: 54 / 100,
  rare: 32 / 37,
  mythic: 13 / 35,
  legendary: 1 / 20
};

const rarityNames = {
  common: "Common",
  rare: "Rare",
  mythic: "Mythic",
  legendary: "Legendary"
};

const rarityOrder = {
  common: 0,
  rare: 1,
  mythic: 2,
  legendary: 3
};

const cardSigils = ["✧", "◈", "☼", "❋", "♧", "◇", "☾", "ϟ", "✺", "∞"];

cards.forEach((card) => {
  card.weight = rarityWeights[card.theme];
});

const expansionCardData = [
  ["Willow, Dewkeeper", "Dawn nymph · Greenhollow", "“She gathers the morning before it fades.”", "common"],
  ["Fizz, Bubble Alchemist", "Pond alchemist · Moonfen", "“One bubble can hold a whole new world.”", "common"],
  ["Puck, Acorn Jester", "Forest trickster · Firstwood", "“His best joke is always just around the bend.”", "common"],
  ["Tilly, Star Mapmaker", "Young astronomer · Starfall", "“Every blank corner is an invitation.”", "common"],
  ["Moss, Burrow Baker", "Hearth mouse · Fernhollow", "“The secret ingredient is patience.”", "common"],
  ["Juniper, Trail Guide", "Woodland scout · Pinepath", "“She knows where every path is going.”", "common"],
  ["Flicker, Firefly Courier", "Glowbug messenger · Gloamwood", "“A tiny light can carry a mighty message.”", "common"],
  ["Nori, Cloud Gardener", "Sky gardener · Cloudreach", "“Her garden blooms above the rain.”", "common"],
  ["Pipkin, Pebble Painter", "Riverbank artist · Stonewater", "“Every stone deserves a little color.”", "common"],
  ["Clover, Meadow Healer", "Field medic · Sunmeadow", "“A kind word is medicine, too.”", "common"],
  ["Button, Clockwork Mouse", "Brass familiar · Gearhaven", "“Small paws, very important errands.”", "common"],
  ["Waffle, Moon Rabbit", "Lunar hare · Silvergrove", "“He saves the brightest clover for friends.”", "common"],
  ["Thistle, Hedge Singer", "Hedge spirit · Thornwall", "“Even prickly things have a song.”", "common"],
  ["Brio, River Skater", "Water sprite · Pearl Coast", "“The current is just another dance partner.”", "common"],
  ["Soot, Chimney Sprite", "Cinder spirit · Ashenvale", "“He leaves little stars in the fireplace.”", "common"],
  ["Mallow, Marsh Cook", "Bog chef · Toadstool Glen", "“A warm bowl makes any swamp feel like home.”", "common"],
  ["Cricket, Night Watch", "Meadow sentinel · Dusktown", "“Nothing sneaks past a good listener.”", "common"],
  ["Bibi, Blossom Weaver", "Petal crafter · Newbloom", "“She ties spring together one ribbon at a time.”", "common"],
  ["Dapple, Sunbeam Pony", "Light foal · Sunspire", "“Where she trots, the shadows soften.”", "common"],
  ["Kettle, Teapot Golem", "Clay construct · Emberforge", "“He always has time for one more cup.”", "common"],
  ["Fable, Bookshop Cat", "Story familiar · Oldtown", "“The best tales are purr-fectly true.”", "common"],
  ["Tansy, Hilltop Herald", "Wind runner · Highridge", "“She delivers good news at a sprint.”", "common"],
  ["Rill, Creek Listener", "Water sprite · Silverbrook", "“The stream tells him where the rain will fall.”", "common"],
  ["Hush, Snowcap Cub", "Frost bear · Wintermere", "“His quiet hello can warm a blizzard.”", "common"],
  ["Pollen, Pollen Pixie", "Garden pixie · Verdant Vale", "“She leaves a little color wherever she goes.”", "common"],
  ["Miso, Lantern Keeper", "Village helper · Dusktown", "“No one walks home in the dark alone.”", "common"],
  ["Quill, Feather Scribe", "Rookery clerk · Farfield", "“He writes down every brave little thing.”", "common"],
  ["Wicket, Gate Goblin", "Gate attendant · Stonewater", "“He knows everyone who belongs here.”", "common"],
  ["Starla, Rooftop Gardener", "City dryad · Dusktown", "“Even rooftops can grow a little wonder.”", "common"],
  ["Pipette, Potion Apprentice", "Junior mixer · Prismdeep", "“Measure twice, sparkle once.”", "common"],
  ["Tumbleweed, Roadside Friend", "Prairie spirit · Suncleft", "“Wherever the road ends, a friend begins.”", "common"],
  ["Sprig, Seedling Sage", "Young dryad · Firstwood", "“Great forests start with small promises.”", "common"],
  ["Nettle, Kindly Witch", "Hedge witch · Gloamwood", "“Her potions come with a listening ear.”", "common"],
  ["Puddle, Raincoat Frog", "Pond keeper · Moonfen", "“Rainy days are made for leaping.”", "common"],
  ["Emberly, Hearth Keeper", "Home spirit · Cinderpeak", "“She keeps one warm light for every traveler.”", "common"],
  ["Cobalt, Little Kite", "Wind toy · High Aerie", "“The sky is bigger when shared.”", "common"],
  ["Broom, Wandering Sweeper", "Enchanted broom · Oldtown", "“He sweeps up trouble before breakfast.”", "common"],
  ["Nib, Tiny Cartographer", "Mouse explorer · Fernhollow", "“No map is too small to matter.”", "common"],
  ["Pepper, Spice Sprite", "Market spirit · Suncleft", "“A pinch of courage changes everything.”", "common"],
  ["Snowdrop, Frost Gardener", "Winter nymph · Wintermere", "“She finds flowers beneath the frost.”", "common"],
  ["Roo, Pocket Griffin", "Young gryphon · Starfall", "“Small wings can still carry big dreams.”", "common"],
  ["Marbles, Cave Collector", "Crystal imp · Prismdeep", "“Every pebble has a secret side.”", "common"],
  ["Sunny, Daybreak Finch", "Songbird · Sunmeadow", "“Her first note opens the morning.”", "common"],
  ["Pecan, Orchard Squirrel", "Nut keeper · Greenhollow", "“He plants more than he can ever remember.”", "common"],
  ["Acorn, Pocket Squirrel", "Tiny forager · Greenhollow", "“He always saves one nut for a neighbor.”", "common"],
  ["Beryl, Brook Painter", "Stream artist · Silverbrook", "“The water lends a new color every day.”", "common"],
  ["Cuppa, Tea Sprite", "Kitchen spirit · Oldtown", "“A warm cup can mend a chilly morning.”", "common"],
  ["Dandy, Dandelion Knight", "Meadow page · Sunmeadow", "“He guards every wish carried by the wind.”", "common"],
  ["Ebb, Tidepool Tinkerer", "Shore inventor · Pearl Coast", "“The best machines begin as beach treasures.”", "common"],
  ["Fennel, Field Mouse", "Meadow gatherer · Farfield", "“She knows which seeds will bloom by spring.”", "common"],
  ["Gingersnap, Hearth Baker", "Gingerbread spirit · Cinderpeak", "“Her oven smells like coming home.”", "common"],
  ["Hazel, Hollow Scout", "Woodland scout · Firstwood", "“She leaves a trail of acorns for the next traveler.”", "common"],
  ["Inkblot, Dreamling", "Sleepy spirit · Somnia", "“He colors the edges of your sweetest dreams.”", "common"],
  ["Jolly, Jingle Bell", "Holiday sprite · Wintermere", "“One bright ring can wake a whole village.”", "common"],
  ["Kiko, Wind Chime", "Breeze spirit · High Aerie", "“The wind always has something kind to say.”", "common"],
  ["Lark, Lantern Singer", "Evening bard · Gloamwood", "“Her little song keeps the fireflies in time.”", "common"],
  ["Marnie, Moss Gardener", "Forest tender · Fernhollow", "“She makes a soft home for every seed.”", "common"],
  ["Noodle, River Otter", "Creek swimmer · Stonewater", "“His best trick is making friends on both banks.”", "common"],
  ["Oatcake, Village Baker", "Village cook · Newbloom", "“There is always enough for one more guest.”", "common"],
  ["Pippa, Puddle Jumper", "Rain sprite · Moonfen", "“Every puddle is a tiny doorway to fun.”", "common"],
  ["Quince, Orchard Keeper", "Fruit tender · Greenhollow", "“She leaves the ripest fruit for the birds.”", "common"],
  ["Rumble, Pebble Golem", "Stone helper · Highridge", "“He is small, steady, and very good at carrying things.”", "common"],
  ["Saffron, Spice Keeper", "Market helper · Suncleft", "“A pinch of warmth belongs in every recipe.”", "common"],
  ["Tuck, Thimble Smith", "Miniature artisan · Gearhaven", "“His tiniest tools make the grandest fixes.”", "common"],
  ["Una, Umbrella Sprite", "Rainy-day guide · Dusktown", "“She makes room beneath her canopy for everyone.”", "common"],
  ["Vireo, Songbird Scout", "Canopy messenger · Northwood", "“He can find the way home by listening.”", "common"],
  ["Wisp, Candle Moth", "Glowwing familiar · Gloamwood", "“She dances gently around every little light.”", "common"],
  ["Xylo, Branch Flutist", "Woodland musician · Firstwood", "“Every branch has a tune if you listen closely.”", "common"],
  ["Yarrow, Gentle Herbalist", "Village healer · Verdant Vale", "“She knows a leaf for every long day.”", "common"],
  ["Zuzu, Kite Tamer", "Wind child · Highridge", "“No kite is ever truly lost while she is watching.”", "common"],
  ["Apple, Orchard Wren", "Fruit grove singer · Newbloom", "“Her song ripens the last apples of autumn.”", "common"],
  ["Bubbles, Creek Hopper", "Pond frog · Silverbrook", "“He can leap over any gloomy thought.”", "common"],
  ["Chai, Cozy Familiar", "Hearth cat · Oldtown", "“Her purr is warmer than the thickest blanket.”", "common"],
  ["Doodle, Mapmaker", "Young explorer · Farfield", "“His maps leave space for happy accidents.”", "common"],
  ["Eclair, Sugar Mage", "Pastry apprentice · Gearhaven", "“A sweet spell makes even Monday sparkle.”", "common"],
  ["Fidget, Gear Mouse", "Clockwork helper · Gearhaven", "“She can fix a clock with one tiny paw.”", "common"],
  ["Gumdrop, Candy Witch", "Confectioner · Wintermere", "“Her sweets make sour moods disappear.”", "common"],
  ["Honey, Beehive Keeper", "Garden tender · Sunmeadow", "“The whole hive works better when it shares.”", "common"],
  ["Ibis, Reed Dancer", "Marsh performer · Moonfen", "“She turns the reeds into a stage.”", "common"],
  ["Jinx, Lucky Sprite", "Pocket charm · Silvergrove", "“A little luck follows those who share theirs.”", "common"],
  ["Kelp, Seaweed Chef", "Coastal cook · Pearl Coast", "“The ocean pantry is full of surprises.”", "common"],

  ["Ardent, Flame Dancer", "Ember duelist · Cinderpeak", "“He turns every spark into a promise.”", "rare"],
  ["Selka, Reef Guardian", "Coral sentinel · Pearl Coast", "“The reef stands stronger when it sings together.”", "rare"],
  ["Corvin, Raven Knight", "Oathbound sentinel · Dusktown", "“His shadow reaches those who need shelter.”", "rare"],
  ["Isolde, Mirror Witch", "Reflection mage · Glassmere", "“She sees the truth behind every face.”", "rare"],
  ["Fenric, Wolf of Pines", "Pinewood ranger · Northwood", "“The pack is never far from his call.”", "rare"],
  ["Elowen, Thorn Singer", "Briar enchantress · Thornwall", "“Her melody makes a fortress of the wild.”", "rare"],
  ["Caelum, Sky Cartographer", "Aerial scholar · High Aerie", "“He charts the roads the clouds keep secret.”", "rare"],
  ["Braska, Ironbound", "Forge champion · Emberforge", "“Her resolve is stronger than the metal she shapes.”", "rare"],
  ["Riven, Glassblade", "Crystal duelist · Prismdeep", "“One clear strike can end a storm.”", "rare"],
  ["Maelis, Aurora Seer", "Northern oracle · Wintermere", "“She reads tomorrow in the dancing lights.”", "rare"],
  ["Torren, Deepdelver", "Mountain explorer · Highridge", "“He follows the echoes no one else can hear.”", "rare"],
  ["Vanya, Frost Archer", "Glacier huntress · Wintermere", "“Her arrows find their mark through any snowfall.”", "rare"],
  ["Kairo, Sandstorm Monk", "Desert ascetic · Suncleft", "“Stillness is the eye of every storm.”", "rare"],
  ["Eira, Glacial Warden", "Icebound protector · Northglass", "“She guards the thaw as fiercely as the frost.”", "rare"],
  ["Zephyr, Gale Duelist", "Windblade · Cloudreach", "“The swiftest blade leaves only a whisper.”", "rare"],
  ["Talia, Wildwood Emissary", "Forest envoy · Firstwood", "“She speaks for every root and feather.”", "rare"],
  ["Draven, Ashen Duelist", "Cinder swordsman · Ashenvale", "“From the ashes, he chooses what remains.”", "rare"],
  ["Calista, Pearl Oracle", "Tide prophet · Moonwell", "“Each pearl remembers a different future.”", "rare"],
  ["Oryn, Moonforge Smith", "Lunar artisan · Silvergrove", "“He tempers silver beneath the patient moon.”", "rare"],
  ["Sera, Starfall Dancer", "Comet performer · Starfall", "“Her final step becomes a falling star.”", "rare"],
  ["Bramwell, Stoneheart", "Granite champion · Stonewater", "“A steady heart can move a mountain.”", "rare"],
  ["Liora, Dawn Herald", "Sunrise knight · Sunspire", "“She carries the morning into the darkest halls.”", "rare"],
  ["Vex, Shadow Alchemist", "Umbral scholar · Gloamwood", "“Even darkness can be transformed.”", "rare"],
  ["Kaida, Ember Fox", "Flame spirit · Cinderpeak", "“She leaves a trail of courage, not ash.”", "rare"],
  ["Rowan, Verdant Ranger", "Grove protector · Verdant Vale", "“Every arrow is a promise to the forest.”", "rare"],
  ["Dorian, Clockwork Captain", "Brass navigator · Gearhaven", "“His compass points toward the impossible.”", "rare"],
  ["Nyx, Nightglass Rogue", "Moonlit infiltrator · Umbral Court", "“She moves where the stars forget to look.”", "rare"],

  ["Aetherion, Skyforge Titan", "Primordial colossus · High Aerie", "“The first mountain was shaped by his hands.”", "mythic"],
  ["Mira, Worldtide", "Living ocean · Deepwild", "“Every shore is only one edge of her heart.”", "mythic"],
  ["Eldra, Last Dragon", "Elder wyrm · Firstwood", "“She remembers the world before its first name.”", "mythic"],
  ["Solvar, Crown of Dawn", "Solar sovereign · Sunspire", "“His light asks nothing of the darkness.”", "mythic"],
  ["Ione, Weaver of Fates", "Fate architect · Beyond", "“One gentle thread can change a thousand endings.”", "mythic"],
  ["Umbra, The Evernight", "Ancient shadow · Umbral Court", "“Even the longest night keeps a secret star.”", "mythic"],
  ["Thalor, Heart of the Deep", "Abyssal guardian · Deepwild", "“The ocean's oldest promise still beats within him.”", "mythic"],
  ["Virelia, Bloom Eternal", "Worldflower spirit · Newbloom", "“Where she awakens, every season begins again.”", "mythic"],
  ["Asterion, First Constellation", "Celestial titan · Astral Sea", "“The night sky is the map he left behind.”", "mythic"],
  ["Althaea, Keeper of Seasons", "Seasonal sovereign · Firstwood", "“She turns the wheel and teaches every ending to bloom.”", "mythic"],
  ["Borealis, Aurora Dragon", "Sky wyrm · Wintermere", "“Her wings paint the polar night with living color.”", "mythic"],
  ["Celestine, Star Mother", "Astral guardian · Starfall", "“Every young star knows the comfort of her light.”", "mythic"],
  ["Duskryn, Void Sentinel", "Threshold guardian · Beyond", "“He stands watch where the known sky ends.”", "mythic"],
  ["Elarion, Moon Crown", "Lunar monarch · Silvergrove", "“The tides rise gently when she speaks.”", "mythic"],
  ["Faelith, Dreaming Queen", "Dream sovereign · Somnia", "“Her dreams become safe harbors for the lost.”", "mythic"],
  ["Gwyndor, Root King", "Ancient dryad · Worldroot", "“Every forest holds a memory of his first step.”", "mythic"],
  ["Halcyra, Storm Empress", "Tempest ruler · Thunderpeak", "“She commands the thunder to make way for rain.”", "mythic"],
  ["Iskander, Flame Eternal", "Immortal fire mage · Emberforge", "“His fire warms the world without consuming it.”", "mythic"],
  ["Jorune, Time Architect", "Chronomancer · Hourglass Sanctum", "“She builds tomorrow from the moments we treasure.”", "mythic"],
  ["Kallista, Sky's Heart", "Aerial spirit · High Aerie", "“The open sky beats in time with her wings.”", "mythic"],
  ["Luthien, Silver Comet", "Celestial traveler · Astral Sea", "“She returns once an age to guide the wanderers.”", "mythic"],
  ["Mavros, Abyssal Prince", "Deep-sea heir · Deepwild", "“He brings the oldest songs up from the quiet.”", "mythic"],
  ["Nymira, Thousand Petals", "Bloom enchantress · Newbloom", "“Every petal remembers a different spring.”", "mythic"],
  ["Ozym, Sunken Oracle", "Tide prophet · Moonwell", "“He reads forgotten futures in the calm below.”", "mythic"],
  ["Perion, Celestial Judge", "Star arbiter · Astral Sea", "“He weighs every choice with a patient hand.”", "mythic"],
  ["Quorra, The First Song", "Primordial muse · Beyond", "“The universe still hums the melody she began.”", "mythic"],
  ["Rhaegal, Ember Sovereign", "Fire dragon · Cinderpeak", "“His crown is forged from courage, not flame.”", "mythic"],
  ["Sylvara, Wildheart", "World guardian · Verdant Vale", "“The untamed world answers when she calls.”", "mythic"],
  ["Tiberion, Mountain's Soul", "Mountain titan · Highridge", "“His steady breath is the rhythm of the earth.”", "mythic"],

  ["Ethereon, The Living Legend", "Eternal guardian · Beyond", "“One name endures when every age has turned.”", "legendary"],
  ["Amaranth, Beyond the Last Star", "Cosmic wanderer · Astral Sea", "“She carries a dawn for every distant world.”", "legendary"],
  ["Belladriel, Crown of Worlds", "Worldsinger · Beyond", "“Her kindness binds faraway realms together.”", "legendary"],
  ["Chronos, End of Time", "Timeless keeper · Hourglass Sanctum", "“He guards the final second and gives it back.”", "legendary"],
  ["Devara, Infinite Flame", "Eternal phoenix · Sunspire", "“Her light begins again wherever hope remains.”", "legendary"],
  ["Eon, The Unending", "Ancient traveler · Beyond", "“No road is long enough to outlast his wonder.”", "legendary"],
  ["Fiora, Genesis Bloom", "First flower · Worldroot", "“The first garden opened when she smiled.”", "legendary"],
  ["Galadrax, Worldheart Dragon", "Cosmic dragon · Astral Sea", "“The pulse of distant stars echoes in his wings.”", "legendary"],
  ["Hesper, Twilight's End", "Dusk guardian · Umbral Court", "“She makes a gentle doorway between night and day.”", "legendary"],
  ["Infinara, The Boundless", "Infinite spirit · Beyond", "“There is always another horizon in her gaze.”", "legendary"],
  ["Javel, Dawn of Ages", "First herald · Sunspire", "“His arrival is the promise every age begins with.”", "legendary"],
  ["Kyrion, Cosmic King", "Astral sovereign · Beyond", "“He rules by listening to every little star.”", "legendary"],
  ["Luminara, Eternal Star", "Living star · Astral Sea", "“Her light never asks the dark to disappear.”", "legendary"],
  ["Myrrh, The Worldmaker", "Primordial creator · Beyond", "“She shapes new worlds from old hopes.”", "legendary"],
  ["Nox, Night Without End", "Night sovereign · Umbral Court", "“Within her endless night, no dream is lost.”", "legendary"],
  ["Oralia, Universe's Song", "Cosmic muse · Astral Sea", "“Every constellation is a note in her song.”", "legendary"],
  ["Phaedra, Fate Unbound", "Destiny weaver · Beyond", "“She leaves room for every heart to choose.”", "legendary"],
  ["Qorath, Celestial One", "First guardian · Astral Sea", "“He watches over the spaces between all things.”", "legendary"],
  ["Ravel, Reality Weaver", "World shaper · Beyond", "“One bright thread can mend a thousand skies.”", "legendary"],
  ["Seraphine, The Last Light", "Eternal beacon · Far Beyond", "“She stays until every traveler finds the way.”", "legendary"]
];

const statRanges = {
  common: { base: 2, mana: 1 },
  rare: { base: 4, mana: 4 },
  mythic: { base: 6, mana: 7 },
  legendary: { base: 9, mana: 11 }
};

cards.push(...expansionCardData.map(([name, type, quote, theme], index) => {
  const stats = statRanges[theme];
  return {
    name,
    type,
    quote,
    rarity: rarityNames[theme],
    weight: rarityWeights[theme],
    power: `${stats.base + (index % 3)} / ${stats.base + ((index * 2) % 4)}`,
    mana: `✦ ${stats.mana + (index % (theme === "legendary" || theme === "mythic" ? 4 : 3))}`,
    sigil: cardSigils[index % cardSigils.length],
    label: name.split(",")[0].toUpperCase(),
    theme
  };
}));

const stage = document.querySelector(".opening-stage");
const packWrap = document.querySelector("#pack-wrap");
const revealedCard = document.querySelector("#revealed-card");
const collectible = document.querySelector("#collectible");
const openButton = document.querySelector("#open-button");
const buttonLabel = document.querySelector("#button-label");
const buttonNote = document.querySelector("#button-note");
const stageHint = document.querySelector("#stage-hint");
const announcement = document.querySelector("#announcement");
const cardsOpened = document.querySelector("#cards-opened");
const collectionTotal = document.querySelector("#collection-total");
const collectionProgress = document.querySelector("#collection-progress");
const collectionFeedback = document.querySelector("#collection-feedback");
const collectionList = document.querySelector("#collection-list");
const collectionSearch = document.querySelector("#collection-search");
const collectionFilter = document.querySelector("#collection-filter");
const clearCollectionButton = document.querySelector("#clear-collection");
const shareCardButton = document.querySelector("#share-card");

let opening = false;
let storageUnavailable = false;
const collectionStorageKey = "mythic-vault-collection-v1";
let collection = loadCollection();

function loadCollection() {
  try {
    const savedCollection = window.localStorage.getItem(collectionStorageKey);
    if (!savedCollection) {
      return new Set();
    }

    const parsedCollection = JSON.parse(savedCollection);
    if (!Array.isArray(parsedCollection)) {
      throw new Error("Saved collection must be an array.");
    }

    const knownNames = new Set(cards.map((card) => card.name));
    const validNames = parsedCollection.filter((name) => typeof name === "string" && knownNames.has(name));
    if (validNames.length !== parsedCollection.length) {
      storageUnavailable = true;
    }
    return new Set(validNames);
  } catch (error) {
    storageUnavailable = true;
    return new Set();
  }
}

function saveCollection() {
  try {
    window.localStorage.setItem(collectionStorageKey, JSON.stringify([...collection]));
    storageUnavailable = false;
    return true;
  } catch (error) {
    storageUnavailable = true;
    return false;
  }
}

function renderCollection(message) {
  const collectedCards = cards
    .filter((card) => collection.has(card.name))
    .sort((left, right) => rarityOrder[left.theme] - rarityOrder[right.theme] || left.name.localeCompare(right.name));
  const collectedCount = collectedCards.length;
  const searchTerm = collectionSearch.value.trim().toLocaleLowerCase();
  const selectedRarity = collectionFilter.value;
  const visibleCards = collectedCards.filter((card) => {
    const matchesSearch = card.name.toLocaleLowerCase().includes(searchTerm);
    const matchesRarity = selectedRarity === "all" || card.theme === selectedRarity;
    return matchesSearch && matchesRarity;
  });
  cardsOpened.textContent = String(collectedCount);
  collectionTotal.textContent = `${collectedCount} / ${cards.length}`;
  collectionProgress.max = cards.length;
  collectionProgress.value = collectedCount;
  clearCollectionButton.disabled = collectedCount === 0;
  collectionList.replaceChildren();

  for (const card of visibleCards) {
    const item = document.createElement("li");
    const name = document.createElement("span");
    const rarity = document.createElement("span");
    item.className = "collection-card";
    item.dataset.rarity = card.theme;
    name.className = "collection-card-name";
    name.textContent = card.name;
    rarity.className = "collection-card-rarity";
    rarity.textContent = card.rarity;
    item.append(name, rarity);
    collectionList.append(item);
  }

  let statusMessage = message;
  if (!statusMessage && collectedCount === 0) {
    statusMessage = "Your discoveries will appear here and stay saved on this device.";
  } else if (!statusMessage && visibleCards.length === 0) {
    statusMessage = "No collected cards match your search or rarity filter.";
  } else if (!statusMessage && (searchTerm || selectedRarity !== "all")) {
    statusMessage = `Showing ${visibleCards.length} of ${collectedCount} collected cards.`;
  } else if (!statusMessage) {
    statusMessage = "Your discoveries are saved on this device.";
  }

  if (storageUnavailable) {
    collectionFeedback.textContent = `${statusMessage} Collection storage is unavailable; discoveries may not be saved after you leave this page.`;
  } else {
    collectionFeedback.textContent = statusMessage;
  }
}

function clearCollection() {
  if (collection.size === 0 || !window.confirm("Clear all discovered cards from this device?")) {
    return;
  }

  collection.clear();
  const saved = saveCollection();
  renderCollection(saved ? "Your collection has been cleared." : "Collection cleared for this visit only.");
}

function chooseCard() {
  const totalWeight = cards.reduce((total, card) => total + card.weight, 0);
  const roll = Math.random() * totalWeight;
  let threshold = 0;

  for (const card of cards) {
    threshold += card.weight;
    if (roll < threshold) {
      return card;
    }
  }

  return cards[0];
}

function displayCard(card, isNew) {
  collectible.dataset.rarity = card.theme;
  document.querySelector("#card-name").textContent = card.name;
  document.querySelector("#card-type").textContent = card.type;
  document.querySelector("#card-quote").textContent = card.quote;
  document.querySelector("#card-rarity").textContent = `${card.rarity} · Astral Relics`;
  document.querySelector("#card-power").textContent = card.power;
  document.querySelector("#card-mana").textContent = card.mana;
  document.querySelector("#card-sigil").textContent = card.sigil;
  document.querySelector("#card-art-label").textContent = card.label;
  announcement.textContent = isNew
    ? `${card.rarity} card added to your collection: ${card.name}.`
    : `Duplicate ${card.rarity} card: ${card.name}. It is already in your collection.`;
}

async function shareCurrentCard() {
  const name = document.querySelector("#card-name").textContent.trim();
  if (!name) {
    return;
  }

  const shareData = {
    title: `${name} · Mythic Vault`,
    text: `${name} — ${document.querySelector("#card-type").textContent}`
  };

  try {
    if (typeof navigator.share === "function") {
      await navigator.share(shareData);
      announcement.textContent = `${name} shared.`;
    } else if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(shareData.text);
      announcement.textContent = `${name} copied so you can share it.`;
    } else {
      announcement.textContent = "Sharing is unavailable in this browser.";
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      announcement.textContent = `Could not share ${name}.`;
    }
  }
}

function openPack() {
  if (opening) {
    return;
  }

  opening = true;
  openButton.disabled = true;
  buttonLabel.textContent = "OPENING...";
  buttonNote.textContent = "Something magical is on its way.";
  stageHint.textContent = "THE STARS ARE ALIGNING";
  stage.classList.remove("is-revealed");
  stage.classList.add("is-opening");
  revealedCard.hidden = true;
  packWrap.hidden = false;

  window.setTimeout(() => {
    const card = chooseCard();
    const isNew = !collection.has(card.name);
    if (isNew) {
      collection.add(card.name);
      saveCollection();
    }
    displayCard(card, isNew);
    renderCollection(
      isNew
        ? `${card.name} ${storageUnavailable ? "discovered for this visit." : "added to your collection."}`
        : `${card.name} is already in your collection.`
    );
    stage.classList.remove("is-opening");
    stage.classList.add("is-revealed");
    revealedCard.hidden = false;
    buttonLabel.textContent = "OPEN ANOTHER PACK";
    buttonNote.textContent = "The next legend is only a pack away.";
    openButton.disabled = false;
    opening = false;
  }, 1050);
}

renderCollection();
openButton.addEventListener("click", openPack);
shareCardButton.addEventListener("click", shareCurrentCard);
collectionSearch.addEventListener("input", () => renderCollection());
collectionFilter.addEventListener("change", () => renderCollection());
clearCollectionButton.addEventListener("click", clearCollection);

collectible.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch") {
    return;
  }

  const bounds = collectible.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  collectible.style.setProperty("--tilt-x", `${(0.5 - y) * 12}deg`);
  collectible.style.setProperty("--tilt-y", `${(x - 0.5) * 12}deg`);
});

collectible.addEventListener("pointerleave", () => {
  collectible.style.setProperty("--tilt-x", "0deg");
  collectible.style.setProperty("--tilt-y", "0deg");
});