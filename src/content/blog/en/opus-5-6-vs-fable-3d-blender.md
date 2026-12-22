---
title: 'Opus 5.6 vs Fable 5.2 in Blender: the same monster, the same prompt'
description: 'Claude Opus 5.6 came out today. I gave it the monster prompt Fable 5.2 got a month ago. The result, the numbers, and what is still broken.'
date: 2026-12-21
updated: 2026-12-22
lang: en
translationOf: opus-5-6-vs-fable-3d-blender-de
cover: opus-5-6
---

A month ago I asked two Claude models to build a horror monster for my game in Blender. [Opus 5.5 made tubes and an egg, Fable 5.2 made a game-ready model.](/blog/opus-vs-fable-3d-blender/) Today Anthropic released Claude Opus 5.6 and said it got much better at 3D. So I ran the test again.

![The same monster by three models: Opus 5.5 with smooth tubes for limbs, Fable 5.2 with anatomy and textures, Opus 5.6 with anatomy, textures and visible joints](../../../assets/blog/opus-5-6-monster/three-bodies.jpg)

## The test

This time it was a fair race with Fable. Opus 5.6 got exactly what Fable got: the same concept art, the two failed attempts, and the same prompt, word for word. Build the model and animations for this character in Blender, these two attempts came out badly, make it as detailed as possible.

I started a new session in an empty folder with a new Blender file. I did not help, and I did not correct anything. According to its own report, it did not open the old models or any of my files outside that folder. All three models ran at the same effort level, medium, which is the default.

Opus 5.5 is not part of the fair race. A month ago it got one sentence and no examples, so treat its picture as the starting point, not as a rival.

## The result

31 minutes later there was a finished model with textures, a skeleton and nine animations. Fable needed about 45 minutes. (An earlier version of this article said 50 minutes for Opus 5.6. The session log shows 31.)

![Close-up of the three faces: Opus 5.5 with white balls for eyes, Fable 5.2 with wet skin and long fangs, Opus 5.6 with a skull-like face, glowing eyes and two rows of fangs](../../../assets/blog/opus-5-6-monster/three-faces.jpg)

Side by side, Opus 5.6 is in the same league as Fable now. The jump from Opus 5.5 is enormous: from an egg with balls for eyes to a face with eye sockets, cheekbones, gums and two rows of fangs.

Against Fable, they win in different places. The Opus 5.6 monster has more anatomy you can see: the spine, the ribs, the joints of the long arms, tendons on the hands. Fable's face looks more finished up close, with wet skin and smoother hair. Opus 5.6 left a black spot on the bridge of the nose, and its eyes are flat white circles.

![The face of the Opus 5.6 monster in close-up: hair parted over a pale skull-like face, white eyes, an open mouth with long fangs, and a small black spot on the nose](../../../assets/blog/opus-5-6-monster/face.jpg)

## How it worked

It went the same way as Fable did. It built the body from simple shapes that melt into each other, turned that into a sculpt, baked the detail into textures and then built a lighter game model.

![The Opus 5.6 monster as a grey sculpt and after texturing, in the same pose](../../../assets/blog/opus-5-6-monster/sculpt-to-texture-en.jpg)

It also checked its own renders and fixed what it saw. Its report lists nine fixes. A few of them:

- The first textures baked black, because the surface pointed inwards.
- The first face looked like an old man, so it rebuilt the eye sockets, cheekbones, nose and jaw.
- The hair covered the face like a curtain, the same mistake Fable made. It opened the face and thinned the strands.
- The blood and gums looked like lipstick, so it made them darker and patchier.

The hands came out well. Long fingers, a joint at every knuckle, claws that darken towards the tips.

![A close-up of one hand of the Opus 5.6 monster: long thin fingers with knuckles and dark curved claws](../../../assets/blog/opus-5-6-monster/hand.jpg)

## Nine animations

Fable made six animations. Opus 5.6 made nine: idle, walk, run, two attacks, scream, jump, hit and death.

![The Opus 5.6 monster walking on its six limbs](../../../assets/blog/opus-5-6-monster/walk.jpg)

![The Opus 5.6 monster swiping forward with one clawed arm](../../../assets/blog/opus-5-6-monster/attackswipe.jpg)

![The Opus 5.6 monster screaming with its head raised](../../../assets/blog/opus-5-6-monster/scream.jpg)

![The Opus 5.6 monster collapsed on the floor, a frame from the death animation](../../../assets/blog/opus-5-6-monster/death.jpg)

## The numbers

| | Fable 5.2 | Opus 5.6 |
|---|---|---|
| Time | about 45 minutes | 31 minutes |
| Triangles in the game model | 34,638 | 60,852 |
| Bones | 40 | 87 |
| Animations | 6 | 9 |
| Main textures | 2048 px | 2048 px |
| Price per million tokens, input and output | $8 and $40 | $4 and $20 |

Opus 5.6 costs half as much per token as Fable 5.2. I did not count the tokens of either run, so I can't tell you what each monster cost.

The model is also heavier. 60,852 triangles is a lot for one character in a game, and almost twice what Fable used.

## What is still broken

Opus 5.6 was honest about this in its report, and I checked the renders myself:

- Black spots in the texture: on the nose, on parts of the spine and inside the body.
- In the animations the claws sink into the floor, by about 10 cm in most of them and up to 29 cm in the death animation.
- Up close the hair is visibly made of flat strips, and in two animations it bunches up.
- It looked at one frame of each animation, not at the whole motion.
- I have not put it into my game yet. The Fable monster is already running there.

None of this is hard to fix. But it would need a second prompt, and this test was about the first one.

## So which one is better?

At this price, Opus 5.6 surprised me. A month ago the cheaper model could not build this monster at all. Today it builds one in the same class as Fable, with more animations and more visible anatomy, at half the price per token.

Fable still looks a bit more finished to me up close, and it made a lighter model for a game. If I needed one close-up hero shot, I would still take Fable. For everything else I would start with Opus 5.6 now.

This is one monster, not a benchmark. But it is the same monster, the same prompt and the same Blender, and that is the comparison I wanted.

If you need motion from a real person instead of hand-made animation, I built a Mac app for that: [MocapDial](/apps/mocapdial/) turns an ordinary video into a 3D animation for Blender.

## Questions people ask

### Is Opus 5.6 better at 3D than Opus 5.5?

On this monster, by a long way. Opus 5.5 made smooth tubes and an egg-shaped head. Opus 5.6 made a textured, rigged model with nine animations. The prompts were not identical, since Opus 5.5 got only one sentence.

### Is Opus 5.6 as good as Fable 5.2 in Blender?

Close. With the same prompt and the same images, Opus 5.6 built a model in the same class, with more animations. Fable's face looked more finished up close, and its game model was lighter.

### How long did Opus 5.6 take to build a 3D model?

31 minutes from the prompt to a finished model with textures, a skeleton and nine animations.

### Can Claude make a game-ready 3D character?

Yes. Both Opus 5.6 and Fable 5.2 built a textured, rigged and animated character from one concept image and one prompt. You still need to check it in your game and fix the details.
