export const story = {
  chapter1: {
    start: {
      text: "2:13 AM\n\nAfter Night Stories\n\n[SYSTEM NOTICE: You have 30 seconds to make each choice. If the timer hits zero, the darkness will find you.]",
      choices: [
        { text: "Start Chapter 1", next: "c1_awakening" }
      ]
    },

    /* =====================
       CHAPTER 1 – AWAKENING
       ===================== */

    c1_awakening: {
      text: "You wake up suddenly.\n\nYour phone screen lights up.\n\n2:13 AM.",
      choices: [
        { text: "Check the room", next: "c1_room" },
        { text: "Check your phone", next: "c1_phone" }
      ]
    },

    c1_room: {
      text: "Your room looks the same.\n\nToo same.\n\nNo sound. No movement.",
      glitch: true,
      choices: [
        { text: "Sit up", next: "c1_situp" },
        { text: "Stay still", next: "c1_still" }
      ]
    },

    c1_phone: {
      text: "No notifications.\n\nBut your lockscreen wallpaper feels unfamiliar.",
      glitch: true,
      choices: [
        { text: "Unlock phone", next: "c1_unlock" },
        { text: "Put it down", next: "c1_room" }
      ]
    },

    c1_unlock: {
      text: "Your phone unlocks.\n\nThe time changes.\n\n2:13 AM → 2:13 AM.",
      systemGlitch: true,
      choices: [
        { text: "Turn phone off", next: "c1_situp" },
        { text: "Scroll", next: "c1_scroll" }
      ]
    },

    c1_scroll: {
      text: "Your messages are empty.\n\nExcept one draft.\n\n\"Don’t look behind you.\"",
      systemGlitch: true,
      choices: [
        { text: "Drop the phone", next: "c1_situp" },
        { text: "Turn around", next: "c1_lookbehind" }
      ]
    },

    c1_lookbehind: {
      text: "There is nothing behind you.\n\nThat scares you more than something.",
      glitch: true,
      choices: [
        { text: "Stand up", next: "c1_stand" }
      ]
    },

    c1_still: {
      text: "You try not to breathe.\n\nYour chest feels heavier.\n\nSomething presses down.",
      choices: [
        { text: "Fight it", next: "c1_fight" },
        { text: "Close your eyes", next: "c1_closeeyes" }
      ]
    },

    c1_closeeyes: {
      text: "Darkness.\n\nThen a whisper:\n\n\"Wrong choice.\"",
      ending: true,
      image: "assets/endings/paralysis.png"
    },

    c1_fight: {
      text: "You gasp and sit up.\n\nThe pressure vanishes instantly.",
      choices: [
        { text: "Get out of bed", next: "c1_stand" }
      ]
    },

    c1_situp: {
      text: "The floor feels cold.\n\nColder than it should.",
      choices: [
        { text: "Stand up", next: "c1_stand" }
      ]
    },

    c1_stand: {
      text: "As soon as you stand...\n\nThe house makes a sound.",
      systemGlitch: true,
      choices: [
        { text: "Follow the sound", next: "c1_hallway" },
        { text: "Lock your door", next: "c1_lockdoor" }
      ]
    },

    c1_lockdoor: {
      text: "You lock the door.\n\nThe handle moves anyway.",
      glitch: true,
      choices: [
        { text: "Back away", next: "c1_corner" },
        { text: "Open it", next: "c1_open" }
      ]
    },

    c1_open: {
      text: "The hallway light flicks on.\n\nSomething is standing inches away.",
      ending: true,
      image: "assets/endings/light.png"
    },

    c1_corner: {
      text: "You press yourself into the corner.\n\nThe handle stops moving.\n\nFootsteps walk away.",
      choices: [
        { text: "Wait", next: "c1_wait" }
      ]
    },

    c1_wait: {
      text: "Minutes pass.\n\nOr seconds.\n\nTime feels wrong.",
      systemGlitch: true,
      choices: [
        { text: "Open door slowly", next: "c1_hallway" }
      ]
    },

    c1_hallway: {
      text: "The hallway stretches longer than it should.\n\nYour house is not this big.",
      glitch: true,
      systemGlitch: true,
      choices: [
        { text: "Walk forward", next: "c1_forward" },
        { text: "Turn back", next: "c1_turnback" }
      ]
    },

    c1_turnback: {
      text: "Your room door is gone.",
      ending: true,
      image: "assets/endings/lost.png"
    },

    c1_forward: {
      text: "At the end of the hallway...\n\nThe front door.\n\nUnlocked.",
      choices: [
        { text: "Leave the house", next: "c1_escape" },
        { text: "Look outside first", next: "c1_window" }
      ]
    },

    c1_window: {
      text: "You see yourself standing outside.\n\nLooking back at you.",
      ending: true,
      image: "assets/endings/window.png"
    },

    c1_escape: {
      text: "Cold air hits your face.\n\nThe night is silent.\n\nYou survived.\n\nFor now.",
      ending: true,
      image: "assets/endings/survive.png"
    },

    // IMPORTANT: This must be INSIDE chapter1 so renderScene can find it
    timeout_death: {
      text: "Time runs out. The darkness notices you.",
      ending: true,
      image: "assets/endings/death.png"
    }
  } // End of chapter1
}; // End of story