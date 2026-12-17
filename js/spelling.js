import {bank} from './words.js';

// Curated everyday British English, including common inflected forms.
const everyday = `
aardvark aardvarks above acorn acorns across actor actors aerodrome aerodynamic aerodynamics aeroplane aeroplanes after
afternoon afternoons again against alarm alarms album albums alien aliens allosaurus almond almonds almost
alone along alpaca alpacas already also aluminium always ambulance ambulances among anchor anchors angel
angels angry animal animals ankle ankles ankylosaurus another ant ants anyone anywhere apple apples
apricot apricots april apron aprons aquarium aquariums archway archways arm armchair armchairs arms around
arrow arrows artist astronaut astronauts ate atom atoms attic attics august aunt aunts autumn
autumnal autumns avocado avocados awake award awards away axle axles babies baby babyhood babyhoods
back backpack backpacks bacon badge badger badges bag bagel bagels bagpipe bagpipes bags bake
baked bakery baking basket basketball basketballs baskets bat bath baths bathtub bathtubs baton batons
bats battery bay bays beach beaches bead beads beak beaks beam beams bean beans
bear beard beards bears beautiful beaver beavers because bed bedroom bedrooms bee beef bees
beetle beetles before behaviour behaviours behind bell bells below belt belts bench benches berries
berry beside besides best better between bib bibs bicycle bicycles bike bikes bill bills
bin bins bird birds birthday birthdays biscuit biscuits black blackberries blackberry blanket blankets blast
blasts blend blends blind blinds blob blobs block blocks bloodhound bloodhounds bloom blooms blossom
blossoms blue blueberries blueberry board boards boat boats bobble bobbles bobsleigh bobsleighs bodyguard bodyguards
bolt bolts bonnet bonnets book bookmark bookmarks books bookshelf bookworm bookworms boot boots border
borders both bottle bottles bottom boulder boulders bowl bowls box boxes bracelet bracelets brachiosaurus
bracket brackets brain brains branchlet branchlets brave bread breadboard breadboards breakfast breakfasts breakwater breakwaters
breeze breezes brick bricks bride brides bridge bridges bridle bridles bright broccoli broom brooms
brother brothers brown brush brushes bubble bubbles bucket buckets buckle buckles bud budget budgets
buds buffalo bug build builder building builds built bulb bulbs bulldog bulldogs bullet bullets
bumper bumpers bun bundle bunnies bunny buns burrow burrows bus buses bush bushes bushland
bushlands busy butter buttercup buttercups butterflies butterfly button buttons by cabbage cabin cabinet cabinets
cabins cable cables cage cages cake cakes calf calfskin calfskins calm calves camel camels
camera cameras campsite campsites canal canals cancelled cancelling candle candles cane canes cannon cannons
canoe canoes canopy cap cape capes caps captain captains car caravan caravans card cardigan
cardigans cardinal cardinals careful careless carpet carpets carried carries carrot carrots carry carrying cars
cart carton cartons cartoon cartoons carts castle castles cat catch catching caterpillar caterpillars cats
caught cauliflower cave cavern caverns caves ceiling ceilings celery cellar cellars cello cellos centre
centred centrepiece centres centring cereal cereals chain chains chair chairs chalkboard chalkboards champion champions
chance chances chapter chapters chart charts check checked checking cheek cheeks cheese cheetah cheetahs
chef chefs cheque cheques cherries cherry cherrywood chess chest chestnut chestnuts chests chick chicken
chickens chicks child children chin chins chip chips chocolate choir choirs choose choosing chord
chords chose chosen church churches circle circles circus cities city cityscape cityscapes civilisation clam
clams clap clapped clapping class classes classmate classmates claw claws clean cleat cleats clever
cliff cliffs cloak cloaks clock clocks close closed closing cloud clouds cloudy clown clowns
club clubs coach coaches coalfield coalfields coast coasts coat coats cob cobs cobweb cobwebs
coconut coconuts cocoon cocoons codpiece codpieces coffee coffees coin coins cold collar collars colour
coloured colourful colouring colourless colours comb combs comet comets comic comics concert concerts cone
cones container continent continents cook cooked cookie cookies cooking cool cord cork corks corner
costume costumes cot cots cottage cottages cottonwood cottonwoods counter counters countries country couple coupon
coupons court courts courtyard courtyards cousin cousins cover covers cow cows crab crabs cradle
cradles craft crafts cranberries crane cranes crater crayon crayons cream creams creek creeks cricket
crickets crisps crocodile crocodiles croissant croissants crop crops crossbar crossbars crossing crown crowns crumb
crumbs crumpet crumpets crust crusts crystal crystals cube cubes cucumber cucumbers cup cupboard cupboards
cupcake cupcakes cups curious curtain curtains curve curves cushion cushions custard cycle cycles dad
daddy daffodil daffodils dam damp dams dance danced dancing dandelion dandelions danger dangers dark
dart darts date dates daughter daughters day daydream daydreams days deal deals december deck
decks decoration decorations deer deerhound deerhounds defence dentist dentists desert deserts design designs desk
desks dessert desserts detective detectives diamond diamonds diaries diary dictionaries dictionary difference differences different
difficult digit digits dinner dinosaur dinosaurs direction dirty disc discs dish dishes dock docks
doctor doctors document documents dog dogs doll dolls dolphin dolphins dome domes donkey donkeys
doodle doodles door doormat doormats doors dot dots double doubles doughnut doughnuts dove doves
down downpour downpours dragon dragonflies dragonfly dragons drain drains drank draw drawing drawn draws
dream dreaming dreams dreamt dress dresses dressmaker dressmakers drew drill drills drink drinking drinks
drip drips drive driven driver driving drop drops drove drum drums dry duck duckling
ducklings ducks dull dune dunes dungeon dungeons dustbin dustbins duvet duvets each eagle eagles
ear early earring earrings ears earthworm earthworms easel easels easy eat eaten eating eats
echo echoes edge edges eel eels effect effects effort efforts egg eggs eight eighteen
eighty elbow elbows elder elders element elements elephant elephants eleven elf elm elms elves
emerald emeralds empty end ends engine engineer engineers engines enough entrance entrances envelope envelopes
equator equators even event events ever every everyone everything everywhere example examples excited exercise
exercises exit exits expert eyebrow eyebrows eyelid eyelids fabric fabrics face fact factor factors
facts fair fairground fairgrounds fairies fairs fairy fairyland fairylands falcon falcons fall falls families
family fan fang fangs fans far farm farms fast fastener fasteners father fathers fault
faults favourite favourites feather feathers feature features february feet fern ferns festival festivals fetch
fetched fetching few field fields fifteen fifty fig figs figure file film films filter
filters fin find finding finds finger fingers fins fir fire fireball fireballs firework fireworks
firs first fish fishbowl fishbowls fist fists five fix fixed fixing flag flags flame
flames flamingo flamingos flap flapjack flapjacks flaps flare flares flashcard flashcards flask flasks flat
flats flavour flavours fleet fleets flew flight flights float floats flock flocks flood floods
floor floors floss flour flower flown flute flutes fly flying foal foals foot football
footballer footballers footballs footpath footpaths footprint footprints forest forests forever fork forks form forty
fossil fossils found fountain fountains four fourteen fox foxes frame frames freckle freckles friday
friend friendly friends frog frogs from front frost frosty fruit fruits fuel fuels full
funnel funnels funny furball furballs further gable gables gadget gadgets gain galaxy garden gardens
garment garments gate gates gave gazelle gazelles gear gears gecko geckos geese gem gems
general generals genius gentle germ germs gesture gestures ghost ghosts giant giants gift gifts
giggle giggles gill gills giraffe giraffes girlfriend girlfriends give given giving glacier glaciers glad
glance glances glass glasses globe globes glove gloves gnome gnomes goal goalkeeper goalkeepers goals
goat goats goblin goblins goldfish goose gorilla gorillas gown gowns grade grades grain grandad
grandads grandchild granddad granddads grandfather grandfathers grandma grandmas grandmother grandmothers grandparent grandparents grape grapefruit
grapefruits grapes grasshopper grasshoppers grate grates graveyard graveyards green greenhouse greenhouses grew grey greyhound
greyhounds grid grids grille grilles grin grins grip grips group groups grow growing grown
guard guardian guardians guards guide guides guitar guitars gull gulls gumdrop gumdrops gymnast gymnasts
habit habitat habitats habits haddock haddocks hair hairband hairbands haircut haircuts hairs half hall
halls halo halos halves ham hamburger hamburgers hammer hammock hammocks hams hamster hamsters hand
handbag handbags handle handles handrail handrails hands handshake handshakes happy harbour harbours hard hare
hares harmony harp harps harvest harvests hat hatchback hatchbacks hats hawk hawks haystack haystacks
hazelnut hazelnuts head headband headbands headlamp headlamps headphone headphones headrest headrests heads heap heaps
hear heard hearing heart hearts heatwave heatwaves heavy hedge hedgehog hedgehogs hedges heel heels
helicopter helicopters helmet helmets help helped helpful helping hen hens herb herbs herd herds
here hero heroes heroism heroisms herring herrings hid hidden hide hideout hideouts hiding highland
highlands hill hills hillside hillsides hinge hinges hip hippopotamus hippopotamuses hips hive hives hobbies
hobby hole holes holiday holidays hollyhock hollyhocks home homes honest honey honeybee honeybees honeypot
honeypots honour hood hoods hook hooks hoop hoops hop hopeful hopped hopping horn horns
horse horses horseshoe horseshoes hose hoses hospital hospitals host hosts hot hotel hotels hour
hours house houseboat houseboats household households houses hovercraft hovercrafts hug huge hugs human humans
humbug humbugs hummingbird hummingbirds humour hunchback hunchbacks hungry hurdle hurdles hurricane hurricanes hurried hurry
hurrying hut huts hydrant hydrants iceberg icebergs icicle icicles icon icons icy idea ideas
igloo igloos iguana iguanas image images impact inchworm inchworms infant infants ingredient ingredients injection
injections inlet inlets inside instrument instruments into inventor inventors invitation iron irons island islands
item items jackdaw jackdaws jacket jackets jaguar jaguars jailbird jailbirds january jar jars jaw
jaws jay jays jellies jelly jellybean jellybeans jellyfish jersey jerseys jet jets jewel jewellery
jewels jigsaw jigsaws job jobs jockey jockeys joint joints joke jokes jolly journal journals
journey journeys judge jug jugs juice juices july jump jumped jumper jumping jumps junction
junctions june jungle jungles junior juniors just kangaroo kangaroos kayak kayaks keeper kennel kennels
kerb kerbs kernel kernels kettle kettles key keyboard keyboards keyhole keyholes keyring keyrings keys
kick kicks kid kidney kidneys kids kilogram kilograms kilometre kilometres kind kinds king kingdom
kingdoms kings kiosk kiosks kiss kisses kit kitchen kitchens kite kites kits kitten kittens
kiwi kiwis knee kneecap kneecaps knees knife knight knights knives knot knots koala koalas
label labour lace laces ladder ladies ladle ladles lady ladybird ladybirds lake lakes lamb
lambs lamp lamps lantern lanterns lap laps laptop laptops large lark larks last latch
late laugh laughed laughing laughs launchpad launchpads lawn lawns layer lazy leader leaf learn
learned learner learners learning learnt least leaves ledge ledges leek leeks left leg legend
legends legs lemon lemonade lemons leopard leopards less lesson lessons letter lettuce lettuces level
levels lever levers libraries library licence licences lid lids life lifeboat lifeboats lifeguard lifeguards
lift lifts light lightbulb lightbulbs lighthouse lighthouses lights like liked liking limb limbs lime
limes limit limits line lines link links lion lions lip lips liquid liquids list
listen listened listening litre litres little lives lizard lizards loaf loan loans loaves lobster
lobsters lock locks log logs lollipop lollipops long look looked looking loop loops lord
lorries lorry lorryload lorryloads lose losing lost lot lots loud lounge lounges love lovebird
lovebirds loved lovely loving lucky lunch lunchbox lunchboxes lunches lung lungs machine machines made
magazine magazines magician magicians magnet magnets maid maids mainland mainlands make maker makers makes
making mammal mammals mammoth mammoths man mango mangoes manhole manholes manoeuvre manoeuvring manor manors
many map maps marble marbles march mare mares margin margins market markets marmot marmots
marshland marshlands mask masks mast masts mat match matches matchstick matchsticks mate material materials
mates mats may meadow meadows meal meals measure measures meat medal medals meerkat meerkats
melon melons member memories memory men mentor mentors menu menus message messages messy metal
metals meteor meteorite meteorites meteors metre metres mice microphone microphones microscope microscopes middle middles
milestone milestones milk mill millipede millipedes mills mime mimes mind minds mineral minerals miniature
miniatures minnow minnows mint mints minute minutes mirror mirrors mitten mittens mix mixed mixer
mixers mixing model modelled modelling models module modules mole moles moment moments monday monitor
monitors monkey monkeys monster monsters month months moon moonbeam moonbeams moons moose mop mops
more morsel morsels mosaic mosaics mosquito moss most moth mother moths motor motorbike motorbikes
motors motorway motorways mound mounds mountain mountaineer mountaineers mountains mouse mousepad mousepads moustache mouth
mouths move muffin muffins mug mugs mule mules mum mummies mummy mums mural murals
muscle muscles mushroom mushrooms musician musicians mussel mussels nail nails name narrow narwhal narwhals
nation naturalist near neck necklace necklaces necks nectarine nectarines needle needles neighbour neighbourhood neighbourhoods
neighbours nest nests net nets network networks never new newborn newborns newspaper newspapers next
night nightingale nightingales nightmare nightmares nights nine nineteen ninety ninja ninjas nod nods noise
noises noisy noodle noodles north northeast northwest nose noses note notebook notebooks nothing notice
notices november number nurse nurses nut nutmeg nutmegs nuts oak oaks oar oars oat
oats object objects oboe oboes obstacle obstacles occasion occasions ocean oceans octagon octagons october
octopus octopuses odour odours of off offence offer office officer offices often oilfield oilfields
old olive olives omelette omelettes once one onion onions only onto open opened opening
opera operas opinion opinions opponent opponents opposite orange orangeade oranges orbit orbits orchard orchards
orchid orchids order orders organ organisation organise organised organising organism organisms organs ornament ornaments
osprey ospreys other otter otters ounce ounces out outing outside oven ovens over owl
owls own owner owners ox oxbow oxbows oxen oyster oysters pace paces pack packet
packets paddle paddles paddock paddocks page pages pail pails paint painted painting pair pairs
palace palaces palm palms pan pancake pancakes panda pandas pane panel panels panes pans
panther panthers pantomime pantomimes paper papers parcel parcels parent parents park parks parrot parrots
part parties partner partners party passcode passcodes passenger passengers passport passports pasta pastas path
paths patient patients pattern patterns pause pauses pavement pavements paw paws payment payments pea
peach peaches peacock peacocks peak peaks peanut peanuts pear pearl pearls pears peas pebble
pebbles pedal pedals pedestrian pedestrians peg pegs pelican pelicans pen pencil pencils pendant pendants
penguin penguins pennyworth pens people pepper perfume perfumes perhaps period periods person persons pet
petal petals pets photograph photographs piano pianos picnic picnics picture pictures pie piece pieces
pies pig pigeon pigeons piglet piglets pigs pile pillow pillows pilot pilots pin pineapple
pineapples pink pins pipeline pipelines pirate pirates pirouette pirouettes pit pitchfork pitchforks pits pizza
pizzas place plan plane planes planet planets plank planks plans plant planted planting plaster
plasters plate plates platform platforms play played playground playgrounds playing playmate playmates playroom playrooms
plaza plazas plea pleas pleat pleats plough ploughs plug plugs plum plume plumes plums
pocket pockets pod pods poem poems poet poets point points polar pole poles polite
poncho ponchos pond ponds ponies pony ponytail ponytails pool pools popcorn poppyseed poppyseeds porcupine
porcupines pork porpoise porpoises porridge port porter porters portrait portraits ports position positions post
postcard postcards poster posters posts pot potato potatoes pots pound powder powders powerboat powerboats
practice practices practise practised practising prawn prawns present presents president presidents pretzel pretzels price
prices prince princes princess princesses print printer printers prize prizes problem problems product products
professor professors programme programmes project projects promise promises prospect prospects protector protectors proton protons
proud pterodactyl pudding puddings puddle puddles puffin puffins pull pulled pulling pullover pullovers pulse
puma pumas pumpkin pumpkins punchbag punchbags pupil pupils puppet puppets puppies puppy purchase purchases
purple purpose purposes purse purses push pushed pushing puzzle puzzles pyjamas pyramid pyramids python
pythons quail quails quarter quarters queen queens quest question questions quests queue queued queuing
quick quiet quill quills quilt quilts quite quote rabbit rabbits race raced races racetrack
racetracks racing racket rackets radar radars radiator radiators radio radios raft rafts rag rags
rail railing railway railways rain rainbow rainbows raincoat raincoats raindrop raindrops rains rainy raisin
raisins rake rakes ram ramp ramps rams ran range ranges rap rapier rapiers raps
raspberries raspberry rat rather rats rattle rattles raven ravens ray rays razor razors read
reader reading ready realise realised really reason reasons receipt receipts recipe recipes recognise recognised
recognising record records rectangle rectangles red redwood redwoods reed reeds reef reefs reel reels
referee referees reflection reflections reflector reflectors refrigerator refrigerators region regions relative relatives relay report
reptile reptiles rescue rescues reservoir reservoirs rest restaurant restaurants rests result results reward rhino
rhinoceros rhinoceroses rhinos rib ribbon ribbons ribs rice riddle riddles ride rider rides ridge
ridges riding rifle rifles right ring rink rinks ripple ripples road roads roadway roadways
roar roars roast roasts robe robes robin robins robot robots rock rocket rockets rocks
rod rode rodent rodents rods role roles roll roller rollers roof roofs room rooms
root roots rope ropes rose roses rotor rotors rough round rounds route row rows
rubber rug rugs ruler rulers rumour run runner runners running runway runways sack sacks
sad saddle safari safaris safe said sail sailor sailors sails salad salads sale sales
salmon salt sample samples sandal sandals sandcastle sandcastles sandpit sandpits sandwich sandwiches sang sapphire
sapphires sardine sardines sat satellite satellites saturday saucepan saucepans sausage sausages saw say saying
says scale scales scarecrow scarecrows scent scheme schemes scholar scholars school schoolmate schoolmates schools
scoop scoops score scoreboard scoreboards scramble scrambles scrapbook scrapbooks screen screens screw screwdriver screwdrivers
screws scribble scribbles script scripts sculpture sculptures sea seagull seagulls seahorse seahorses seal seaport
seaports searchlight searchlights season seasons seat seatbelt seatbelts seats second seconds secret secrets section
sections see seed seedling seedlings seeds seeing seen segment segments semicircle semicircles sense senses
sentence sentences september serpent serpents servant servants server servers session sessions set sets seven
seventeen seventy several shadow shadows shampoo shampoos shape shard shards share shared shares sharing
shark sharks shawl shawls shed sheds sheep shelf shell shellfish shells shelter shelters shelves
shepherd shepherds shield shields shift shifts shin shins shiny ship shipmate shipmates shirt shirts
shock shocks shoe shoelace shoelaces shoes shoot shoots shop shops shore shores short shortcut
shortcuts shoulder shout shovel shovels shower shrub shrubs shuffle shuffles shutter shy sibling siblings
side sign signal signals signature signatures silhouette silhouettes sill sills silly sing singer singing
sink sinks siren sirens sister sisters sit site sites sitting six sixteen sixty size
skate skateboard skateboards skater skates skeleton skeletons sketchbook sketchbooks ski skill skills skin skins
skip skipped skipper skipping skips skirt skirts skis slab slabs sleep sleeping sleepy sleeve
sleeves sleigh sleighs slept slice slices slide slides slope slopes slot slots slow slug
slugs slumber slumbers smallholder smallholders smartphone smartphones smell smells smile smiled smiles smiling smock
smocks smooth snail snails snake snakes snap snaps snapshot snapshots snare snares snowball snowballs
snowboard snowboards snowflake snowflakes snowy sock socks sofa sofas soft soldier soldiers sole solo
solos solution solutions someone something sometimes somewhere son song songs songwriter songwriters sons soon
sound sounds soup source sources south southeast southwest souvenir souvenirs space spacecraft spacecrafts spaces
spade spades span spaniel spaniels spans spare spares spark sparkle sparkles sparks sparrow sparrows
speak speaking spear spears speck specks spectacle spectacles speedboat speedboats speedometer speedometers spell spelled
speller spelling spells spelt sphere spheres spider spiders spike spikes spill spin spinach spine
spines spins spiral spirals spirit spirits splinter split splits spoke spoken sponge sponges sponsor
sponsors spoon spoons sport sports spot spots sprain sprains spray sprays spread spreads spring
springs sprinkle sprinkles sprint sprints sprout sprouts spur spurs squad squads square squares squash
squid squirrel squirrels stable stables stack stacks stadium stadiums staffroom staffrooms stage stages stair
stairs stake stakes stall stallion stallions stalls stamp stamps stand standing stands star starfish
stars start started starting starts station stations statue statues steamroller steamrollers stem stems step
steps stew stick sticks still stone stones stood stool stools stop stopped stopping stops
store stores stories storm storms stormy story stove stoves strap straw strawberries strawberry straws
stream streams street streetlamp streetlamps streets strip stripe stripes stroke strokes strong structure student
students studio studios stump stumps submarine submarines suburb suburbia suburbs sugar suit suitcase suitcases
suits summer summit summits sun sunbeam sunbeams sunday sunflower sunflowers sung sunny sunrise sunrises
suns sunset sunsets superhero supper suppertime surface surfaces surgeon surgeons surname surnames surprise surprises
survey swallow swallows swam swamp swamps swan swans sweep sweeps sweet sweets swim swimmer
swimming swing swings swirl swirls switchboard switchboards swoop swoops sword swords syllable syllables symbol
symbols system systems table tables tablet tablets tadpole tadpoles tag tags tail tailor tailors
take taken taking tale talent talents tales talk talks tall tambourine tambourines tangerine tangerines
tank tanks tap tape tapes taps target targets task tasks taste tastes taught taxi
taxis tea teach teacher teaching team teammate teammates teams teapot teapots tear teardrop teardrops
tears teaspoon teaspoons teddies teddy teeth telephone telephones telescope telescopes television televisions temper tempers
temple temples ten tenant tenants tent tentacle tentacles tents term terminal terminals terms terrace
terraces test tests textbook textbooks texture textures than thank thanked thanking that the theatre
theatres their them theme themes then there thermometer thermometers these they thick thimble thimbles
thin thing things think thinking third thirsty thirteen thirty this thistle thistles thorn thorns
those thought thoughts thread three threw thrill thrills throat throats throne through throughout throw
throwing thrown thumb thumbs thunderbolt thunderbolts thunderstorm thunderstorms thursday tick ticket tickets ticks tide
tides tidy tiger tigers tile tiles time times timetable timetables tin tins tiny tip
tips tired toad toads toast today together token tokens tomato tomatoes tomorrow tongue tongues
tonic tonics tonight took tool toolkit toolkits tooth toothpick toothpicks top topic topics tops
torch torches torchlight torchlights tornado tornados tortoise tortoises total totals toucan toucans tour tourist
tourists tournament tournaments tours towards towel towels tower town towns toy toys track tracks
tractor tractors trade trades trail trailer trails train trainer trainers tram trampoline trampolines trams
transfer transfers trap traps travelled traveller travellers travelling tray trays treasure treasures treat treats
tree trees trek treks triangle triangles trick tricks tricycle tricycles tried tries trip tripod
tripods trips trolley trolleys troop troops trousers trout truck trucks trumpet trumpets trunk trunks
try trying tub tube tubes tubs tuesday tulip tulips tumble tumbles tumbleweed tunnel tunnels
turbine turbines turkey turkeys turn turned turning turnip turnips turns turquoise turtle turtles twelve
twenty twice twig twigs twin twins twist twists two type tyrannosaurs tyrannosaurus tyre tyres
under underneath unicorn unicorns unicycle unicycles uniform uniforms union unit universe universes until update
updates upon upstairs urn urns usually utensil utensils valley valleys value valve valves vampire
vampires van vanilla vanillas vans vase vases vegetable vegetables vehicle vehicles velociraptor vendor vendors
vent venture ventures veranda verandas verb verbs verse version versions very vessel vessels vest
vests vet vets video videos view views village villages vine vines violet violets violin
violins visitor visitors voice voices volcano volcanos vote vowel vowels voyage voyages vulture vultures
waist waistcoat waistcoats waists walk walked walking walks walkway walkways wall wallet wallets wallpaper
wallpapers walls walnut walnuts wand wands wardrobe wardrobes warehouse warehouses warm warning warnings warrior
warriors wart warts wash washbasin washbasins washed washer washers washing wasp wasps wastebasket wastebaskets
watch watched watching watchmaker watchmakers water watercolour watercolours waterfall waterfalls waterway waterways wave waves
waxwork waxworks weak weapon weapons weasel weasels weathercock weathercocks web webs wedding weddings wedge
wedges wednesday weed weeds week weekday weekdays weekend weekends weeks weight welcome well wells
west wet whale whales what wheel wheelbarrow wheelbarrows wheelchair wheelchairs wheels when where which
while whisk whisks whisper whispers whistle whistleblower whistleblowers whistles white whiteboard whiteboards who whole
wholes why wick wicket wickets wicks wide wife wig wiggle wiggles wigs will willow
willows win wind windmill windmills window windows winds windscreen windscreens windy wing winning winter
wire wires wish wishbone wishbones wishes wit with within without wits wives wizard wizards
wolf wolves woman womanhood womanhoods women won wonder wonders wood woodland woodlands woodpecker woodpeckers
woods woollen woolly word worker workers workshop workshops worktop worktops world worlds worm worms
wound wounds wrap wrapper wrappers wraps wreath wreaths wreck wrecks wren wrens wristband wristbands
write writer writes writing written wrote xylophone xylophones yacht yachts yak yaks yam yams
yard yards yarn yarns yawn yawns year years yellow yellowhammer yellowhammers yesterday yeti yetis
yoghurt yoghurts yoke yokes yolk yolks you young youngster youngsters your youth youths zebra
zebras zero zeros zigzag zigzags zip zips zone zoo zoos
`;
const dictionary = new Set([...everyday.trim().split(/\s+/), ...bank.map(entry=>entry.word)]);
export function recognised(word) { return dictionary.has(word.toLowerCase()); }

// Optimal string alignment: a swapped pair of letters costs one edit.
function distance(a,b) {
  let previous=Array.from({length:b.length+1},(_,i)=>i), older;
  for(let i=1;i<=a.length;i++){
    const row=[i];
    for(let j=1;j<=b.length;j++){
      row[j]=Math.min(previous[j]+1,row[j-1]+1,previous[j-1]+Number(a[i-1]!==b[j-1]));
      if(i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1]) row[j]=Math.min(row[j],older[j-2]+1);
    }
    older=previous; previous=row;
  }
  return previous[b.length];
}
export function suggestions(input) {
  const word=input.toLowerCase(), limit=word.length<5?1:2;
  const matches=[];
  for(const candidate of dictionary){
    if(Math.abs(word.length-candidate.length)>limit) continue;
    const edits=distance(word,candidate);
    if(edits<=limit && edits>0) matches.push({candidate,edits});
  }
  return matches.sort((a,b)=>a.edits-b.edits ||
    Number(b.candidate[0]===word[0])-Number(a.candidate[0]===word[0]) ||
    Math.abs(a.candidate.length-word.length)-Math.abs(b.candidate.length-word.length) ||
    a.candidate.localeCompare(b.candidate)).slice(0,5).map(m=>m.candidate);
}
