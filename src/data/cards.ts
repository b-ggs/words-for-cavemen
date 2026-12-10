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
Egg | Salted egg
Tree | Family tree
Rain | Rainbow
Sun | Sunblock
Star | Starfish
Bear | Teddy bear
Horse | Seahorse
Cow | Cowboy boots
Pig | Piggy bank
Duck | Rubber duck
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
Bridge | Footbridge
House | Haunted house
Tent | Circus tent
King | King-size bed
Queen | Drama queen
Ghost | Ghost story
Witch | Witch hat
Ring | Onion ring
Crown | Beauty pageant
Sword | Swordfish
Shield | Windshield
Gold | Gold medal
Coin | Coin toss
Bread | Garlic bread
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
Spoon | Teaspoon
Fork | Pitchfork
Knife | Butter knife
Plate | Plate number
Bowl | Toilet bowl
Box | Lunchbox
Bag | Sleeping bag
Lamp | Street lamp
Chair | Wheelchair
Desk | Front desk
Brush | Toothbrush
Comb | Honeycomb
Soap | Soap opera
Bath | Bubble bath
Sink | Kitchen sink
Light | Lighthouse
Wall | Great Wall of China
Roof | Roof deck
Floor | Dance floor
Stairs | Spiral staircase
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
Bone | Broken bone
Skin | Skinny jeans
Back | Backpack
Neck | Necklace
Thumb | Thumbs up
Knee | Kneepads
Pen | Penguin
Ink | Squid ink
Paint | Paintball
Glue | Glue stick
Paper | Paperclip
Tape | Masking tape
Map | Treasure map
Flag | Flagpole
Bell | Jingle bells
Drum | Drumstick
Horn | Unicorn
Song | Love song
Dance | Breakdance
Game | Board game
Card | Birthday card
Dice | Roll the dice
Kite | Kite string
Toy | Toy Story
Doll | Dollhouse
Block | Building blocks
Swing | Golf swing
Slide | Slideshow
Sand | Sandcastle
Wave | Microwave
Shell | Turtle shell
Rock | Rock and roll
Stone | Kidney stone
Cave | Caveman
Hill | Ant hill
Lake | Fishing rod
Sea | Seasick
Wind | Windmill
Storm | Brainstorm
Cloud | Rain cloud
Thunder | Thunderstorm
Sky | Skyscraper
Earth | Earthquake
Grass | Grasshopper
Rose | Rose gold
Seed | Sunflower seed
Root | Root beer
Farm | Farm animals
Fox | Arctic fox
Wolf | Werewolf
Owl | Night owl
Bat | Baseball bat
Bug | Ladybug
Ant | Anteater
Fly | Butterfly
Worm | Earthworm
Snake | Snakes and ladders
Shark | Shark attack
Whale | Killer whale
Crab | Crab claw
Mouse | Computer mouse
Rat | Lab rat
Bird | Early bird
Nugget | Chicken nuggets
Goat | Mountain goat
Sheep | Black sheep
Lion | Sea lion
Monkey | Monkey bars
Zoo | Zookeeper
Dragon | Dragonfly
Dino | Jurassic Park
Mammoth | Woolly mammoth
Club | Book club
Spear | Spearmint
Hunt | Scavenger hunt
Smoke | Smoke alarm
Ash | Ashtray
Coal | Charcoal
Hot | Hot chocolate
Cold | Cold shower
Wet | Wet market
Dry | Dry cleaning
Big | Big Bang
Small | Small talk
Fast | Fast food
Slow | Slow motion
Old | Old school
New | New Year's Eve
Up | Upside down
Down | Download
Left | Left-handed
Right | Copyright
High | High five
Low | Low battery
Red | Red carpet
Blue | Blue whale
Green | Greenhouse
Pink | Pink Panther
Black | Black hole
White | Whiteboard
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
Kiss | Flying kiss
Hug | Bear hug
Joke | Inside joke
Laugh | Laughing gas
Cry | Crybaby
Mad | Mad scientist
Wish | Birthday wish
Luck | Lucky charm
Lock | Padlock
Jail | Jailbreak
Cop | Police car
Thief | Car thief
Spy | Secret agent
Code | Zip code
Bomb | Time bomb
Gun | Water gun
Tank | Fish tank
Ship | Pirate ship
Space | Spaceship
Rocket | Rocket science
Robot | Robot vacuum
Ray | Stingray
Laser | Laser pointer
Screen | Screenshot
Web | Spider web
Net | Hairnet
Mail | Mailbox
Post | Post office
Bank | River bank
Cash | Cash register
Price | Price tag
Shop | Shoplifting
Store | Convenience store
Mall | Shopping mall
School | School of fish
Class | Class clown
Test | Taste test
Math | Quiz bee
Art | Art museum
Film | Horror film
Show | Talk show
Fame | Hall of Fame
Fan | Electric fan
Pop | Pop quiz
Guitar | Guitar solo
Band | Rubber band
Mic | Mic drop
Stage | Stage fright
Clown | Clownfish
Magic | Magic carpet
Trick | Card trick
Wand | Magic wand
Mask | Face mask
Hero | Superhero
Boss | Boss fight
Team | Team building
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
Race | Race car
Win | Win-win
Lose | Sore loser
Mango | Mango shake
Banana | Banana split
Palm | Palm tree
Pineapple | Pineapple juice
Garlic | Garlic rice
Chicken | Fried chicken
Pork | Pork chop
Beef | Corned beef
Shrimp | Tempura
Squid | Squid Game
Noodles | Instant noodles
Coffee | Coffee break
Juice | Orange juice
Sauce | Soy sauce
Pickle | Pickle jar
Chili | Hot sauce
Sugar | Sugar rush
Candy | Cotton candy
Grill | Grilled cheese
Oven | Oven mitts
Stove | Gas stove
Fridge | Fridge magnet
Spam | Spam email
Burger | Cheeseburger
Fries | Ketchup
Pizza | Pizza delivery
Spaghetti | Meatballs
Pot | Potluck
Kitchen | Cooking show
Typhoon | Eye of the storm
Flood | Flash flood
Umbrella | Folding umbrella
Volcano | Volcano eruption
Island | Island hopping
Beach | Beach resort
Mountain | Mountain climbing
River | River rafting
Lightning | Lightning bolt
Planet | Planet Earth
Mosquito | Bug spray
Lizard | Chameleon
Roach | Flying cockroach
Rooster | Wake-up call
Puppy | Puppy love
Turtle | Ninja Turtles
Buffalo | Buffalo wings
Jelly | Jellyfish
Tricycle | Training wheels
Taxi | Taxi meter
Ferry | Ferry terminal
Traffic | Traffic light
Gas | Gas station
Fare | Bus fare
Airport | Lost luggage
Gate | Boarding gate
Wallet | E-wallet
Load | Loading screen
Text | Group chat
Wifi | Wifi password
Battery | Power bank
Laptop | Online class
Selfie | Selfie stick
Mirror | Mirror selfie
TV | Game show
Radio | Radio DJ
Karaoke | Duet
Movie | Movie marathon
Ticket | Concert ticket
Concert | Front row
Basketball | Three-point shot
Court | Food court
Boxing | Boxing gloves
Chess | Checkmate
Billiards | Cue stick
Volleyball | Beach volleyball
Gym | Gym membership
Church | Choir
Candle | Birthday candle
Christmas | Christmas party
Exchange | Secret Santa
Firework | Fireworks show
Prom | Prom night
Wedding | Wedding ring
Baby | Baby shower
Twin | Identical twins
Cousin | Second cousin
Mom | Mother's Day
Dad | Dad joke
Uniform | School uniform
Recess | Lunch break
Teacher | Teacher's pet
Exam | Final exam
Grade | Report card
Project | Group project
Field | Field trip
Graduation | Graduation march
Office | Work from home
Shift | Night shift
Salary | Payday
Meeting | Video call
Sale | Midnight sale
Grocery | Grocery list
Market | Night market
Hospital | Emergency room
Doctor | Check-up
Medicine | Cough syrup
Dentist | Braces
Slipper | Flip-flops
Shirt | Polo shirt
Jeans | Ripped jeans
Towel | Face towel
Pillow | Pillow fight
Blanket | Bed sheets
Bucket | Bucket list
Broom | Broomstick
Trash | Trash talk
Plant | Plant mom
Garden | Rooftop garden
Window | Window shopping
Basket | Gift basket
Zombie | Zombie apocalypse
Vampire | Vampire bat
Prince | Prince Charming
Pirate | Treasure chest
Angel | Guardian angel
Alien | Alien invasion
Sweet | Sweet tooth
Watch | Wristwatch
Glasses | Sunglasses
Belt | Seatbelt
Cap | Baseball cap
Finger | Fingerprint
Lip | Lipstick
Nail | Nail polish
Belly | Belly button
Shoulder | Shoulder bag
Water | Waterfall
Bottle | Bottle cap
Bubble | Bubble gum
Chocolate | Dark chocolate
Cookie | Fortune cookie
Donut | Glazed donut
Bacon | Bacon and eggs
Ham | Hamburger
Lemon | Lemonade
Orange | Orange peel
Grape | Grapefruit
Melon | Watermelon
Straw | Strawberry
Toast | French toast
Pepper | Bell pepper
Tomato | Tomato soup
Potato | Mashed potato
Cereal | Breakfast
Dinner | Dinner date
Lunch | Packed lunch
Picnic | Picnic blanket
Camp | Campfire
Hike | Hiking boots
Hotel | Five-star hotel
Elevator | Elevator button
Park | Theme park
Ride | Roller coaster
Wheel | Ferris wheel
Balloon | Hot air balloon
Puzzle | Jigsaw puzzle
Video | Video game
Camera | Security camera
Photo | Photo booth
Music | Music video
Piano | Piano lessons
Color | Coloring book
Pencil | Pencil case
Love | Love letter
Name | Nickname
Number | Phone number
Word | Password
Truck | Fire truck
Jacket | Life jacket
Dress | Wedding dress
Suit | Spacesuit
Tie | Bow tie
Tiger | Tiger shark
Panda | Kung Fu Panda
Spider | Spider-Man
Fight | Food fight
`

export const CARDS: Card[] = RAW.trim()
  .split('\n')
  .map((line) => line.split('|').map((s) => s.trim()))
  .filter(([one, three]) => one && three)
  .map(([one, three], id) => ({ id, one, three }))
