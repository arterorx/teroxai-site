---
title: 'Opus 5.5 vs Fable 5.2 in 3D: one horror monster in Blender'
description: 'Claude Opus 5.5 and Fable 5.2 modelled the same 3D horror monster in Blender. One made tubes and an egg, the other a game-ready model from one prompt.'
date: 2026-11-27
updated: 2026-12-21
lang: en
translationOf: opus-vs-fable-3d-blender-de
cover: monster
---

*Update, 21 December 2026: I ran the same test with the new Opus 5.6, using the exact prompt Fable got. [Here is the result](/blog/opus-5-6-vs-fable-3d-blender/).*

I am making a horror game, and it needed a monster. Not a placeholder, a real 3D model with a skeleton and animations. I do not model in Blender myself, so I gave the job to AI: first to Claude Opus 5.5, then to Claude Fable 5.2.

Same concept art, same Blender, very different results. Here is what each one made, how Fable 5.2 built its 3D model, and what I would do differently next time.

## The concept

I generated the concept art with GPT-Image: a starved, human-like creature crawling like a spider. Six long limbs with claws, long black hair, a huge mouth full of fangs, glowing eyes, blood on the hands and feet.

![AI concept art of a horror monster: a starved creature crawling on six long limbs, black hair over its face, a mouth full of fangs and glowing eyes](../../../assets/blog/monster/concept-art.jpg)

Both models got this picture and access to Blender. The game itself stays a secret for now.

## Opus 5.5: a rough draft

I gave Opus 5.5 one sentence: make this monster in Blender. What came back looked like a first sketch.

![The first 3D model by Opus 5.5 in Blender: smooth tube limbs, an egg-shaped head and black cylinders for hair](../../../assets/blog/monster/opus-body.jpg)

The limbs were smooth tubes with no anatomy. The head was an egg. The hair was a row of black cylinders hanging in front of the face. Colour was painted onto the vertices instead of real textures.

![Close-up of the Opus 5.5 monster face: two white balls for eyes and a ring of white teeth](../../../assets/blog/monster/opus-face.jpg)

To be fair to Opus: I wrote one sentence and did not know how to ask for more. A better prompt would probably have given a better model. But that is how most people use these tools, so it is a fair test of what you get by default.

## Fable 5.2: one prompt, no corrections

Then I gave the same concept art to Fable 5.2, with one prompt: these two attempts turned out badly, make it as detailed as possible. That is a hint, and I will come back to it. After that I did nothing. No corrections, no second prompt. About 45 minutes later there was a finished 3D model with textures, a skeleton and six animations.

![The finished 3D monster by Fable 5.2 in Blender: ribs, tendons, blood running down the forearms and long black hair parted over a fanged face](../../../assets/blog/monster/fable-final.jpg)

Side by side the difference is hard to miss. Ribs and tendons under the skin, joints that bend where joints bend, blood that runs from the forearms down to the claws.

![Close-up of the Fable 5.2 monster face: a wide jaw full of long fangs, wet lips and glowing eyes behind strands of hair](../../../assets/blog/monster/fable-face.jpg)

And the face finally looks like the concept: a jaw that opens wide, long fangs, eyes that glow behind the hair.

## How Fable built the 3D model

This is the part I found most interesting. Fable 5.2 did not fix the old model. It started from zero, with a different idea.

Instead of gluing together tubes and spheres, it described the body as a few hundred simple shapes, capsules and ellipsoids, that melt into each other. Every rib, every vertebra, every knuckle and every fold on the forehead is its own shape. Blender turned that description into a sculpt of 676,000 polygons in about a second, so the model could change a shape and look at the result right away.

And it did look. It rendered previews, checked them and fixed what it saw.

![First step of the 3D sculpt: the pose and proportions are there, the limbs are still simple and the face is cartoonish](../../../assets/blog/monster/step-1-blockout.jpg)

The first pass had the pose and proportions, but the limbs were still plain and the face looked like a cartoon.

![Second step of the sculpt: muscles and tendons on the limbs, an angry brow and deep eye sockets](../../../assets/blog/monster/step-2-anatomy.jpg)

The second pass added muscles and tendons and rebuilt the face: angry brows, eye sockets, nose slits, folds.

![Fable's first try at the hair: a solid black curtain that hides the whole face](../../../assets/blog/monster/step-3-hair-mistake.jpg)

Then came a mistake. The first hair was a solid black curtain over the whole face. Fable saw it on its own render and fixed it: a parting in the middle and a gap in front of the face where no strands go.

![The finished sculpt without textures: hair parted to the sides, the face visible](../../../assets/blog/monster/step-4-sculpt.jpg)

That was not the only one. The skin texture first came out like reptile scales, so the crack pattern was softened. The blood looked like gloves with a sharp line in the middle of the forearm, so the edge got noise and a darker colour. In the scream animation the head bowed down instead of throwing itself back, because an axis had the wrong sign. Each of these was found the same way: render a frame, look, fix.

That is the real difference for me. Fable did not just write code for Blender. It looked at its own 3D model and judged it like a person would.

## Ready for a game

A sculpt with 676,000 polygons is far too heavy for a game. So the last steps turned it into a game model.

![The game version of the 3D model in a test pose, checking the skeleton before textures](../../../assets/blog/monster/step-5-rig.jpg)

The mesh was reduced to about 22,000 triangles for the body, with more detail kept for the head than an even reduction would leave. The skin, blood and wetness were baked from the sculpt into normal texture images: colour, a normal map and roughness. Then came a skeleton of 40 bones and six animations: idle, walk, run, attack, scream and death.

![The monster screaming with its head thrown back and its mouth wide open, a frame from the scream animation](../../../assets/blog/monster/anim-scream.jpg)

![The monster striking forward with one clawed arm, a frame from the attack animation](../../../assets/blog/monster/anim-attack.jpg)

The walk is my favourite. All six limbs use inverse kinematics and move in groups of three, the way insects walk.

![The monster walking on six limbs that move in groups of three like an insect, a frame from the walk animation](../../../assets/blog/monster/anim-walk.jpg)

![The monster collapsing to the ground, a frame from the death animation](../../../assets/blog/monster/anim-death.jpg)

I put it into my game, and everything works: the hair sways, the mouth opens and closes, the arms and legs move the way they should. The textures look as good in motion as in the renders.

## The numbers

| What | Value |
|---|---|
| Sculpt | 676,000 polygons |
| Game model | 34,638 triangles in total |
| Head, torso, limbs | 7,766, 3,616 and 10,448 triangles |
| Hair, teeth and claws | 9,520 and 3,120 triangles |
| Skeleton | 40 bones |
| Textures | 2048 px, three maps per body part |
| Fangs, claws, hair strands | 30, 28 and 170 |
| Animations | 6 clips at 30 frames per second |
| Time | about 45 minutes, one prompt |

The whole process is about 2,000 lines of Python in ten files. Run it again, and you get the same model.

## What is not perfect

- Each hand bends its fingers with one bone, not finger by finger.
- The hair is stiff strands of geometry with a few bones for swaying, not real hair physics.
- Up close the hands look a bit angular. Six hands and feet share about 10,000 triangles.

For a monster that moves fast in a dark game, none of this shows. For a close-up in a cutscene, it would.

## Is Fable 5.2 better at 3D than Opus 5.5?

On this task, by a long way. But this is one example, not a benchmark, and it was not a perfectly fair race. Opus got one sentence. Fable got the same picture plus a hint that the first tries were bad and the request for maximum detail. It also had the old attempts to look at, although it threw them away and built its own.

So the honest takeaway is not "Opus cannot do 3D". It is this:

1. Show the model what you want, with a concept image.
2. Say clearly how detailed it should be. "As detailed as possible" changed a lot.
3. If a first try failed, show it and say what is wrong.
4. Let the model render and look at its own work. The best fixes here came from that.

For me the result is simple: a 3D monster for my game, from one prompt, in under an hour, without knowing Blender. A year ago that would have been a week of work for a 3D artist.

One more note. Fable made these animations by hand, in code. If you need motion from a real person instead, I built a Mac app for that: [MocapDial](/apps/mocapdial/) turns an ordinary video into a 3D skeleton animation that you open in Blender as BVH or FBX.

## Questions people ask

### Can AI make a 3D model for a game?

Yes. With access to Blender, Claude Fable 5.2 built a textured, rigged and animated 3D monster from one concept image and one prompt in about 45 minutes. It still needed a person to decide what to make and to check the result in the game.

### Does Claude work with Blender?

Yes. Claude can drive Blender through Python scripts: build meshes, sculpt, bake textures, rig a skeleton, animate and export. Here it also rendered previews of its own work and fixed what it saw.

### Which is better for 3D modelling, Opus 5.5 or Fable 5.2?

On this monster, Fable 5.2 was far better: real anatomy, baked textures, a skeleton and six animations, against tubes and an egg-shaped head from Opus 5.5. The prompts were not identical, so treat it as one strong example, not a benchmark.

### How long does it take AI to make a game-ready 3D character?

About 45 minutes here, from the prompt to a finished pack with the model, textures and animations.

### Do I need to know Blender to make 3D models with AI?

Not for a result like this. I do not model in Blender. I gave a concept image and a clear prompt, and checked the result in my game.
