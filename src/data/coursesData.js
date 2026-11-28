/**
 * Photography Academy — Official Curriculum Dataset
 * Six photography courses with lessons, visual examples, and quizzes.
 */

export const coursesData = [
  {
    id: 'vol-1',
    volumeNumber: 'COURSE 1',
    title: 'Phone Camera Lenses, Sensors & Focus',
    subtitle: 'Learn how phone cameras handle light, focus, and exposure.',
    description: 'Practise using focus and exposure controls, avoiding unnecessary digital zoom, and keeping the camera glass clean.',
    coverImage: 'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=1200&q=80',
    totalDuration: '35 min',
    lessonsCount: 4,
    lessons: [
      {
        id: 'lesson-1',
        number: '01',
        title: 'Sensor Size and Megapixels',
        duration: '8 min',
        overview: "Megapixels describe resolution, but they do not tell the whole story of image quality.",
        content: `Sensor size, lens quality, light, and processing all matter. In dim light, noise and processing artifacts may become more visible. Try moving toward a brighter source and compare the details in the resulting photo.`,
        takeaways: ["Megapixels alone do not determine image quality.","Phone cameras often keep more of a scene in focus than larger-camera setups.","Clean camera glass if photos look hazy."],
        comparison: {
          title: "Digital zoom and moving closer",
          description: "Compare a digital crop with a photo made from a closer position.",
          badImage: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80',
          badLabel: "Digital crop",
          goodImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Move closer",
        }
      },
      {
        id: 'lesson-2',
        number: '02',
        title: 'Focus and Exposure Controls',
        duration: '9 min',
        overview: "Learn how tapping the screen may affect focus and exposure on your phone.",
        content: `Camera apps differ. A tap may set focus, exposure, or both; some apps also offer a lock or brightness control. Try photographing a bright window and lower exposure if you want to retain more detail outside. Check whether the room then becomes too dark.`,
        takeaways: ["Check how your camera app responds to a tap.","Lock focus or exposure if your app offers it and you want those settings to stay fixed.","Reducing exposure can preserve highlights while darkening shadows."],
        comparison: {
          title: "Exposure on a bright window",
          description: "Compare automatic exposure with a darker exposure that retains window detail.",
          badImage: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80',
          badLabel: "Automatic exposure",
          goodImage: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Exposure lowered",
        }
      },
      {
        id: 'lesson-3',
        number: '03',
        title: 'Camera Distance and Perspective',
        duration: '9 min',
        overview: "See how your position changes the proportions of a close portrait.",
        content: `When the camera is close to a face, the nearest features can look larger than those farther away. Step back and reframe for a more natural perspective, or move closer when you want the stronger effect.`,
        takeaways: ["Camera distance has a strong effect on perspective.","Stepping back reduces the difference in apparent size between near and far features.","Move the phone carefully when photographing buildings to keep vertical lines straight."],
        comparison: {
          title: "Camera distance and perspective",
          description: "Compare a close camera position with a shot taken farther back.",
          badImage: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=900&q=80',
          badLabel: "Close position",
          goodImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Farther back",
        }
      },
      {
        id: 'lesson-4',
        number: '04',
        title: 'Lens Smudges and Flare',
        duration: '9 min',
        overview: "Learn how dust and fingerprints on camera glass can affect a photo.",
        content: `A fingerprint or dust on camera glass can scatter light and reduce contrast, especially near bright lights. Gently wipe the glass with a soft, clean cloth. Shade the lens with your hand when photographing toward bright light, if your hand stays outside the frame.`,
        takeaways: ["Check the camera glass if photos look hazy.","Use a soft, clean cloth to wipe the glass.","Shading the lens may reduce flare when photographing toward a bright source."],
        comparison: {
          title: "Clean camera glass",
          description: "Compare how a smudge and clean glass can affect bright lights.",
          badImage: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80',
          badLabel: "Smudged glass",
          goodImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Clean glass",
        }
      }
    ],
    quiz: {
      id: 'quiz-vol-1',
      title: 'Check your understanding: phone camera optics',
      passingScore: 75,
      questions: [
        {
          id: 'q1-1',
          question: "Why can digital zoom reduce fine detail?",
          options: ["It enlarges a crop, so fewer original pixels represent the subject.","It changes the lens aperture.","It always slows the shutter speed.","It changes the camera’s focus distance."],
          correctIndex: 0,
          explanation: "Digital zoom crops and enlarges the image. The result may look softer, though processing and phone models differ. If practical, move closer or use an optical camera setting."
        },
        {
          id: 'q1-2',
          question: "What can lowering exposure do in a scene with a bright window?",
          options: ["Brighten the room without changing the window.","Preserve more detail in the window while making darker areas darker.","Change the camera’s focal length.","Lock the camera’s white balance."],
          correctIndex: 1,
          explanation: "Reducing exposure can keep bright areas from turning featureless white. Check whether important shadow detail remains visible."
        },
        {
          id: 'q1-3',
          question: "Why can a close phone portrait make the nearest facial features look larger?",
          options: ["The camera is close to the face, which exaggerates perspective.","The phone has too many megapixels.","The shutter speed is too fast.","The screen aspect ratio stretches the face."],
          correctIndex: 0,
          explanation: "The difference in distance between the nose and ears is more pronounced from close up. Stepping back changes perspective; focal length alone is not the whole cause."
        },
        {
          id: 'q1-4',
          question: "What can a smudge on camera glass do when photographing bright lights?",
          options: ["Change the photo’s aspect ratio.","Scatter light and create haze or lower contrast.","Increase the sensor’s resolution.","Make the camera select a faster shutter."],
          correctIndex: 1,
          explanation: "Oil or dust can scatter light. Clean the camera glass and compare a test photo to see whether the haze improves."
        }
      ]
    }
  },
  {
    id: 'vol-2',
    volumeNumber: 'COURSE 2',
    title: 'Exposure on a Phone Camera',
    subtitle: 'Explore shutter speed, ISO, and exposure.',
    description: 'Learn how shutter speed and ISO affect brightness, motion, and image noise. Practise balancing exposure while keeping important detail.',
    coverImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&q=80',
    totalDuration: '45 min',
    lessonsCount: 4,
    lessons: [
      {
        id: 'lesson-1',
        number: '01',
        title: 'Aperture on Phone Cameras',
        duration: '11 min',
        overview: "Many phone cameras have a fixed aperture. Learn which exposure controls may still be available.",
        content: `If your camera does not let you change aperture, exposure is usually adjusted through shutter speed, ISO, or automatic processing. Some phones have multiple lenses or adjustable apertures. Portrait blur may be made with software, so check how your phone creates it.`,
        takeaways: ["Check whether your phone offers aperture control; many do not.","Shutter speed affects how movement is recorded.","ISO and image processing can affect brightness and visible noise."],
        comparison: {
          title: "ISO and image noise",
          description: "Illustration comparing lower and higher ISO in the same scene.",
          badImage: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80',
          badLabel: "Higher ISO example",
          goodImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Lower ISO example",
        }
      },
      {
        id: 'lesson-2',
        number: '02',
        title: 'Shutter Speed and Movement',
        duration: '11 min',
        overview: "Learn how exposure time affects motion blur in a photo.",
        content: `A moving subject can blur when the shutter stays open longer. A faster shutter can freeze more movement, but needs more light or a higher ISO. Photograph someone walking in bright and dim light and compare. The useful shutter speed depends on movement, stability, and the effect you want.`,
        takeaways: ["A faster shutter records movement over less time.","A faster shutter may require more light or a higher ISO.","A slower shutter can show movement when the camera is steady."],
        comparison: {
          title: "Shutter speed and motion",
          description: "Compare a longer exposure with a faster shutter for a moving subject.",
          badImage: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80',
          badLabel: "Longer exposure",
          goodImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Faster shutter",
        }
      },
      {
        id: 'lesson-3',
        number: '03',
        title: 'Computational HDR',
        duration: '11 min',
        overview: "See how phone processing can handle a scene with bright and dark areas.",
        content: `Some phones combine exposures or use other processing to retain detail in bright and dark areas. HDR can help in high-contrast light, but results vary and may show artifacts. Compare HDR on and off when your phone offers that option.`,
        takeaways: ["HDR can help retain detail in a high-contrast scene.","Processing and results vary by phone and camera app.","Check for halos or flat-looking shadows in the finished photo."],
        comparison: {
          title: "HDR processing",
          description: "Compare a processed HDR look with a version that keeps more contrast.",
          badImage: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80',
          badLabel: "Strong HDR look",
          goodImage: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=900&q=80',
          goodLabel: "More contrast",
        }
      },
      {
        id: 'lesson-4',
        number: '04',
        title: 'Exposure Value and Meters',
        duration: '12 min',
        overview: "Understand stops and what a camera meter reading can tell you.",
        content: `A stop represents a doubling or halving of exposure. In manual photography, exposure value relates the aperture (N) and shutter time (t): EV = log₂(N² / t) at ISO 100. ISO changes the exposure value for the same aperture and shutter time. A camera meter compares the scene with a reference and shows exposure relative to it. A zero reading does not guarantee the photo looks right; check the image and adjust for the subject and lighting.`,
        takeaways: ["One stop represents a doubling or halving of exposure.","A meter reading is a guide, not a judgement of the finished photo.","Check important highlights and shadows in the preview."],
        comparison: {
          title: "Exposure adjustment",
          description: "Compare a brighter exposure with one adjusted to retain highlight detail.",
          badImage: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=900&q=80',
          badLabel: "Brighter exposure",
          goodImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Adjusted exposure",
        }
      }
    ],
    quiz: {
      id: 'quiz-vol-2',
      title: 'Check your understanding: exposure',
      passingScore: 75,
      questions: [
        {
          id: 'q2-1',
          question: "Why can’t you change aperture on many phone cameras?",
          options: ["Those cameras use a fixed physical aperture.","The camera sensor cannot record different brightness levels.","Aperture is only used for video.","The phone disables aperture to save storage."],
          correctIndex: 0,
          explanation: "If the phone does not provide an aperture control, you cannot change that lens opening. The camera manages exposure through other settings and processing."
        },
        {
          id: 'q2-2',
          question: "What may happen when a phone uses a high ISO in dim light?",
          options: ["The lens becomes wider.","Noise or processing artifacts may become more visible.","The shutter always gets faster.","The photo’s perspective changes."],
          correctIndex: 1,
          explanation: "Higher ISO can make the sensor signal brighter along with noise. Phone processing may reduce visible noise but can also soften detail."
        },
        {
          id: 'q2-3',
          question: "What is one way to reduce motion blur in a moving subject?",
          options: ["Use a slower shutter speed in every situation.","Use a faster shutter speed, if available and there is enough light.","Move the camera closer to the subject.","Increase the image resolution."],
          correctIndex: 1,
          explanation: "A faster shutter records movement over less time. The speed you need depends on how fast the subject moves and the look you want."
        },
        {
          id: 'q2-4',
          question: "What does a change of +2 stops represent?",
          options: ["Four times the exposure of the reference setting.","Twice the exposure of the reference setting.","Half the exposure of the reference setting.","A change in colour temperature."],
          correctIndex: 0,
          explanation: "Each stop doubles exposure, so two stops represent a fourfold change. Meter displays and exposure controls may present this differently."
        }
      ]
    }
  },
  {
    id: 'vol-3',
    volumeNumber: 'COURSE 3',
    title: 'Composition: Lines, Balance & Framing',
    subtitle: 'Practise using lines, open space, and framing to build a composition.',
    description: 'Learn to level horizons, use leading lines, place a subject in open space, and frame a scene with foreground elements.',
    coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    totalDuration: '40 min',
    lessonsCount: 4,
    lessons: [
      {
        id: 'lesson-1',
        number: '01',
        title: 'Level Horizons',
        duration: '10 min',
        overview: "Learn when a level horizon helps and how a grid can guide you.",
        content: `A tilted horizon can distract when the scene is meant to feel level. Use a grid or level guide, then check the frame edges. A deliberate tilt can work when it supports the photo.`,
        takeaways: ["A grid can help you check a horizon.","Look at the frame edges as well as the subject.","A tilt can be deliberate when it suits the image."],
        comparison: {
          title: "Level horizons",
          description: "Compare a tilted horizon with a level composition.",
          badImage: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80',
          badLabel: "Tilted horizon",
          goodImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Level horizon",
        }
      },
      {
        id: 'lesson-2',
        number: '02',
        title: 'Leading Lines',
        duration: '10 min',
        overview: "Use lines to guide attention through a photograph.",
        content: `Roads, railings, shadows, and paths can guide the viewer through a photograph. Notice where the lines lead: they may point toward your subject, create depth, or lead the eye out of the frame.`,
        takeaways: ["Look for lines in the foreground and background.","Check where the lines lead.","Change your position to change how lines meet in the frame."],
        comparison: {
          title: "Leading lines",
          description: "Compare competing lines with lines that guide attention through the frame.",
          badImage: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80',
          badLabel: "Competing lines",
          goodImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Lines lead through frame",
        }
      },
      {
        id: 'lesson-3',
        number: '03',
        title: 'Negative Space',
        duration: '10 min',
        overview: "Use open space to change how a subject feels in the frame.",
        content: `The open area around a subject can make a frame feel spacious, quiet, or large in scale. The rule of thirds is one way to place a subject, but it is a guide rather than a requirement. Try placing a person against a plain wall or open sky, and check the edges for distractions.`,
        takeaways: ["Open space is part of the composition.","A small subject in a large frame can suggest scale or solitude.","Check for distracting objects near the edges."],
        comparison: {
          title: "Negative space",
          description: "Compare a crowded frame with more open space around the subject.",
          badImage: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80',
          badLabel: "Crowded frame",
          goodImage: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=900&q=80',
          goodLabel: "More open space",
        }
      },
      {
        id: 'lesson-4',
        number: '04',
        title: 'Frames Within Frames',
        duration: '10 min',
        overview: "Use a doorway, window, or gap to add layers to a photograph.",
        content: `A doorway, window, or gap between branches can frame a subject and add foreground, middle ground, and background. Check that the framing element does not cover important parts of the subject.`,
        takeaways: ["Look for natural or architectural frames.","A foreground frame can add depth.","Keep the subject easy to see."],
        comparison: {
          title: "Framing a subject",
          description: "Compare a direct view with a view through a foreground frame.",
          badImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
          badLabel: "Direct view",
          goodImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Framed view",
        }
      }
    ],
    quiz: {
      id: 'quiz-vol-3',
      title: 'Check your understanding: composition',
      passingScore: 75,
      questions: [
        {
          id: 'q3-1',
          question: "What can an unintended tilted horizon do to a landscape photo?",
          options: ["Increase detail in the sky.","Distract from the scene or make it feel unbalanced.","Change the camera’s focal length.","Make the image sharper."],
          correctIndex: 1,
          explanation: "A level horizon often suits a calm landscape, but a tilt is not automatically wrong. Choose it deliberately."
        },
        {
          id: 'q3-2',
          question: "How can leading lines help a composition?",
          options: ["Guide attention through the frame toward a subject or another point.","Change the exposure automatically.","Reduce image noise.","Switch the phone to another lens."],
          correctIndex: 0,
          explanation: "Lines create visual direction. Check where they lead before taking the photo."
        },
        {
          id: 'q3-3',
          question: "What can negative space add to a photograph?",
          options: ["More resolution in the subject.","Room around the subject and a sense of scale, quiet, or simplicity.","A faster shutter speed.","A wider camera lens."],
          correctIndex: 1,
          explanation: "Open space is part of the composition. Its effect depends on the subject and how the space is used."
        },
        {
          id: 'q3-4',
          question: "When using a doorway to frame a subject, what should you check?",
          options: ["Whether the doorway is completely black.","Whether the doorway guides attention without hiding the subject.","Whether the subject is exactly centred.","Whether the photo uses digital zoom."],
          correctIndex: 1,
          explanation: "A darker foreground can help a brighter subject stand out, but the doorway does not always need to be in silhouette."
        }
      ]
    }
  },
  {
    id: 'vol-4',
    volumeNumber: 'COURSE 4',
    title: 'Light and Environmental Portraits',
    subtitle: 'Learn to recognise hard and soft light, and use window light in portraits.',
    description: 'Explore how light shapes a portrait and how a setting can add context. Practise photographing people with care.',
    coverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
    totalDuration: '50 min',
    lessonsCount: 4,
    lessons: [
      {
        id: 'lesson-1',
        number: '01',
        title: 'Hard and Soft Light',
        duration: '12 min',
        overview: "Learn to recognise hard and soft light by looking at shadow edges.",
        content: `Hard light creates sharper shadow edges; soft light creates more gradual edges. The apparent size of the light source matters: a nearby large window often gives softer light than a small, distant source. Turn the subject and observe how the shadows change.`,
        takeaways: ["Hard light creates sharper shadow edges.","A larger apparent light source often creates softer light.","The subject’s position affects the light pattern."],
        comparison: {
          title: "Hard and soft light",
          description: "Compare direct light with softer window light.",
          badImage: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=900&q=80',
          badLabel: "Hard light",
          goodImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Soft light",
        }
      },
      {
        id: 'lesson-2',
        number: '02',
        title: 'Window Light and Contrast',
        duration: '12 min',
        overview: "Use window light to create different patterns across a face.",
        content: `Place a subject near a window and turn their face toward or away from it. Side light can create a bright side and a darker side, revealing shape. This use of light and shadow is called chiaroscuro; Rembrandt-style lighting is one example that can create a small triangle of light on the shadowed cheek. Adjust angle and distance to change the contrast; there is no single required position.`,
        takeaways: ["Side light can reveal the shape of a face.","Change the subject’s angle to change the light pattern.","Watch for mixed colour from other lights in the room."],
        comparison: {
          title: "Window light",
          description: "Compare front lighting with light coming from one side.",
          badImage: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80',
          badLabel: "Front light",
          goodImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Side window light",
        }
      },
      {
        id: 'lesson-3',
        number: '03',
        title: 'Golden Hour and Blue Hour',
        duration: '13 min',
        overview: "Notice how daylight colour and direction change near sunrise and sunset.",
        content: `Light changes around sunrise and sunset. Timing and colour vary with location, weather, and season. Near dusk, cool sky light may mix with warmer lamps. Photograph the same scene at different times and compare.`,
        takeaways: ["Low-angle sunlight can create longer shadows.","Cool sky light may mix with warmer artificial lights near dusk.","White balance affects how the camera records colour."],
        comparison: {
          title: "Light at different times",
          description: "Compare bright daylight with cooler light near dusk.",
          badImage: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80',
          badLabel: "Daylight",
          goodImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Dusk",
        }
      },
      {
        id: 'lesson-4',
        number: '04',
        title: 'Environmental Portraits',
        duration: '13 min',
        overview: "Use a person’s surroundings to add context to a portrait.",
        content: `An environmental portrait uses the setting to tell us something about the person. Include a workplace, tool, or meaningful place while keeping the person easy to find in the frame. Portrait mode can blur backgrounds, but results vary and details may be obscured.`,
        takeaways: ["The setting can add context to a portrait.","Keep the person clear within the composition.","Check blurred edges when using portrait mode."],
        comparison: {
          title: "Portrait context",
          description: "Compare a blurred background with a setting that remains visible.",
          badImage: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=900&q=80',
          badLabel: "Blurred background",
          goodImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Visible setting",
        }
      }
    ],
    quiz: {
      id: 'quiz-vol-4',
      title: 'Check your understanding: light and portraits',
      passingScore: 75,
      questions: [
        {
          id: 'q4-1',
          question: "What generally makes shadows softer?",
          options: ["A light source that appears larger from the subject’s position.","A brighter camera screen.","A higher megapixel count.","A faster shutter speed."],
          correctIndex: 0,
          explanation: "A nearby window can appear large and produce gradual shadow edges. Distance, diffusion, and surroundings also affect the light."
        },
        {
          id: 'q4-2',
          question: "What can side window light do to a portrait?",
          options: ["Blur the background automatically.","Change the subject’s eye colour.","Create brighter and darker areas that show the shape of the face.","Keep every part of the face equally bright."],
          correctIndex: 2,
          explanation: "Changing the subject’s angle to the window changes the light pattern. Try a few positions and compare."
        },
        {
          id: 'q4-3',
          question: "What colour mix might you see around dusk in a city?",
          options: ["Only neutral white light.","Cooler sky light alongside warmer artificial lights.","A colour cast determined by megapixels.","The same colour in every location."],
          correctIndex: 1,
          explanation: "The exact colours depend on the sky and lamps. Mixed light can create different colour casts across the scene."
        },
        {
          id: 'q4-4',
          question: "What makes a portrait environmental?",
          options: ["The setting adds information about the person or their activity.","The background is always blurred.","The photo is taken outdoors.","The subject is photographed from far away."],
          correctIndex: 0,
          explanation: "The background becomes part of the story. Keep it visible without letting it compete too strongly with the subject."
        }
      ]
    }
  },
  {
    id: 'vol-5',
    volumeNumber: 'COURSE 5',
    title: 'Documentary Photography and Timing',
    subtitle: 'Street photography ethics, candid timing, and visual storytelling.',
    description: 'Practise building a frame, noticing visual relationships, and photographing people with care.',
    coverImage: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=1200&q=80',
    totalDuration: '40 min',
    lessonsCount: 4,
    lessons: [
      {
        id: 'lesson-1',
        number: '01',
        title: 'Anticipation and Timing',
        duration: '10 min',
        overview: "Choose a frame and wait for a moment that fits the scene.",
        content: `Choose a background or patch of light, frame it, and wait for a moment that fits. This can give you time to check the composition. Keep your camera use considerate and visible.`,
        takeaways: ["Prepare the frame before the moment if that helps.","Watch the scene and be ready to adjust.","Photograph people with consideration."],
        comparison: {
          title: "Waiting for a moment",
          description: "Compare following a subject with preparing a frame and waiting.",
          badImage: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80',
          badLabel: "Following the subject",
          goodImage: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Waiting in the frame",
        }
      },
      {
        id: 'lesson-2',
        number: '02',
        title: 'Juxtaposition',
        duration: '10 min',
        overview: "Put two elements together to create a visual relationship.",
        content: `Juxtaposition places two elements together so their contrast or similarity creates meaning. Look for repeated colours, shapes, or ideas, then frame them so the connection is easy to see.`,
        takeaways: ["Look for visual similarities or contrasts.","Make the relationship between elements clear.","Check the background for distractions."],
        comparison: {
          title: "Juxtaposition",
          description: "Compare a scene without a clear relationship to one where two elements connect.",
          badImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
          badLabel: "Separate elements",
          goodImage: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Elements in relation",
        }
      },
      {
        id: 'lesson-3',
        number: '03',
        title: 'Ethics and Public Photography',
        duration: '10 min',
        overview: "Think about dignity, consent, and context when photographing people.",
        content: `Photograph people with respect. Avoid turning someone’s distress into a spectacle, and consider how the image may affect them. Laws and rules differ by location, so check local guidance. If a person objects, respond calmly and consider their request.`,
        takeaways: ["Treat people with respect and dignity.","Consider the context in which a photo may be seen.","Local laws and rules vary."],
        comparison: {
          title: "Photographing people with care",
          description: "Compare an intrusive view with a frame that gives the subject space.",
          badImage: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=900&q=80',
          badLabel: "Close, intrusive view",
          goodImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Respectful distance",
        }
      },
      {
        id: 'lesson-4',
        number: '04',
        title: 'Black and White',
        duration: '10 min',
        overview: "Use monochrome to study light, shadow, texture, and shape.",
        content: `Removing colour can make brightness, shadow, texture, and shape easier to study. It can also remove useful colour relationships, so it is not automatically an improvement. Compare a monochrome version with the colour original.`,
        takeaways: ["Tonal contrast matters in black-and-white photos.","Texture and shape can stand out without colour.","A monochrome filter cannot fix a weak composition."],
        comparison: {
          title: "Colour and monochrome",
          description: "Compare a colour frame with a monochrome study of light and shape.",
          badImage: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80',
          badLabel: "Colour detail",
          goodImage: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Monochrome study",
        }
      }
    ],
    quiz: {
      id: 'quiz-vol-5',
      title: 'Check your understanding: documentary photography',
      passingScore: 75,
      questions: [
        {
          id: 'q5-1',
          question: "How can choosing a frame before a person enters it help?",
          options: ["You can compose around the setting and wait for a moment that fits.","It guarantees a sharp photo.","It removes the need to consider privacy.","It makes the phone camera focus faster."],
          correctIndex: 0,
          explanation: "Preparing the frame can help you respond when something happens. It does not guarantee a successful image, so watch the scene and adjust."
        },
        {
          id: 'q5-2',
          question: "What is juxtaposition in a photograph?",
          options: ["A method for changing shutter speed.","Elements placed together so their relationship adds meaning.","A way to remove image noise.","A rule that requires a centred subject."],
          correctIndex: 1,
          explanation: "The elements might contrast or echo one another. Framing should make that relationship visible."
        },
        {
          id: 'q5-3',
          question: "What is a considerate approach when photographing people?",
          options: ["Photograph anyone in distress for dramatic effect.","Respect their dignity, consider the context, and respond calmly if someone objects.","Argue if someone is uncomfortable.","Assume the same legal rules apply everywhere."],
          correctIndex: 1,
          explanation: "Ethical choices depend on the situation. Local laws also vary, so the lesson should not present a universal legal rule."
        },
        {
          id: 'q5-4',
          question: "What can black and white help you notice?",
          options: ["Tonal contrast, light, shadow, texture, and shape.","A wider aperture.","A faster autofocus system.","More accurate colour."],
          correctIndex: 0,
          explanation: "Without colour, tonal contrast, texture, and structure may stand out more. Monochrome does not fix a weak composition by itself."
        }
      ]
    }
  },
  {
    id: 'vol-6',
    volumeNumber: 'COURSE 6',
    title: 'Editing Phone Photographs',
    subtitle: 'Use tone, colour, and detail controls with care.',
    description: 'Learn how editing can support a photograph without losing important detail or making colours look unnatural.',
    coverImage: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80',
    totalDuration: '35 min',
    lessonsCount: 4,
    lessons: [
      {
        id: 'lesson-1',
        number: '01',
        title: 'Tone Curves',
        duration: '9 min',
        overview: "Use a tone curve to adjust brightness and contrast.",
        content: `A tone curve maps brightness from shadows to highlights. A gentle S-shaped curve can increase contrast, while a strong curve may lose detail in dark or bright areas. Make small changes and compare with the original.`,
        takeaways: ["The curve changes tones from shadows to highlights.","A gentle S-curve can increase contrast.","An extreme curve can remove detail."],
        comparison: {
          title: "A gentle tone curve",
          description: "Compare a low-contrast image with a modest contrast adjustment.",
          badImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
          badLabel: "Unedited example",
          goodImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Gentle contrast",
        }
      },
      {
        id: 'lesson-2',
        number: '02',
        title: 'Highlights and White Balance',
        duration: '9 min',
        overview: "Adjust bright areas and colour while checking the whole image.",
        content: `Lowering highlights may reveal captured detail, but a large adjustment can make the image look unnatural. Adjust colour temperature by eye against the scene and skin tones. Slider values vary across apps and photos.`,
        takeaways: ["Highlight recovery cannot restore detail that was not captured.","White balance changes the overall colour appearance.","Check skin tones and neutral areas while editing."],
        comparison: {
          title: "Highlight adjustment",
          description: "Compare a strong highlight reduction with a gradual adjustment.",
          badImage: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80',
          badLabel: "Strong adjustment",
          goodImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Gradual adjustment",
        }
      },
      {
        id: 'lesson-3',
        number: '03',
        title: 'Saturation and Vibrance',
        duration: '8 min',
        overview: "Adjust colour without making it look unnatural.",
        content: `Saturation and vibrance controls differ across editing apps. In many tools, vibrance affects less-saturated colours more selectively, but check the result rather than assuming skin tones will be protected. Make small changes and watch for unnatural colours.`,
        takeaways: ["Saturation often affects colours broadly.","Vibrance may target less-saturated colours more selectively.","Check skin tones and bright colours in the result."],
        comparison: {
          title: "Colour adjustments",
          description: "Compare stronger colour with a more restrained edit.",
          badImage: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=900&q=80',
          badLabel: "Stronger colour",
          goodImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
          goodLabel: "Restrained colour",
        }
      },
      {
        id: 'lesson-4',
        number: '04',
        title: 'Sharpening and Noise Reduction',
        duration: '9 min',
        overview: "Balance visible noise with fine detail.",
        content: `Noise reduction can make grain less visible, but too much can soften hair, eyelashes, and fabric. Sharpening can make edges clearer, but too much creates halos. Some editing apps offer masking controls to limit sharpening to edges; the controls vary by app. Compare the edited image at normal viewing size and keep some texture.`,
        takeaways: ["Strong noise reduction can soften fine detail.","Excessive sharpening can create edge halos.","Compare with the original before finishing."],
        comparison: {
          title: "Noise and detail",
          description: "Compare heavy noise reduction with an image that keeps more texture.",
          badImage: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80',
          badLabel: "More smoothing",
          goodImage: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=900&q=80',
          goodLabel: "More texture",
        }
      }
    ],
    quiz: {
      id: 'quiz-vol-6',
      title: 'Check your understanding: editing',
      passingScore: 75,
      questions: [
        {
          id: 'q6-1',
          question: "What can happen when an S-curve is too strong?",
          options: ["Dark and bright areas may lose detail, and contrast may look harsh.","The image automatically becomes monochrome.","The camera changes focal length.","The file gains more resolution."],
          correctIndex: 0,
          explanation: "A tone curve changes brightness and contrast. Check that important shadow and highlight detail remains."
        },
        {
          id: 'q6-2',
          question: "How do saturation and vibrance often differ?",
          options: ["Saturation often affects colours broadly; vibrance may target less-saturated colours more selectively.","Vibrance only works on black-and-white images.","Saturation changes shutter speed.","They always produce identical results."],
          correctIndex: 0,
          explanation: "The behaviour depends on the editing app. Check skin tones and bright colours in the result."
        },
        {
          id: 'q6-3',
          question: "What can excessive noise reduction do to a portrait?",
          options: ["Soften fine detail in skin, hair, and clothing.","Increase the camera’s resolution.","Change the exposure after export.","Remove all colour from the photo."],
          correctIndex: 0,
          explanation: "Noise reduction can hide grain by smoothing the image. Use only as much as needed."
        },
        {
          id: 'q6-4',
          question: "How should you recover bright-sky detail in an edit?",
          options: ["Adjust highlights gradually and stop when the result looks natural.","Set the highlights slider to its minimum every time.","Paint the sky a solid blue.","Increase exposure by several stops."],
          correctIndex: 0,
          explanation: "If detail was not captured, an edit may not restore it. Large adjustments can create dull tones or edge artifacts."
        }
      ]
    }
  }
]
