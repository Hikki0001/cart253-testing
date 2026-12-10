/**
 * Yume Nikki-Like
 * Matteo Edmonds-Tiano
 * 
 * 
 * Explore the different worlds you might learn something about yourself
 * 
 */

"use strict";

/**
 * canvas size and the art is 384 by 288 so its times 2 
 * to make the pixels stay big
 */
let canvasSize = {
    w: 768,
    h: 576
};

/**
 * These will be for the size of the sprite/hitbox and walk speed 
 * So the overall settings
 */
let settings = {
    scale: 2,
    walkSpeed: 1,
    playerW: 26,
    playerH: 36,
    /**
     * for hitbox to be around his lower body so 
     * when he passes a door it's like hes ontop of it
     * w learning
     */
    hitW: 16,
    hitH: 8
};

/**
 * the specific scene were seeing now
 * im starting with hub because thats the first scene i want the player to be in
 */
let scene = "hub";

/**
 * this will be the basic room
 * the size of w and h are of the actual png's size
 * later this will be changed (to remind myself)
 * too hold multiple rooms (i.e array)
 */
let hub = {
    w: 384,
    h: 288,
    image: undefined
};

/**
 * this will be the cutscene room for the existentialism door
 */
let existRoom = {
    w: 384,
    h: 288,
    image: undefined
};


/**
 * Udo's settings
 */
let Udo = {
    x: 192,
    y: 185,
    /**
     * so that it shows up first (like the down sprite)
     */
    dir: "down",
    moving: false,
    sheets: {
        down: undefined,
        up: undefined,
    },
    /**
     * idle state so the standing sprites for each direction
     * (havent dont left or right yet...)
     */
    idle: {
        down: undefined,
        up: undefined
    },
    /**
     * this is for making it so diagonal movement is the same speed
     */
    diagstop: 0.7071
};

/**
 * The walk cycle
 */
let animation = {
    /**
     * the size of the sheet
     */
    frameW: 26,
    frameH: 36,
    /**
     * The frame count depending on the amount of sprites
     * in the animation which is 4
     */
    frameCount: 4,
    /**
     * This is for deciding the speed of the frames
     * I'm making it slow usually for rpgmaker its about 10
     */
    framesPerStep: 10,
    /**
     * once again like dir "down" in the udo variable
     * this is showing the basic down sprite of udo
     */
    current: 0,
    timer: 0
}

/**
 * the collisions of the doors
 * and also the clocks
 * it'll be an array because its all similar objects right
 */
let obstacles = [
    /**
     * black door and the clocks
     */
    { x: 62, y: 0, w: 120, h: 84 },
    { x: 204, y: 0, w: 90, h: 84 },
    { x: 180, y: 0, w: 24, h: 67 },
    /**
     * this is for the white door
     */
    { x: 180, y: 212, w: 24, h: 30 },
    /**
     * this is the chair
     */
    { x: 210, y: 232, w: 14, h: 20 },
];

/**
 * another array for the doors 
 * What I want is that when Udo comes close to a door
 * the name appears ontop
 * to like show which door hes looking at
 * the scene will be what scene it send u to because of the interaction with that specific door
 */
let doors = [
    { x: 178, y: 73, w: 28, h: 12, label: "Amor Fati" },
    { x: 178, y: 251, w: 28, h: 12, label: "Existentialism", scene: "existentialism" }
];


let messages = {
    fill: 255,
    stroke: 0,
    weight: 1,
    size: 22
}

/**
 * a cutscene fade
 * was gonna draw one but... i got lazy so were gonna have to deal with a alpha change instead lol
 */
let fade = {
    alpha: 0,
    mode: "none",
    speed: 4,
    after: undefined
};


/**
 * dialogue the lines will obviously be the lines that will be dislayed to the player
 * the charindex will be for the typewritter effect dont we all love undertale...
 */
let dialogue = {
    lines: [
        { text: "..." },
        { text: "You ask yourself where could you possibly be?" },
        { text: "A voice then calls out to you" },
        /**
         * im setting up for when the player will be able to type 
         * so ask true means that line will finish after the player finishes typing
         * and theres no right or wrong answers (w existentialism)
         */
        { text: "Where are you?", ask: true },
        { text: "Did you choose this to be your destination or was it something else?", ask: true },
        { text: "Hmm. Very strange indeed. I'm very sorry you've ended up here..." },
        { text: "Udo is your name correct? As you're already here... may I ask you a few questions?" },
        { text: "Oh don't give me that face... it's all in good fun. let a god like myself ask a human some questions." },
        { text: "Your kind is so obessed with absolute truths, so I want to see what you see Udo." },
        { text: "Ah you agree. Splendid! Have you ever thought about your meaning in this world?", ask: true },
        { text: "Very, very intresting, then what of it? what do you define as your meaning?", ask: true },
        { text: "Did you make that meaning yourself? Or... was it given to you?", ask: true },
        { text: "... you must know. This is... even as a god... out of my logic. So do you care that your life isn't permenant?", ask: true },
        { text: "Final question... back to the concept of the meaning of life." },
        { text: "Do you belive that life is a jigsaw puzzle or not?", ask: true },
        { text: "... You've opened my eyes... I'm grateful we had this talk Udo. Even for a human... you've given me a new persecptive." },
        { text: "Goodnight Udo... sleep well." },
    ],
    index: 0,
    charIndex: 0,
    /**
     * this will be for the amount of lerters that appear for every frame
     */
    speed: 0.5,
    active: false,
    /**
     * answering will vbe true when the player is currently typing
     * asmwer is for what they've typed so far
     * then answers will save your answers (this will be for later)
     */
    answering: false,
    answer: "",
    answers: [],
    maxAnswerLength: 80,
    /**
     * this will draw the dialogue box
     */
    box: { x: 40, y: 410, w: 688, h: 130 },
    padding: 20,
    textSize: 24,
    fill: {
        g: 0,
        b: 220
    },
    stroke: 255,
    strokeWeight: 3
};


let keysHeld = {};


/**
 * The async setup for images, and background
*/
async function setup() {
    createCanvas(canvasSize.w, canvasSize.h);
    noSmooth();
    /**
     * using this font cuz its the best pixel font
     * the reason is it kind of looks like helvetica
     */
    textFont("system 8514")

    /**
     * this will keep track of every key separetly 
     * essential enabling W and A together 
     */
    window.addEventListener("keydown", function (event) {
        keysHeld[event.code] = true;

        /**
    * for backspace like to delete words if something is mispelled or you want to changed what you typed
    */
        if (event.code === "Backspace" && event.repeat &&
            scene === "existentialism" && dialogue.answering) {
            deleteLetter();
        }
    });

    window.addEventListener("keyup", function (event) {
        keysHeld[event.code] = false;
    });

    /**
     * For clicking away while holding a key
     * it will make it forget so that u wont just be walking forever
     */
    window.addEventListener("blur", function () {
        keysHeld = {};
    });

    hub.image = await loadImage("assets/images/background.png");
    /**
     * sprite sheets
     */
    Udo.sheets.down = await loadImage("assets/images/fowardwalkcycle-Sheet.png");
    Udo.sheets.up = await loadImage("assets/images/backwardswalkcycle-Sheet.png");
    /**
     * the standing Udo sprites 
     * should be shown when no key is held
     */
    Udo.idle.down = await loadImage("assets/images/udosmaller.png");
    Udo.idle.up = await loadImage("assets/images/Udobackwards.png");
}


/**
 * draws everything on the screen
*/
function draw() {
    /** 
     * depending on specific scenes
     */
    if (scene === "hub") {
        drawHubScene();
    }
    else if (scene === "existentialism") {
        drawExistentialismScene();
    }
    else {
        /**
         * this will be the ending scene
         * will be black
         */
        background(0);
    }

    /**
    * the fade will go ontiop of everything to show like fading in or out
    */
    updateFade();
    drawFade();

}


/**
 * this will be the new hub function and will have what was originally in the draw 
 * because we want it to be exclusively for this scene
 */
function drawHubScene() {
    /**
     * this is for the keyboard i.e WASD
     * but also we have to account for during the fades so that udo can't walk during them
     */
    if (fade.mode === "none") {
        updateUdo();
    }
    else {
        Udo.moving = false;
    }
    updateAnimation();

    /**
     * this is for scaling so that it doubles for i.e 
     * because its pixel art lol
     */
    push();
    scale(settings.scale);
    drawHub();
    drawUdo();
    pop();

    /**
     * only shows the door names when we aren't in a fade
     */
    if (fade.mode === "none") {
        drawDoorMessage();
    }
}

/**
 * this is the cutscene room udo will not have any controls
 * and the dialogue box will ask questions
 */
function drawExistentialismScene() {
    background(0);

    push();
    scale(settings.scale);
    /**
     * add something here later if i decide to have a exist background
     */

    /**
     * for Udo to stand in the middle 
     */
    if (isloaded(Udo.idle.down)) {
        image(Udo.idle.down,
            round(existRoom.w / 2 - settings.playerW / 2),
            round(existRoom.h / 2 - settings.playerH),
            settings.playerW, settings.playerH);
    }
    pop();

    /**
     * the will begin when the fade is done
     */
    if (fade.mode === "none" && dialogue.active) {
        updateDialogue();
        drawDialogueBox();
    }
}

/**
 * This is for my debugging
 * it's simply a return value for if the image exists and loaded
 */
function isloaded(img) {
    return img !== null && img !== undefined && img.width > 1;
}

/**
 * this will be Udo's hitbox which should be a mini rectangle
 * around his legs 
 */
function getHitbox() {
    return {
        x: Udo.x - settings.hitW / 2,
        y: Udo.y - settings.hitH,
        w: settings.hitW,
        h: settings.hitH
    };
}

/**
 * collision so two rectangles essentially checks that
 * theres no gap on any side. if one line is false there a gap...
 * this is the standard that I know(thank isadora edge youtube guy!)
 * but god is not just the hardest thing to read ever.
 */
function overlaps(a, b) {
    /**
     * the overlap only happens if all 4 of these
     * end up being true
     */
    /**
     * a's left side is left of b's right side 
     */
    return a.x < b.x + b.w &&
        /**
         * a's right side is right of b's left side
         */
        a.x + a.w > b.x &&
        /**
         * a's top is above b's bottom
         */
        a.y < b.y + b.h &&
        /**
         * a's bottom is below b's top
         */
        a.y + a.h > b.y;
}

/**
 * to see if Udo is inside an obstacle
 * i.e the chairs and clocks
 */
function hitsObstacle() {
    let hitbox = getHitbox();
    for (let i = 0; i < obstacles.length; i++) {
        /**
         * is Udo touching something
         */
        if (overlaps(hitbox, obstacles[i])) {
            /**
             * yes so then stop
             */
            return true;
        }
    }
    /**
     * checked everything and Udo touched nothing
     */
    return false;
}

/**
 * for detect if Udo is touching the door or not
 * the same as the obstacles which are the clocks and chair
 */
function getTouchedDoor() {
    let hitbox = getHitbox();
    for (let i = 0; i < doors.length; i++) {
        /**
         * is Udo touching a door?
         */
        if (overlaps(hitbox, doors[i])) {
            /**
             * yes so interact with door
             */
            return doors[i];
        }
    }
    /** 
     * Udo isn't so nothing then
     */
    return undefined;
}

/**
 * WASD movemnet for the udo
 */
function updateUdo() {
    let dx = 0;
    let dy = 0;

    /**
     * going to the right so -1
     */
    if (isHeld("KeyA")) {
        dx -= 1;
    }
    /**
     * going to the left so +1
     */
    if (isHeld("KeyD")) {
        dx += 1;
    }
    /**
     * going up so -1
     */
    if (isHeld("KeyW")) {
        dy -= 1;
    }
    /**
     * going down so +1
     */
    if (isHeld("KeyS")) {
        dy += 1;
    }

    /**
     * the animetion should only need to know if 
     * a key is being held like up or down
     * will need to add this for sideways walking too
     * just im a bit lazy on drawing that rn...
     */
    Udo.moving = dx !== 0 || dy !== 0;
    if (dy > 0) {
        Udo.dir = "down";
    }
    else if (dy < 0) {
        Udo.dir = "up";
    }


    /**
     * ALMOST FORGOT!!!!
     * need this to stop diagonal movmenet from being faster
     */
    if (dx !== 0 && dy !== 0) {
        dx *= Udo.diagstop;
        dy *= Udo.diagstop;
    }

    dx *= settings.walkSpeed;
    dy *= settings.walkSpeed;

    /**
     * for udo's collisions
     */
    /**
     * left or right movmenent
     */
    Udo.x += dx;
    /**
     * is udo in an obstacle?
     */
    if (hitsObstacle()) {
        /**
         * yes so dont move him (stays where udo was)
         */
        Udo.x -= dx;
    }

    /**
     * same thing just for up and down
     */
    Udo.y += dy;
    if (hitsObstacle()) {
        Udo.y -= dy;
    }

    /**
     * CONSTRAINS UDO TO THE ROOM!!!!!
     * KEEP HIM THERE!!!!!
     */
    Udo.x = constrain(Udo.x, settings.hitW / 2, hub.w - settings.hitW / 2);
    Udo.y = constrain(Udo.y, settings.hitH, hub.h);
}

/**
 * the walkcyel and will make it so that when
 * no key is pressed Udo goes into idle
 */
function updateAnimation() {
    /**
     * this for reseting the counter because udo isnt moving
     */
    if (!Udo.moving) {
        animation.current = 0;
        animation.timer = 0;
        /**
         * stop here so the code below doesn't run
         */
        return;
    }

    /** 
     * this will count one game frame
     */
    animation.timer++;

    /**
     *  has the counter reached framesPerStep(10)? SOOOO its saying to change the photo
     */
    if (animation.timer >= animation.framesPerStep) {
        animation.timer = 0;
        /**
         * go to the next frame in the sheet. the % makes it loop
         *  after the last frame (3) it goes back to 0
         */

        animation.current = (animation.current + 1) % animation.frameCount;
    }
}

/**
 * draw the hub background
 */
function drawHub() {
    if (isloaded(hub.image)) {
        image(hub.image, 0, 0)
    }
}

/**
 * draws Udo 
 */
function drawUdo() {
    let x = round(Udo.x - settings.playerW / 2);
    let y = round(Udo.y - settings.playerH);
    /**
     * for sprite sheet and idle sprite
     */
    let sheet = Udo.sheets[Udo.dir];
    let idle = Udo.idle[Udo.dir];

    if (!Udo.moving && isloaded(idle)) {
        /**
         * will be the basic sprite
         */
        image(idle, x, y, settings.playerW, settings.playerH);
    }
    /**
     * if the walk sheet is loaded
     */
    else if (isloaded(sheet)) {
        /**
         * then draw it on the screen
         */
        image(sheet, x, y, settings.playerW, settings.playerH,
            animation.current * animation.frameW, 0,
            /**
             * this is obviously how tall and wide it is
             */
            animation.frameW, animation.frameH);
    }
}

/**
 * the door will have titles that will appear at the top of the screen
 */
function drawDoorMessage() {
    let door = getTouchedDoor();
    if (door === undefined) {
        return;
    }

    /**
     * press e to enter the other scene
     */
    let message = "Door: " + door.label;
    if (door.scene !== undefined) {
        message += " (press E)";
    }

    push();
    fill(messages.fill);
    stroke(messages.stroke);
    strokeWeight(messages.weight);
    textSize(messages.size);
    textAlign(CENTER, TOP);
    text(message, canvasSize.w / 2, 12);
    pop();
}

/**
 *  for the key holding
 */
function isHeld(code) {
    return keysHeld[code] === true;
}

/**
 * will have this function so that I can setup the key functions and also make it so
 * while your in the cutscene the keys will be ignored
 */
function keyPressed() {
    /**
     * for ignoring keys while fading
     */
    if (fade.mode !== "none") {
        return;
    }

    /** 
     * when typing the keys will be letters and not for movement
    */
    if (scene === "existentialism" && dialogue.answering) {
        handleTyping();
        /**
         * stops scrolling in browser
         */
        return false;
    }

    let confirm = key === "e" || key === "E" || key === " " || key === "Enter";

    /**
     * for hub and entering next scene
     */
    if (scene === "hub") {
        if (confirm && key !== " ") {
            tryEnterDoor();
        }
    }
    /**
     * for the existentialism scene to advance the dialogue
     */
    else if (scene === "existentialism") {
        if (confirm) {
            /***
             * this will be a function 
             */
            advanceDialogue();
            /**
             * stops scrolling in browser
             */
            return false;
        }
    }
}

/**
 * this function will be for entering a new scene if udo is near the door
 */
function tryEnterDoor() {
    let door = getTouchedDoor();
    if (door === undefined || door.scene === undefined) {
        return;
    }
    changeScene(door.scene);
}

/**
 * this is for changing scenes during the fade so its seemless
 */
function changeScene(newScene) {
    /**
     * this is to forget any key that was pressed so udo isnt moving when the change happens
     */
    keysHeld = {};
    Udo.moving = false;

    startFadeOut(function () {
        scene = newScene;
        if (newScene === "existentialism") {
            startDialogue();
        }
        fade.mode = "in";
    });
}

/**
 * this will start the fade and run callback once its all black
 */
function startFadeOut(callback) {
    fade.mode = "out";
    fade.after = callback;
}

function updateFade() {
    if (fade.mode === "out") {
        fade.alpha += fade.speed;
        if (fade.alpha >= 255) {
            fade.alpha = 255;
            /**
             * this is for protection
             */
            let callback = fade.after;
            fade.after = undefined;
            fade.mode = "none";
            if (callback !== undefined) {
                callback();
            }
        }
    }
    else if (fade.mode === "in") {
        fade.alpha -= fade.speed;
        if (fade.alpha <= 0) {
            fade.alpha = 0;
            fade.mode = "none"
        }
    }
}

/**
 * this draws the fade
 */
function drawFade() {
    if (fade.alpha <= 0) {
        return;
    }
    push();
    noStroke();
    fill(0, fade.alpha);
    rect(0, 0, canvasSize.w, canvasSize.h);
    pop();
}

/**
 * this will reset the dialogue so itll start always from the first line
 */
function startDialogue() {
    dialogue.index = 0;
    dialogue.charIndex = 0;
    dialogue.answering = false;
    dialogue.answer = "";
    dialogue.answers = [];
    dialogue.active = true;
}

function currentLine() {
    return dialogue.lines[dialogue.index];
}

/**
 * dont we all love the typewritter effect
 */
function updateDialogue() {
    if (dialogue.answering) {
        return;
    }
    /**
     * this will add a few letters every frame until its all shown
     */
    let line = currentLine();
    if (dialogue.charIndex < line.text.length) {
        dialogue.charIndex += dialogue.speed
    }
    /**
     * if the line is a question instead it'll let the player answer
     */
    else if (line.ask === true) {
        dialogue.answering = true;
        dialogue.answer = "";
    }
}

/**
 * checks if the line is done
 */
function isLineFinished() {
    return dialogue.charIndex >= currentLine().text.length;
}

/**
 * for advancing the dialogue
 * if the line is currently still drawing but then a button is pressed itll show the full line
 * and if that appears and its pressed again advance to the next line
 */
function advanceDialogue() {
    if (!dialogue.active || dialogue.answering) {
        return;
    }

    if (!isLineFinished()) {
        dialogue.charIndex = currentLine().text.length;
        return;
    }

    goToNextLine();
}

/**
 * the next line to advance
 */
function goToNextLine() {
    dialogue.index++;
    dialogue.charIndex = 0;

    if (dialogue.index >= dialogue.lines.length) {
        dialogue.active = false;
        startFadeOut(function () {
            /**
             * stays black forever as its the ending
             */
            scene = "end";
        });
    }
}

/**
 * this for typing the answers in
 */
function handleTyping() {
    if (key === "Enter") {
        submitAnswer();
    }
    else if (key === "Backspace") {
        deleteLetter();
    }

    /**
     * key.length === 1 just means that its a real character
     * so i dont have to say shift or arrow u get what i mean
     */
    else if (key.length === 1 && dialogue.answer.length < dialogue.maxAnswerLength) {
        /**
         * also stop the text if it wont fix in the dialogue box
         */
        push();
        textSize(dialogue.textSize);
        let tooWide = textWidth("> " + dialogue.answer + key + "_") > getAnswerBoxWidth() - dialogue.padding * 2;
        pop();

        if (!tooWide) {
            dialogue.answer += key;
        }
    }
}

/**
 * this is to delete letters
 */
function deleteLetter() {
    dialogue.answer = dialogue.answer.substring(0, dialogue.answer.length - 1);
}

/**
 * save what was typed and then move to the next line 
 * also empty answers do not count
 */
function submitAnswer() {
    let answer = dialogue.answer.trim();
    if (answer === "") {
        return;
    }

    dialogue.answers.push({
        question: currentLine().text,
        answer: answer
    });

    dialogue.answering = false;
    dialogue.answer = "";
    goToNextLine();
}

function getAnswerBoxWidth() {
    return dialogue.box.w;
}

/**
 * draws the dialogue box on the screen
 */
function drawDialogueBox() {
    let b = dialogue.box
    let line = currentLine();
    let shown = line.text.substring(0, floor(dialogue.charIndex));

    push();
    /** 
     * the actual box
     */
    fill(0, 220);
    stroke(dialogue.stroke);
    strokeWeight(dialogue.strokeWeight);
    rect(b.x, b.y, b.w, b.h);


    /**
     * the text 
     */
    noStroke();
    fill(255);
    textSize(dialogue.textSize);
    textAlign(LEFT, TOP);
    text(shown, b.x + dialogue.padding, b.y + dialogue.padding,
        b.w - dialogue.padding * 2, b.h - dialogue.padding * 2);

    /**
     * this will be an arrow that will show when the line is completed
     */
    if (isLineFinished() && !dialogue.answering && floor(frameCount / 30) % 2 === 0) {
        textAlign(RIGHT, BOTTOM);
        text("v", b.x + b.w - dialogue.padding, b.y + b.h - dialogue.padding / 2);
    }
    pop();

    if (dialogue.answering) {
        drawAnswerBox();
    }
}

/**
 * the input box that sits rigjt above the dialogue box 
 */
function drawAnswerBox() {
    let b = dialogue.box;
    let boxH = 56;
    let boxY = b.y - boxH - 10;

    push();
    fill(0, 220);
    stroke(dialogue.stroke);
    strokeWeight(dialogue.strokeWeight);
    rect(b.x, boxY, b.w, boxH);

    noStroke();
    fill(255);
    textSize(dialogue.textSize);
    textAlign(LEFT, CENTER);
    /**
     * this for the cursor so like to say u can type here
     */
    let cursor = floor(frameCount / 30) % 2 === 0 ? "_" : " ";
    text("> " + dialogue.answer + cursor, b.x + dialogue.padding, boxY + boxH / 2);
    pop();

}

