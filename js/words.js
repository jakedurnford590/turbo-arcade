export const LEVELS = ['Easy', 'Medium', 'Hard', 'Expert'];
// Each row progresses from familiar short words to trickier spellings.
const rows = {
  'Cars and racing': [
    'car|It can take you to school.|It has seats and four wheels.;van|It carries things.|A delivery driver fills it with boxes.;lap|Round you go!|One trip round the race track.',
    'brake|It helps you stop.|Press this pedal to slow a car.;wheel|It spins.|A tyre fits around it.;track|Racers follow it.|Cars race round this path.',
    'helmet|It keeps you safe.|Wear it on your head to race.;engine|It makes power.|Lift the bonnet to find it.;circuit|It loops back.|Drivers race laps around it.',
    'steering|It changes direction.|Turn the wheel to do this.;gearbox|It helps change speed.|The gears live inside it.;suspension|It softens bumps.|Springs near the wheels are part of it.'],
  Animals: [
    'cat|It likes a nap.|It purrs and says meow.;dog|It likes walks.|It wags its tail and barks.;pig|It lives on a farm.|It has a snout and says oink.',
    'zebra|It eats grass.|It looks like a horse with stripes.;sheep|It has a warm coat.|Its wool can make a jumper.;otter|It loves rivers.|This furry swimmer eats fish.',
    'penguin|It slides on ice.|This bird swims but cannot fly.;giraffe|It eats leaves.|It has a very long neck.;badger|It digs a home.|Its face has black and white stripes.',
    'hedgehog|It curls into a ball.|Its back is covered in spines.;crocodile|It waits in rivers.|This long reptile has a toothy grin.;kangaroo|It lives in Australia.|Its baby rides in a pouch.'],
  Dinosaurs: [
    'egg|A baby grows inside.|A baby dinosaur cracks its shell.;dig|Look in the soil.|Use a spade to do this.;leg|It helps you move.|A giant dinosaur stood on four of these.',
    'bone|It is inside a body.|Lots of these make a skeleton.;tail|It trails behind.|A dinosaur could swing this long part.;claw|It can scratch.|A sharp nail on a dinosaur toe.',
    'fossil|A clue from long ago.|An old bone or print saved in rock.;skeleton|It gives a body shape.|All the bones joined together.;footprint|It marks a path.|A foot left this shape in mud.',
    'triceratops|It ate plants.|It had three horns on its face.;stegosaurus|It had a spiky tail.|Tall plates lined its back.;diplodocus|It was very long.|This plant eater had a whip-like tail.'],
  Space: [
    'sun|It warms us.|Our nearest star shines by day.;sky|Look up outside.|Clouds float across it.;star|It shines far away.|It twinkles in the night sky.',
    'moon|Look up at night.|It goes around Earth.;comet|It travels in space.|This icy traveller grows a bright tail.;orbit|Round and round.|The path of a moon around a planet.',
    'planet|It travels round a star.|Earth and Mars are examples.;rocket|It blasts off.|It carries people into space.;gravity|It pulls things.|It makes a dropped apple fall.',
    'astronaut|They train to fly.|They wear a suit to work in space.;telescope|Look through it.|It helps you see faraway stars.;satellite|It circles Earth.|It can send pictures of clouds from space.'],
  Food: [
    'jam|It is sticky.|Spread this sweet fruit food on toast.;pea|It is small and green.|It grows with others in a pod.;bun|A baker makes it.|A small round bread roll.',
    'apple|It grows on trees.|This crunchy fruit has a core.;toast|It starts as bread.|It pops up warm and crisp.;grape|It grows in bunches.|A raisin is a dried one.',
    'carrot|It grows underground.|A crunchy orange root.;banana|Peel it first.|A long curved yellow fruit.;yoghurt|Keep it cold.|A smooth milky food eaten with a spoon.',
    'spaghetti|It comes from Italy.|Long thin pasta you twirl.;pineapple|It has a leafy top.|Spiky outside and sweet yellow inside.;sandwich|Take it on a picnic.|A filling between slices of bread.'],
  Sports: [
    'run|Use your feet.|Move faster than a walk.;net|It is full of holes.|A ball hits it behind the goal.;bat|Hold the handle.|Use it to hit a cricket ball.',
    'goal|Teams aim for it.|Kick the ball in here to score.;swim|Get in the water.|Move through a pool with arms and legs.;team|Play together.|A group of players on one side.',
    'tennis|It uses a racket.|Hit a small yellow ball over a net.;hockey|It uses sticks.|Push the ball into the goal with a stick.;cricket|It has wickets.|A bowler sends a ball to a batter.',
    'football|Two teams play.|Kick the ball past the keeper.;gymnastics|It needs balance.|Try rolls and leaps on a mat.;badminton|It uses a net.|Hit a shuttlecock with a racket.'],
  'Everyday objects': [
    'cup|It holds a drink.|Pick it up by its handle.;pen|Use it on paper.|It writes with ink.;bag|Put things inside.|Carry your kit in it.',
    'chair|It has a back.|Pull it up to a table and sit.;clock|It can tick.|Its hands show the time.;brush|It has bristles.|Use it to tidy your hair.',
    'pencil|It makes marks.|Sharpen the tip to draw.;mirror|Look at it.|Your own face looks back.;kettle|It gets hot.|It boils water for tea.',
    'umbrella|Open it outside.|Hold it overhead in the rain.;scissors|Two blades meet.|Use the finger holes to cut paper.;calendar|It has dates.|Find your birthday on its pages.']
};
export const categories = ['Mixed words', ...Object.keys(rows)];
export const bank = Object.entries(rows).flatMap(([category, levels]) =>
  levels.flatMap((row, index) => row.split(';').map(entry => {
    const [word, ...clues] = entry.split('|');
    return {word, clues, category, level:LEVELS[index]};
  })));

export function chooseWord(category, level, recent) {
  const pool = bank.filter(w => w.level === level && (category === categories[0] || w.category === category));
  const unseen = pool.filter(w => !recent.includes(w.word));
  if (!unseen.length) return pool.reduce((old, w) => recent.lastIndexOf(w.word) < recent.lastIndexOf(old.word) ? w : old);
  return unseen[Math.floor(Math.random()*unseen.length)];
}
