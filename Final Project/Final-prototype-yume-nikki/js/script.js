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
    witW: 16,
    hitH: 8
};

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
    }
};





/**
 * The async setup for images, and background
*/
async function setup() {
    createCanvas(canvasSize.w, canvasSize.h);
    /**
     * using this font cuz its the best pixel font
     * the reason is it kind of looks like helvetica
     */
    textFont("system 8514")

    hub.image = await loadImage("assets/images/background.png");

}


/**
 * draws everything on the screen
*/
function draw() {

    drawHub();
}

/**
 * This is for my debugging
 * it's simply a return value for if the image exists and loaded
 */
function isloaded(img) {
    return img !== null && img !== undefined && img.width > 1;
}

/**
 * draw the hub background
 */
function drawHub() {
    if (isloaded(hub.image)) {
        image(hub.image, 0, 0)
    }
}