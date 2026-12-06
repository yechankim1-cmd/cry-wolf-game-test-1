// Story graph. Each node: label, bg ('day'|'night'), actors, lines [speaker, text], and either next or choices.
// Actor: [kind, leftPercent, widthPercent, extraClass]
const field = [["boy", 30, 13], ["sheep", 52, 11], ["sheep", 64, 10], ["sheep", 75, 11]];
const village = [["boy", 25, 13], ["villager", 55, 13], ["villager", 72, 12, "flip"], ["sheep", 88, 9]];

export const STORY = {
  title: {
    label: "Title", actors: field,
    lines: [["", "<h1>The Boy Who Cried Wolf</h1><em>A Different Perspective</em><br>An interactive story about honesty, trust and community responsibility (EST 205). Tap <b>Next</b> to begin."]],
    next: "intro"
  },
  intro: {
    label: "Scene 1 · The Boy's Choice", actors: field,
    lines: [
      ["Narrator", "Once upon a time, in a quiet village among the green hills, a young shepherd boy watched over the village sheep."],
      ["Narrator", "Day after day he sat alone on the hillside. The villagers were busy, and nobody came to talk to him."],
      ["Boy", "Same hills, same clouds, same sheep... Does anyone even remember I'm up here?"]
    ],
    choices: [
      ["A. Shout \"Wolf!\" as a joke", "joke", "lie"],
      ["B. Stay silent and put up with the boredom", "silent", "silent"],
      ["C. Honestly tell the villagers he feels lonely", "honest", "honest"]
    ]
  },
  joke: {
    label: "Scene 1 · The Joke", actors: [["boy", 30, 13], ["villager", 60, 13], ["villager", 76, 12, "flip"], ["sheep", 90, 9]],
    lines: [
      ["Boy", "WOLF! WOLF! A wolf is attacking the sheep!"],
      ["Narrator", "The villagers dropped their tools and ran up the hill, out of breath."],
      ["Villager", "Where is it? Where's the wolf?"],
      ["Boy", "Ha ha! There's no wolf! You should see your faces!"],
      ["Narrator", "No one was hurt. But the villagers walked home angry and confused."]
    ],
    next: "council"
  },
  silent: {
    label: "Scene 1 · Silence", actors: field,
    lines: [
      ["Narrator", "The boy said nothing. He carved little sticks and counted clouds, but the loneliness grew heavier every day."],
      ["Boy", "Maybe it doesn't matter. Nobody would listen anyway."],
      ["Narrator", "One evening he looked so tired that a villager noticed him at the well and told the others."]
    ],
    next: "council"
  },
  honest: {
    label: "Scene 1 · An Honest Word", actors: village,
    lines: [
      ["Boy", "Excuse me... I don't want to bother anyone. But it gets very lonely on the hill. Sometimes I'm scared nobody would hear me if I needed help."],
      ["Villager", "Thank you for telling us the truth. That took courage."],
      ["Narrator", "The villagers gathered at the well to talk about what they had heard."]
    ],
    next: "council"
  },
  council: {
    label: "Scene 2 · The Villagers' Response", actors: [["boy", 20, 12], ["villager", 45, 13, "flip"], ["villager", 62, 12], ["villager", 80, 13, "flip"]],
    lines: "council",
    choices: [
      ["Punish the boy and stop trusting him", "punish", "punish"],
      ["Ask him why, and offer personal support", "support", "support"],
      ["Create a shared safety rule: a warning bell + two villagers verify emergencies", "rule", "rule"]
    ]
  },
  punish: {
    label: "Scene 2 · Punishment", actors: [["boy", 25, 12, "sad"], ["villager", 60, 13, "flip"], ["villager", 76, 12]],
    lines: [
      ["Villager", "You've wasted our time. From now on, we won't believe a word you say."],
      ["Narrator", "The boy was sent back to the hill alone. Nobody asked how he felt, and nobody visited."],
      ["Boy", "Then I really am on my own."]
    ],
    next: "wolf"
  },
  support: {
    label: "Scene 2 · Support", actors: [["boy", 35, 12], ["villager", 55, 13, "flip"]],
    lines: [
      ["Villager", "Tell me why. What's really going on up there?"],
      ["Boy", "I'm lonely. The days are long and I feel invisible."],
      ["Villager", "Then I'll bring my bread up to the hill at noon. You won't be invisible to me."],
      ["Narrator", "One villager, Martha, began visiting every day. The others stayed busy."]
    ],
    next: "wolf"
  },
  rule: {
    label: "Scene 2 · A Shared Rule", actors: [["boy", 22, 12], ["bell", 42, 12], ["villager", 62, 13, "flip"], ["villager", 80, 12]],
    lines: [
      ["Villager", "Let's not just blame one child. Safety belongs to all of us."],
      ["Narrator", "The village hung a warning bell on the hill. Anyone who rings it gets help, and two villagers always go first to check the danger."],
      ["Villager", "And we'll take turns keeping the shepherd company."],
      ["Boy", "I promise to ring it only when it's real."]
    ],
    next: "wolf"
  },
  wolf: {
    label: "Scene 3 · The Wolves", bg: "night", actors: [["boy", 22, 12], ["sheep", 42, 10], ["sheep", 52, 10], ["wolf", 63, 25, "enter"], ["wolfTwo", 81, 19], ["wolfThree", 98, 18]],
    sfx: "wolf",
    lines: [
      ["Narrator", "Weeks later, at dusk, shadows slipped out of the forest. This time, a pack of real wolves had found the flock."],
      ["Boy", "No... they're real! WOLVES! Please, somebody help!"]
    ],
    next: "ending"
  },
  end1: {
    label: "Ending 1 · Loss of Trust", bg: "night", actors: [["boy", 33, 12, "sad"], ["wolf", 61, 27], ["wolfTwo", 80, 19], ["wolfThree", 97, 18]], ending: true,
    lines: [
      ["Narrator", "Down in the village, people heard the shouting... and shook their heads."],
      ["Villager", "It's that boy again. We won't fall for it twice."],
      ["Narrator", "No one came. The wolves scattered the flock, and the sheep were lost."],
      ["Narrator", "<em>Trust, once broken and never repaired, left the whole village poorer.</em>"]
    ],
    next: "reflect"
  },
  end2: {
    label: "Ending 2 · Individual Understanding", bg: "night", actors: [["boy", 28, 12], ["villager", 45, 13], ["sheep", 58, 10], ["wolf", 70, 24], ["wolfTwo", 86, 19], ["wolfThree", 99, 17]], ending: true,
    lines: [
      ["Narrator", "Martha heard the boy's voice. Because she knew him, she believed him and ran up with a torch."],
      ["Villager", "Wave your crook! Together, make noise!"],
      ["Narrator", "The wolves fled into the trees. The sheep were saved."],
      ["Boy", "Martha... I'm sorry for the trouble I caused before. Thank you for believing me."],
      ["Narrator", "<em>One caring person made the difference, but the rest of the village was still not ready.</em>"]
    ],
    next: "reflect"
  },
  end3: {
    label: "Ending 3 · Collective Responsibility", bg: "night", actors: [["bell", 16, 11, "ring"], ["boy", 28, 12], ["villager", 44, 13], ["villager", 57, 12], ["sheep", 68, 10], ["wolf", 74, 23], ["wolfTwo", 89, 18], ["wolfThree", 101, 16]], ending: true,
    sfx: "bell",
    lines: [
      ["Narrator", "The boy rang the warning bell. Two villagers rushed up first, saw the wolves, and called everyone."],
      ["Villager", "It's real! Bring torches, everyone!"],
      ["Narrator", "The whole village came together. The wolves ran away, and every sheep was saved."],
      ["Boy", "Thank you all. I'll never cry wolf falsely. This bell belongs to everyone."],
      ["Narrator", "<em>When trust is built into the community, everyone is safer.</em>"]
    ],
    next: "reflect"
  },
  reflect: {
    label: "Final Reflection", actors: [["boy", 30, 12], ["villager", 50, 12, "flip"], ["sheep", 70, 10]],
    lines: "reflect", final: true
  }
};

export const REFLECTION = `<h1>“If the joke had harmed no one, was the lie still wrong?”</h1>
<div class="box"><b>Deontology (Kant):</b> Lying is wrong in itself, whatever the outcome. A harmless joke still treats people only as a means to an end and breaks the duty to be honest.</div>
<div class="box"><b>Utilitarianism:</b> Judge actions by their results. A harmless lie may seem fine, but it wears down trust, and that can cost the whole flock later.</div>
<div class="box"><b>Communitarianism:</b> Honesty and safety are shared goods. The village also has a duty to include the lonely boy and to build fair systems such as the bell and the two people who verify emergencies.</div>
<em>Which ending did you reach, and which perspective explains it best? Tap Restart to try other choices.</em>`;
