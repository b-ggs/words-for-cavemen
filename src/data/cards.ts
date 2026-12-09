export interface Card {
  id: number
  /** The easy word. Worth 1 point. */
  one: string
  /** The harder word or phrase. Worth 3 points. */
  three: string
}

// Original deck. Each line is "1-point word | 3-point word".
// Add, remove or reorder freely: ids come from position, and saved games
// survive edits because they only store ids of cards already played.
const RAW = `
Apple | Apple pie
Bee | Spelling bee
Moon | Honeymoon
Fire | Fire drill
Snow | Snowboarding
Cheese | Cheesecake
Dog | Hot dog
Cat | Catwalk
Fish | Goldfish bowl
Egg | Easter egg hunt
Tree | Family tree
Rain | Rainbow
Sun | Sunscreen
Star | Starfish
Bear | Teddy bear
Horse | Seahorse
Cow | Cowboy boots
Pig | Piggy bank
Duck | Rubber duck
Frog | Leapfrog
Ball | Bowling ball
Hat | Top hat
Shoe | Horseshoe
Sock | Sock puppet
Bed | Bunk bed
Door | Doorbell
Key | Keyboard
Book | Bookworm
Clock | Alarm clock
Phone | Phone charger
Car | Car wash
Boat | Lifeboat
Train | Train station
Plane | Paper airplane
Bike | Bike helmet
Bus | School bus
Road | Road trip
Bridge | Drawbridge
House | Haunted house
Tent | Circus tent
King | King-size bed
Queen | Drama queen
Ghost | Ghost story
Witch | Witch hat
Ring | Onion ring
Crown | Crown jewels
Sword | Swordfish
Shield | Windshield
Gold | Gold medal
Coin | Coin toss
Bread | Gingerbread man
Milk | Milkshake
Corn | Popcorn
Nut | Coconut
Bean | Jelly bean
Pea | Peanut butter
Rice | Fried rice
Soup | Chicken noodle soup
Pie | Pie chart
Jam | Traffic jam
Salt | Salt shaker
Ice | Ice cream sandwich
Tea | Tea party
Cup | Cupcake
Pan | Pancake
Spoon | Spoonbill
Fork | Pitchfork
Knife | Butter knife
Plate | License plate
Bowl | Super Bowl
Box | Lunchbox
Bag | Sleeping bag
Lamp | Lava lamp
Chair | Wheelchair
Desk | Front desk
Brush | Toothbrush
Comb | Honeycomb
Soap | Soap opera
Bath | Bubble bath
Sink | Kitchen sink
Light | Lighthouse
Wall | Great Wall of China
Roof | Roof rack
Floor | Dance floor
Stairs | Stairway to heaven
Hand | Handshake
Foot | Football
Arm | Armchair
Leg | Leg day
Head | Headphones
Eye | Eye patch
Ear | Earring
Nose | Nosebleed
Mouth | Mouthwash
Tooth | Tooth fairy
Hair | Hair dryer
Heart | Heartbreak
Bone | Funny bone
Skin | Skinny jeans
Back | Backpack
Neck | Necklace
Thumb | Thumb war
Knee | Kneepads
Pen | Penguin
Ink | Squid ink
Paint | Paintball
Glue | Glue stick
Paper | Paperclip
Tape | Duct tape
Map | Treasure map
Flag | Flagpole
Bell | Jingle bells
Drum | Drumstick
Horn | Unicorn
Song | Swan song
Dance | Breakdance
Game | Board game
Card | Birthday card
Dice | Snake eyes
Kite | Kitesurfing
Toy | Toy Story
Doll | Dollhouse
Block | Writer's block
Swing | Golf swing
Slide | Slideshow
Sand | Sandcastle
Wave | Microwave
Shell | Shell shock
Rock | Rock and roll
Stone | Stepping stone
Cave | Caveman
Hill | Ant hill
Lake | Swan Lake
Sea | Seasick
Wind | Windmill
Storm | Brainstorm
Cloud | Cloud nine
Thunder | Thunderstorm
Sky | Skyscraper
Earth | Earthquake
Mud | Mud bath
Grass | Grasshopper
Leaf | New leaf
Rose | Rose-colored glasses
Seed | Sunflower seed
Root | Root beer
Farm | Farmers market
Barn | Barn owl
Fox | Arctic fox
Wolf | Werewolf
Owl | Night owl
Bat | Baseball bat
Bug | Ladybug
Ant | Anteater
Fly | Butterfly
Worm | Earthworm
Snake | Snakes and ladders
Shark | Loan shark
Whale | Killer whale
Crab | Crab cakes
Mouse | Computer mouse
Rat | Lab rat
Bird | Early bird
Chick | Chickpea
Goat | Scapegoat
Sheep | Black sheep
Lion | Sea lion
Monkey | Monkey wrench
Zoo | Petting zoo
Dragon | Dragonfly
Dino | Jurassic Park
Mammoth | Woolly mammoth
Club | Book club
Spear | Spearmint
Hunt | Scavenger hunt
Smoke | Smoke alarm
Ash | Ashtray
Coal | Lump of coal
Hot | Hot tub
Cold | Cold feet
Wet | Wet blanket
Dry | Dry cleaning
Big | Big Bang
Small | Small talk
Fast | Fast food
Slow | Slow motion
Old | Old school
New | New Year's Eve
Up | Upside down
Down | Downtown
Left | Left-handed
Right | Copyright
High | High five
Low | Low battery
Red | Red carpet
Blue | Blue whale
Green | Greenhouse
Pink | Pink Panther
Black | Black hole
White | White lie
Gray | Gray hair
Day | Daydream
Night | Nightmare
Time | Time travel
Week | Weekend
Year | Leap year
Sleep | Sleepwalking
Dream | Dream team
Nap | Kidnap
Robe | Bathrobe
Gift | Gift wrap
Party | Pajama party
Cake | Wedding cake
Smile | Smiley face
Kiss | Kiss cam
Hug | Bear hug
Joke | Inside joke
Laugh | Laugh track
Cry | Crybaby
Mad | Mad scientist
Wish | Wishbone
Luck | Lucky charm
Lock | Padlock
Jail | Jailbreak
Cop | Cops and robbers
Thief | Car thief
Spy | Spyglass
Code | Zip code
Bomb | Bath bomb
Gun | Water gun
Tank | Fish tank
Ship | Pirate ship
Space | Spaceship
Rocket | Rocket science
Robot | Robot vacuum
Ray | Stingray
Laser | Laser tag
Screen | Screenshot
Web | Spider web
Net | Hairnet
Mail | Chain mail
Post | Post office
Bank | River bank
Cash | Cash register
Price | Price tag
Shop | Shoplifting
Store | Grocery store
Mall | Shopping mall
School | School of fish
Class | Class clown
Test | Taste test
Math | Mathlete
Art | Art museum
Film | Horror film
Show | Talk show
Fame | Hall of Fame
Fan | Ceiling fan
Pop | Pop quiz
Jazz | Jazz hands
Band | Rubber band
Mic | Mic drop
Stage | Stage fright
Clown | Clown car
Magic | Magic carpet
Trick | Hat trick
Wand | Magic wand
Mask | Face mask
Cape | Cape Cod
Hero | Superhero
Boss | Boss fight
Team | Tag team
Goal | Goalkeeper
Golf | Mini golf
Ski | Jet ski
Swim | Swimsuit
Pool | Car pool
Run | Home run
Jump | Jump rope
Kick | Kickboxing
Punch | Fruit punch
Hit | Hit-and-run
Race | Rat race
Win | Win-win
Lose | Sore loser
`

export const CARDS: Card[] = RAW.trim()
  .split('\n')
  .map((line) => line.split('|').map((s) => s.trim()))
  .filter(([one, three]) => one && three)
  .map(([one, three], id) => ({ id, one, three }))
