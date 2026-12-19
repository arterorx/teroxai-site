---
title: 'I built a motion capture app for Blender in five days'
description: 'My game needed character animations, so I built MocapDial: a Mac app that turns an ordinary video into BVH or FBX for Blender. Models, licences, numbers.'
date: 2026-12-13
updated: 2026-12-19
lang: en
translationOf: video-zu-animation-blender-mac
cover: mocapdial
---

I am making a game, and its characters need to move like people. Walking, turning, ducking, fighting. In my [last 3D article](/blog/opus-vs-fable-3d-blender/) an AI model animated a monster by writing code, bone by bone. That works for a monster that crawls. For a person who walks, hand-made animation looks stiff very quickly.

So I wanted motion capture from a normal video, on my Mac. I did not find a tool I liked, so I built one: [MocapDial](/apps/mocapdial/), [free to try on the Mac App Store](https://apps.apple.com/app/id6842046862). This is how it came together, what was hard, and what it can and cannot do.

<div class="cta"><img class="cta__icon" src="/cta/mocapdial.png" alt="" width="64" height="64"><div class="cta__text"><strong>MocapDial: AI Motion Capture</strong><span>Free to track and preview. Full export $24.99 once, no subscription. Apple silicon, macOS 14 or later.</span></div><a class="cta__badge" href="https://apps.apple.com/app/id6842046862" rel="noopener" target="_blank"><img src="/cta/mac-app-store-en.svg" alt="Download on the Mac App Store" width="172" height="44"></a></div>

![A video of a dancer in a wide lunge on the left and a 3D character in Blender in the same pose on the right, driven by the motion from MocapDial](../../../assets/blog/mocapdial/video-to-character.jpg)

*Dancer video: Antoni Shkraba on Pexels.*

## What I found before building it

Classic motion capture means a suit with sensors or markers, cameras around a room, and a studio budget. Not for a solo developer.

Video motion capture exists, and the known services are good. But most of them run in the browser, so the video goes to someone else's server, and the useful parts sit behind a subscription. The free route is research code on GitHub. Many of those projects expect a Python setup and an NVIDIA graphics card, which a Mac does not have. And many of the best research models have licences that forbid commercial use.

What I wanted was simple: drop a video onto a Mac app, get an animation that opens in Blender. Nothing uploaded, nothing to install besides the app.

## Five days from idea to App Store

The idea came on November 29. On December 4, MocapDial went live on the Mac App Store. Like all my apps, it was built with AI coding agents, and most of those five days went into tests and decisions, not into typing code.

The first question was which model turns a video frame into a 3D pose. Before writing the app, I tested the options on my MacBook Air M2 with 8 GB of memory:

- **Apple Vision**, built into macOS. Free and already there, but it gives 17 joints with no feet, the skeleton shakes, and it loses the pose when an arm hides the body.
- **A large research model from Meta (SAM 3D Body).** The most accurate of everything I tried, but on my Mac it needed 1.3 to 1.6 seconds per frame. A 10-second clip would take minutes.
- **InstantHMR, in its commercial version.** About 1.5 times more accurate than Apple Vision and MediaPipe in my tests, small enough (83 MB) to run fast on a Mac, and trained only on images that allow commercial use.

The licence decided a lot. Several well known models were out simply because their licence does not allow selling an app with them. InstantHMR has a separate variant for commercial use, and that is the one MocapDial runs. Apple Vision is still there, but only to find the person in the frame.

## The hard part was not the model

A pose model gives you a skeleton for each frame. Putting those frames one after another does not give you a usable animation yet. Four things took most of the work.

**Skating feet.** Every model I tested lets the feet slide over the floor, even the best one. MocapDial finds the foot that is standing and keeps it planted while the body moves over it.

**Jitter.** Running the model on the Mac's graphics chip is fast, but its output is noisier than on the processor. The smoothing follows the motion: strong while the body moves evenly, light when you move fast, so a punch stays a punch.

**Stretching bones.** The model estimates each frame on its own, so an arm can be a bit longer in one frame than in the next. MocapDial measures every bone over the whole clip, takes the median and keeps it fixed. Left and right get the same length.

**The file format.** BVH is plain text and easy to write. FBX is a binary format with its own rules, and getting Blender to read it cleanly took a writer of its own.

On seven test clips compared with reference motion, the pose error after alignment was between 46 and 74 mm. On my MacBook Air M2 the whole pipeline runs at 19 to 23 frames per second, so tracking takes about as long as the clip.

![MocapDial window with a dance video on the left and the tracked 3D skeleton in the same lunge on the right](../../../assets/blog/mocapdial/app-window.jpg)

## From video to Blender, in short

The full guide with screenshots is on the app's own site: [how to turn a video into Blender animation on a Mac](https://mocapdial.app/video-to-blender-animation-mac/). In short:

1. **Film one person** with the whole body in the frame. A phone is enough. Things that cover the body, like a table between you and the camera, lower the quality. More on that in [how to film a video for motion capture](https://mocapdial.app/how-to-film-video-for-motion-capture/).
2. **Drop the video into MocapDial**, pick the part you need and press Track Motion.
3. **Check the result.** The video and the skeleton play side by side, and you can turn the 3D view to see the motion from any side.
4. **Export BVH or FBX** and import it in Blender with the standard importer.
5. **Move the motion onto your own character** with [MocapDial Retarget](https://mocapdial.app/blender-retarget-addon/), a free Blender add-on I made for this. It also takes Mixamo skeletons and other BVH and FBX files, and the [source code is on GitHub](https://github.com/arterorx/mocapdial-retarget).

![The Adjust panel in MocapDial with smoothing, keep feet planted, remove sudden jumps, stay in place, and bone names for MocapDial or Mixamo](../../../assets/blog/mocapdial/adjust.jpg)

If the motion is too smooth or too sharp, the Adjust panel changes smoothing, foot locking and a few other things without tracking the video again. It can also write Mixamo bone names into the file.

## What it does not do yet

Honest limits of the current version:

- body motion only, no fingers and no face;
- two people in one clip work as a beta: reliably when they stand side by side or one walks behind the other;
- one camera means depth and real-world scale are estimated, not measured;
- FBX files are tested in Blender. Other 3D programs may read them, but I have not checked them;
- it needs a Mac with Apple silicon and macOS 14 or later.

## Why it runs offline

MocapDial has no network access at all, so the video cannot leave the Mac. For me that was the point. The clips I film for my game are of me, at home, and I do not want them on someone's server just to get a walk cycle. It also means no account and no upload queue.

The pricing follows the same idea. Tracking and preview are free for the whole clip, three trial exports of the first 5 seconds let you test the result in your own scene, and the full export is one purchase of $24.99, no subscription.

<div class="cta"><img class="cta__icon" src="/cta/mocapdial.png" alt="" width="64" height="64"><div class="cta__text"><strong>MocapDial: AI Motion Capture</strong><span>Free to track and preview. Full export $24.99 once, no subscription. Apple silicon, macOS 14 or later.</span></div><a class="cta__badge" href="https://apps.apple.com/app/id6842046862" rel="noopener" target="_blank"><img src="/cta/mac-app-store-en.svg" alt="Download on the Mac App Store" width="172" height="44"></a></div>

## Questions people ask

### Can I turn a video into an animation for Blender?

Yes. Motion capture from video estimates a 3D skeleton for every frame and saves it as BVH or FBX, which Blender imports with its standard importers. With MocapDial you track the video on your Mac and export the file.

### Can I do motion capture without a suit?

Yes. Video motion capture needs only a camera and one person with the whole body in the frame. It is less precise than a suit or a marker studio, but for game characters and previs it is often enough.

### Is there free motion capture for a Mac?

MocapDial is free to track and preview, with three free trial exports of 5 seconds each. Free research projects exist on GitHub too, but many expect an NVIDIA graphics card and a Python setup.

### Which AI model does MocapDial use?

InstantHMR in its commercial version, run on the Mac through ONNX Runtime and Core ML. Apple Vision only finds the person in the frame.

### How long did it take to build?

Five days from the idea to the Mac App Store, with AI coding agents. Most of the time went into testing models and licences, not into writing code.
