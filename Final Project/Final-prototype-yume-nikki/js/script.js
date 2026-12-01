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
 * The async setup for images, and background
*/
async function setup() {
    createCanvas(canvasSize.w, canvasSize.h);
    /**
     * using this font cuz its the best pixel font
     * the reason is it kind of looks like helvetica
     */
    textFont("system 8514")

    

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {

}