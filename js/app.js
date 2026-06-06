// Gbe Body Interactive Security App State & Data

// 1. Chapter Data (Verbose Content for Interactive Reading)
const chapters = [
  {
    id: 1,
    title: "Chapter 1: The Modern Threat Landscape",
    subtitle: "Understanding Nigeria's multi-layered security challenges.",
    icon: "🛡️",
    content: `
      <h3>The Reality on the Ground</h3>
      <p>Nigeria’s security architecture is currently facing a complex, multi-layered crisis. From the urban high-rises of Lagos to the remote highways of Kaduna, security is no longer something that can be taken for granted. Insecurity is no longer a distant news headline; it is an immediate, daily reality that requires every Nigerian to transition from a passive bystander to an active, informed participant in their own survival.</p>
      
      <div class="stat-card">
        <h4>Key Security Challenges Faced by Nigerians</h4>
        <ul>
          <li><strong>Kidnapping for Ransom (KFR):</strong> Organized syndicates blocking inter-state highways, invading suburban residences, and using livestock or mock breakdowns as roadblocks.</li>
          <li><strong>The "One-Chance" Syndicate:</strong> A highly coordinated urban piracy system where commercial cars and buses are used to lure, trap, physically abuse, and financially deplete passengers.</li>
          <li><strong>Armed Banditry:</strong> Mass school kidnappings, village raids, and motorcycle-riding militias armed with assault rifles in the North-West and North-Central.</li>
          <li><strong>Urban Cultism & Gangs:</strong> Organized turf wars, daylight street robberies, and severe extortion ("Omo Onile") in Southern urban cities.</li>
          <li><strong>"Yahoo-Plus" & Rituals:</strong> Opportunistic abductions for spiritual rituals, frequently orchestrated via social engineering, dating apps, or fake job interviews.</li>
        </ul>
      </div>

      <h3>Regional Threat Analysis</h3>
      <p>To survive, you must adapt your security protocols to the specific region you are in. What saves you in Lagos might fail you in Maiduguri.</p>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Region</th>
              <th>Primary Threats</th>
              <th>Dominant Tactics</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>North-East</strong></td>
              <td>Insurgency (Boko Haram/ISWAP), IEDs, illegal roadblocks</td>
              <td>Staged military checkpoints, suicide bombers, logistics convoy ambushes</td>
            </tr>
            <tr>
              <td><strong>North-West</strong></td>
              <td>Armed banditry, mass school abductions, cattle rustling</td>
              <td>Motorcycle swarms, overnight village raids, highway blockades</td>
            </tr>
            <tr>
              <td><strong>North-Central</strong></td>
              <td>Herder-farmer clashes, banditry, highway abductions</td>
              <td>Agricultural community raids, strategic road obstacles, rural ambushes</td>
            </tr>
            <tr>
              <td><strong>South-West</strong></td>
              <td>One-Chance, traffic robberies, social engineering traps</td>
              <td>Go-slow smash-and-grab, fake commercial buses, social media luring</td>
            </tr>
            <tr>
              <td><strong>South-East</strong></td>
              <td>Separatist violence, sit-at-home enforcement, KFR</td>
              <td>Attacks on security formations, forced lockdowns, opportunistic abductions</td>
            </tr>
            <tr>
              <td><strong>South-South</strong></td>
              <td>Pipeline piracy, sea piracy, cult wars, kidnapping</td>
              <td>Boat-to-boat creek ambushes, cult reprisal shootings, suburban home invasions</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>The "Gbe Body" Mindset</h3>
      <p>"Gbe Body" is a Yoruba phrase translating to <strong>"move your body"</strong> or <strong>"stay active/alert"</strong>. In self-defense, it represents the ultimate survival philosophy: <strong>constant alertness, quick decision-making, and immediate, decisive action.</strong></p>
      <p>The "Gbe Body" mindset rejects the dangerous Nigerian habit of saying <em>"It is not my portion"</em> or <em>"God forbid"</em> without taking physical safety precautions. Faith is a pillar of Nigerian life, but as the proverb goes: <strong>"Pray to God, but lock your car doors."</strong></p>
    `
  },
  {
    id: 2,
    title: "Chapter 2: The Art of Multi-Dimensional Awareness",
    subtitle: "Awareness is 90% of self-defense.",
    icon: "🔍",
    content: `
      <h3>Adapting Cooper's Color Code for Nigeria</h3>
      <p>The Color Code of Awareness measures your psychological readiness. We must adapt it for Nigerian realities (markets, go-slow traffic, and chaotic motor parks).</p>
      
      <div class="awareness-grid">
        <div class="color-card state-white">
          <div class="color-header">State White: Unaware</div>
          <p>Head down, staring at your phone, headphones in both ears. Complete vulnerability. <strong>Never be in State White in a public space in Nigeria.</strong></p>
        </div>
        <div class="color-card state-yellow">
          <div class="color-header">State Yellow: Relaxed Alertness</div>
          <p><strong>The "Gbe Body" Baseline.</strong> Relaxed, but scanning the area. Aware of exits, anomalous behaviors, and keeping valuables secure. Confident posture.</p>
        </div>
        <div class="color-card state-orange">
          <div class="color-header">State Orange: Specific Alert</div>
          <p>An anomaly is spotted. A car slows down beside you; a bus has a suspicious layout; traffic ahead runs back. You formulate an immediate <em>"If-Then"</em> plan.</p>
        </div>
        <div class="color-card state-red">
          <div class="color-header">State Red: Action</div>
          <p>The threat is immediate. You execute your <em>"If-Then"</em> plan without hesitation. Run, barricade, defend, or comply if outgunned.</p>
        </div>
      </div>

      <h3>Situational Awareness in Public Spaces</h3>
      <ul>
        <li><strong>The "Go-Slow" (Traffic):</strong> Lock doors, wind up windows. Never leave laptops or phones visible on seats; place them on the floor or in the boot. Keep space between your car and the one ahead to avoid being boxed in.</li>
        <li><strong>Motor Parks & Bus Stops:</strong> Never board vehicles along the road. Board strictly inside registered parks, write on the union manifest, and wear backpacks on your chest.</li>
        <li><strong>ATMs & Banks:</strong> Use ATMs inside bank branches with active security. Scan for loiterers. Never accept help from strangers, and keep your PIN covered.</li>
      </ul>

      <h3>Digital Footprint Hygiene</h3>
      <p>Modern criminals target your digital footprint to estimate ransom amounts or swap your SIM card to wipe your savings.</p>
      <div class="security-box">
        <h4>🔒 Digital Security Best Practices</h4>
        <ul>
          <li><strong>Set a SIM PIN:</strong> Set a 4-digit PIN on your SIM card immediately. If stolen, thieves cannot access your bank OTPs.</li>
          <li><strong>Disable Biometrics in High-Risk Zones:</strong> Turn off Face/Fingerprint unlock on roads. Force criminals to guess a complex passcode. It buys you valuable time.</li>
          <li><strong>Stop "Live-Posting" on Social Media:</strong> Never post your current location in real-time. Post vacation or restaurant photos only after you leave.</li>
        </ul>
      </div>
    `
  },
  {
    id: 3,
    title: "Chapter 3: Anatomy of the Ambush: Staged Scenarios & Formats",
    subtitle: "Spotting highway and urban traps before you are caught.",
    icon: "⚠️",
    content: `
      <h3>Expressway Ambush Formats</h3>
      <p>An ambush relies on surprise, panic, and structural containment. Criminals exploit your driver instincts to stop or inspect your vehicle.</p>
      
      <div class="scenario-card">
        <h5>🐂 The "Cow Herd Crossing" Trap</h5>
        <p>A herd of cows is driven across the road. The driver stops. Armed men emerge from the surrounding bush to abduct occupants.</p>
        <p><em>Defense:</em> Scan far ahead. Stop at least 150-200m away and reverse or U-turn if clear. If already close and armed men emerge, do not stop; accelerate and ram through if necessary.</p>
      </div>

      <div class="scenario-card">
        <h5>📌 The "Spiked Road" (Tyre Puncture Trap)</h5>
        <p>Spikes, nail boards, or jagged rocks are placed on dark bends. Your tyre shatters. You pull over to change it, and get attacked.</p>
        <p><em>Defense:</em> <strong>Do NOT stop immediately.</strong> Drive on the bare rims. Modern cars can drive flat for several kilometers. Maintain speed (50-60 km/h) and drive to the nearest military checkpoint or busy fuel station.</p>
      </div>

      <div class="scenario-card">
        <h5>🥚 The "Egg-on-Windshield" Trap</h5>
        <p>A raw egg is thrown at your windshield. You spray water and turn on wipers. The egg yolk mixes with water and turns into a thick, opaque white paste, blinding you.</p>
        <p><em>Defense:</em> <strong>Keep wipers and water OFF.</strong> Look through side windows or clean edges, maintain speed, and drive out of the dark stretch before cleaning.</p>
      </div>

      <div class="scenario-card">
        <h5>🚨 The "Fake Checkpoint" Trap</h5>
        <p>Criminals dress in mismatched police/military uniforms, set up tires/cones in isolated areas, and selectively kidnap high-value drivers.</p>
        <p><em>How to spot:</em> No official police truck nearby, mismatched boots or plastic sandals, nervous behavior, set up in highly forested, isolated curves.</p>
      </div>

      <div class="scenario-card">
        <h5>💼 The "Fake Job Interview" & "Romantic" Trap</h5>
        <p>Unsolicited high-paying job interview invitations in uncompleted estates, or attractive social media matches pushing to meet in secluded short-let apartments.</p>
        <p><em>Defense:</em> Verify company website/domain (generic Gmail invites are red flags). Meet dating matches strictly in heavily crowded public malls or popular restaurants.</p>
      </div>
    `
  },
  {
    id: 4,
    title: "Chapter 4: The Legal Tightrope of Self-Defense",
    subtitle: "Knowing your rights, the pocket knife rule, and Katana displays.",
    icon: "⚖️",
    content: `
      <h3>The Law on Proportional Force</h3>
      <p>Under <strong>Sections 286 and 287 of the Criminal Code</strong>, the force you use in self-defense must be proportional to the threat. You are only permitted to use lethal force if you reasonably fear immediate death or grievous bodily harm.</p>
      <p>Retaliation is <strong>NOT</strong> self-defense. If an attacker flees and you shoot or chase them with an aluminum bat, you will be prosecuted for assault or murder.</p>

      <h3>The "Offensive Weapon" Trap (Section 403B)</h3>
      <p>The Criminal Code Act defines an <strong>offensive weapon</strong> as:</p>
      <blockquote>
        "any article, apart from a firearm, made or adapted for use for causing injury to the person or intended by the person having it for such use..."
      </blockquote>

      <div class="security-box">
        <h4>📦 The "Lawful Occasion" Rule for Pocket Knives</h4>
        <p>To carry a pocket knife or multi-tool legally in public, you must have an immediate, obvious, and legal utility purpose (e.g., an electrician stripping wires or a technician repairing servers).</p>
        <p><strong>Practical Advice:</strong> If you use a multi-tool for work, <strong>keep it stored inside a backpack or toolkit</strong> rather than in your pocket or clipped to your belt. Keeping it packed away helps prove you are transporting a utility tool rather than carrying a concealed weapon.</p>
      </div>

      <div class="excuse-card">
        <h4>⚔️ The Katana Sword & Home Display</h4>
        <p>A Katana is strictly illegal for public carry. However, keeping it mounted in your home as a decorative or collection piece is legal. Under Section 291, if your home is breached, you can spontaneously deploy <strong>any object within reach</strong>—including a decorative sword—to protect your life.</p>
        <p><em>The "Service Man or Collector" Pretext:</em> Realistically, "service men" (military/police) or registered martial arts collectors are permitted to transport tools/swords provided they are boxed and locked in the car boot with proper club credentials.</p>
      </div>
    `
  },
  {
    id: 5,
    title: "Chapter 5: Tactical Defensive Arsenal (The Practical Guide)",
    subtitle: "Verbose weapon specs, 10-star rating grids, and situation sets.",
    icon: "🏏",
    content: `
      <h3>Dedicated & Improvised Weapons Evaluation</h3>
      <p>To prepare you completely, each weapon is rated across five metrics out of 10 stars (⭐): Range, Damage, Mobility, Legality, and Ease of Use. See the detailed rating visualizations in the Weapon Analyzer tab!</p>

      <div class="stat-card">
        <h4>🎖️ Tactical Situational Sets (What to Carry)</h4>
        <ul>
          <li><strong>The "Inter-State Commuter" Set (Highway):</strong> Pepper Spray in driver's door pocket + Heavy Tactical Flashlight in armrest console + Aluminum Baseball Bat in car boot (stored inside a sports bag with glove and softball to establish a sports excuse).</li>
          <li><strong>The "Urban Walker" Set (Street):</strong> Pepper Spray in your outer pocket + Tactical Metal Pen clipped to shirt + Swiss Utility Multi-tool stored inside backpack zipped pouch (meeting the Lawful Occasion rule).</li>
          <li><strong>The "Compound Guard" Set (Home):</strong> Machete/Cutlass or Decorative Katana on study wall mount + High-power Solar Motion Floodlights + Metal Whistle under pillow to alert neighbors.</li>
        </ul>
      </div>

      <h3>Physical Combat: Biological "Cheat Codes"</h3>
      <p>If cornered without weapons, target soft, sensitive areas that cannot be bulked up by bodybuilding:</p>
      <ul>
        <li><strong>The Eyes:</strong> Finger gouging or throwing gravel/sand. Shuts down visual tracking instantly.</li>
        <li><strong>The Throat:</strong> Web-hand strike to windpipe. Disrupts breathing and causes immediate panic.</li>
        <li><strong>The Groin:</strong> Upward knee or kick. Disables balance immediately.</li>
        <li><strong>The Shins/Knees:</strong> Downward heel stomp to shins or side-kick to joint. Destroys mobility to stop pursuit.</li>
      </ul>
    `
  },
  {
    id: 6,
    title: "Chapter 6: Information Warfare: Handling Old & New Security Data",
    subtitle: "Dismantling fake WhatsApp broadcasts and securing channels.",
    icon: "📡",
    content: `
      <h3>Dismantling the WhatsApp Broadcast Epidemic</h3>
      <p>Many forwarded alerts warning of immediate doom lack a specific date, a verified source, or a localized coordinate, creating unnecessary panic.</p>
      
      <div class="security-box">
        <h4>🔍 The S.I.F.T. Verification Protocol</h4>
        <ul>
          <li><strong>S - Source Check:</strong> Is this alert from an official security agency (NPF, DSS) or reputable media? Or is it anonymous?</li>
          <li><strong>I - Identify Timestamp:</strong> Does the message state a specific date/time? If it says "happened today" but appears on social media years ago, it is fake.</li>
          <li><strong>F - Find Corroboration:</strong> Search key phrases on Google/X. If an expressway is actively blocked, hundreds of motorists will be posting about it.</li>
          <li><strong>T - Trace Intention:</strong> Scammers often fabricate panic broadcasts to divert traffic, depress property values, or drive blog clicks.</li>
        </ul>
      </div>

      <h3>Establishing Family Alert Protocols</h3>
      <ul>
        <li><strong>The "Safe Word" (Duress Code):</strong> Establish a secret, unsuspicious word (e.g., "Uncle Segun" - a fictional relative) with family. If a kidnapper forces you to call home to request money, using this phrase alerts your family silently that you are speaking under gunpoint, prompting them to contact security and freeze your main accounts.</li>
        <li><strong>Live Location Protocol:</strong> Share your live WhatsApp location with a trusted contact before long trips. If the location stops moving on a highway or veers into a forest for over 20 minutes, they must treat it as an emergency.</li>
      </ul>

      <h3>Communication Security in Transit</h3>
      <p><strong>Keep your phone on silent and away at checkpoints.</strong> If a kidnapper or corrupt security officer glimpses a notification showing a large bank alert or corporate email, your ransom or extortion value rises immediately.</p>
    `
  },
  {
    id: 7,
    title: "Chapter 7: Home & Neighborhood Fortification",
    subtitle: "Layered defense systems and home invasion drills.",
    icon: "🏠",
    content: `
      <h3>The Principle of Layered Defense</h3>
      <p>Do not rely on a single heavy gate. Make breaching your home so slow, noisy, and difficult that intruders give up before they can enter.</p>

      <div class="scenario-card">
        <h5>🌱 Layer 1: Perimeter Fortification</h5>
        <p><strong>The Gravel Trap:</strong> Pour loose gravel along the inner walls. Walking on gravel silently is impossible, giving you an early acoustic warning.</p>
        <p><strong>Motion-Sensor Solar Floodlights:</strong> Keep compound corners illuminated. Solar floodlights work perfectly during power outages (blackouts).</p>
        <p><strong>Perimeter Landscaping:</strong> Plant thorny Bougainvillea directly under compound walls and window frames.</p>
      </div>

      <div class="scenario-card">
        <h5>🚪 Layer 2: The Outer Shell</h5>
        <p><strong>Reinforce Door Frames:</strong> Replace standard wooden door frames with steel frames. Install 3-inch steel screws to anchor strike plates deep into walls.</p>
        <p><strong>Window Burglar Proofing:</strong> Weld steel grilles directly into the concrete wall structure during building, rather than screwing them onto wood.</p>
      </div>

      <div class="scenario-card">
        <h5>🔒 Layer 3: The Safe Room (Bedroom)</h5>
        <p>Replace bedroom doors with solid wood or steel security doors with a heavy internal deadbolt. Keep your travel phone, power bank, flashlight, and pepper spray next to your bed overnight.</p>
      </div>

      <h3>Emergency Plan for Home Invasions</h3>
      <p>If you hear intruders breaking in at night:</p>
      <ol>
        <li><strong>Do Not Investigate:</strong> Do not go to the living room with a bat to "check." If they are armed, you are walking into a trap.</li>
        <li><strong>Retreat and Barricade:</strong> Gather family in the Safe Room bedroom, lock the door, throw the deadbolt, and push a heavy wardrobe against it.</li>
        <li><strong>Sound the Alarm:</strong> Call neighborhood watch, neighbors, or police in a quiet whisper. State your address clearly.</li>
        <li><strong>Prepare to Fight:</strong> Stand in the corner of the room away from the door line (in case they shoot through the lock). Strike the first head that tries to enter.</li>
      </ol>
    `
  },
  {
    id: 8,
    title: "Chapter 8: The \"Gbe Body\" Emergency Directory & Checklist",
    subtitle: "Actionable checklists and direct state emergency lines.",
    icon: "📋",
    content: `
      <h3>Your Daily Security Checklists</h3>
      <p>Run through these checklists until they become second nature. You can track your progress interactively in the Checklist section of this app!</p>
      
      <div class="stat-card">
        <h4>🚗 Highway Travel Protocol</h4>
        <ul>
          <li>Verify route safety status in last 24 hours.</li>
          <li>Depart early enough to arrive before 4:00 PM.</li>
          <li>Verify spare tyre, jack, and wheel spanner.</li>
          <li>Share Live Location with emergency contact.</li>
          <li>Hide laptop bags and purses on the car floor or boot.</li>
        </ul>
      </div>

      <div class="stat-card">
        <h4>🔒 Nightly Compound Lockup</h4>
        <ul>
          <li>Lock main compound gate with heavy padlocks.</li>
          <li>Ensure solar floodlights are active.</li>
          <li>Check that all window grilles are shut.</li>
          <li>Lock bedroom steel door with internal deadbolt.</li>
          <li>Keep flashlight, pepper spray, and phone at bedside.</li>
        </ul>
      </div>

      <h3>State Emergency Hotlines</h3>
      <p>Use the Emergency Directory section in this app to search for state-by-state control room phone numbers and call or copy them instantly.</p>
    `
  }
];

// 2. Scenario Simulator Data
const scenarios = [
  {
    id: "one_chance",
    title: "The \"One-Chance\" Bus Boarding",
    description: "You are waiting at an unofficial roadside bus stop in Lagos. A yellow commercial bus slows down. The conductor shouts your destination for half the standard union price. The bus has space, but there are four passengers in the back staring at you, and the seat next to the sliding door is empty.",
    choices: [
      {
        text: "Board the bus immediately. It's cheap, and you're in a hurry.",
        status: "fail",
        outcome: "<strong>CRITICAL FAILURE:</strong> You board the bus. Once inside, the 'passengers' (who are actually syndicate actors) ask you to shift to the middle. The driver locks the doors. Ten minutes later, weapons are drawn. You are beaten, your ATM PINs are extorted, and you are pushed out of the moving vehicle at night with severe injuries."
      },
      {
        text: "Inspect the vehicle, notice the red flags, and refuse to board. Wait to enter an official union motor park.",
        status: "success",
        outcome: "<strong>GBE BODY SUCCESS!</strong> You scan the bus and notice key anomalies: the passengers have no luggage, the fare is suspiciously cheap, and they are trying to squeeze you into the middle. You shake your head and tell the conductor you are not going again. You walk confidently into a registered NURTW park nearby. The bus drives off. You saved your life and your savings!"
      }
    ]
  },
  {
    id: "cow_herd",
    title: "The \"Cow Herd\" Highway Blockade",
    description: "You are driving at 90 km/h on a quiet stretch of the Abuja-Kaduna expressway. Around a bend, you see a massive herd of cows slowly crossing the road, completely blocking both lanes. The herders look tense, and the surrounding bush is extremely dense.",
    choices: [
      {
        text: "Slam on the brakes, drive up close to the herd, and honk your horn, waiting for them to clear.",
        status: "fail",
        outcome: "<strong>CRITICAL FAILURE:</strong> You stop directly in front of the cows, locking yourself in the 'kill zone'. Within 30 seconds, four armed bandits emerge from the dense bush with assault rifles. They shoot your tyres, shatter your windows, drag you into the forest, and demand a ₦50 million ransom from your family."
      },
      {
        text: "Stop 200 meters back, check your rearview mirror, and immediately execute a U-turn to drive in the opposite direction.",
        status: "success",
        outcome: "<strong>GBE BODY SUCCESS!</strong> Your situational awareness was active. You stopped far back, denying them the element of surprise. Seeing the anomaly, you immediately reversed and turned around. As you drove away, you saw armed men running out of the bush onto the road. You safely escaped the trap and alerted the military checkpoint behind!"
      }
    ]
  },
  {
    id: "egg_windshield",
    title: "The \"Egg-on-Windshield\" Splat",
    description: "You are driving through a dark, quiet highway bypass at night. Suddenly, a wet 'splat' hits your windshield. It's a raw egg, thrown by someone hiding by the road. Your visibility is partially blocked.",
    choices: [
      {
        text: "Turn on your windscreen wipers and spray water to wash it off quickly.",
        status: "fail",
        outcome: "<strong>CRITICAL FAILURE:</strong> The moment your wiper blades smear the egg yolk mixed with water, the albumin turns into a thick, milky, completely opaque white paste across the glass. You are instantly blinded. You are forced to stop the vehicle to clean it manually. Armed robbers jump out and hijack your car."
      },
      {
        text: "Keep the wipers and water completely OFF. Look through the side edges of the glass and maintain speed.",
        status: "success",
        outcome: "<strong>GBE BODY SUCCESS!</strong> You remembered the tactical rules. You kept the wipers off, avoiding the opaque smudge. You maintained steering control, accelerated through the dark ambush zone, and drove 5 kilometers to a bright, crowded fuel station, where you safely washed the windshield. Superb tactical composure!"
      }
    ]
  },
  {
    id: "fake_checkpoint",
    title: "The Isolated Checkpoint",
    description: "You are driving on a quiet inter-state road. You approach a checkpoint set up with old tyres and plastic drums in a forested bend. Three 'soldiers' stand in the road. You notice they are wearing military camouflage trousers but faded civilian t-shirts, and one of them is wearing plastic bathroom slippers instead of combat boots.",
    choices: [
      {
        text: "Pull over, turn off the engine, and step out of the vehicle with your hands up to show respect.",
        status: "fail",
        outcome: "<strong>CRITICAL FAILURE:</strong> Stepping out of your vehicle makes you completely defenseless. The 'soldiers' are actually armed bandits in mismatched uniforms. The moment you step out, they point their rifles at you, shove you into a waiting civilian car hidden in the bushes, and drive off into the forest. Your car is abandoned."
      },
      {
        text: "Turn on your inner cabin light, roll down the driver window slightly, keep rolling slowly, and evaluate the exit path.",
        status: "success",
        outcome: "<strong>GBE BODY SUCCESS!</strong> By turning on your cabin light, you showed confidence and compliance, but kept your engine running and stayed locked in. Seeing the bathroom slippers and mismatched gear, you realized it was a fake checkpoint. You spotted armed men creeping in the bushes. You floored the accelerator, rammed through the plastic drums, and escaped. A damaged bumper is a cheap price for freedom!"
      }
    ]
  },
  {
    id: "home_invasion",
    title: "The Midnight Intruder",
    description: "It is 2:30 AM. You are asleep in your bed. Suddenly, you wake up to the loud sound of grinding metal and wood splintering at your living room security door. Intruders are actively breaching your outer defenses.",
    choices: [
      {
        text: "Grab your aluminum baseball bat, open your bedroom door, and run into the living room to confront them.",
        status: "fail",
        outcome: "<strong>CRITICAL FAILURE:</strong> You walked blindly into an un-scouted zone. The three intruders are armed with locally-made pistols. As you enter the living room, they shoot. You are severely wounded, and your family is left completely vulnerable inside."
      },
      {
        text: "Immediately lock your solid wood bedroom door, throw the deadbolt, push a heavy wardrobe against it, gather family, and call security in a whisper.",
        status: "success",
        outcome: "<strong>GBE BODY SUCCESS!</strong> You applied the principle of Layered Defense. You barricaded the inner Safe Room bedroom. When the intruders breached the living room, they tried to break your bedroom door but failed due to the solid wood, deadbolt, and heavy wardrobe. In the meantime, your call to the neighborhood vigilantes brought patrol units blowing whistles. The criminals fled. You and your family are safe!"
      }
    ]
  }
];

// 3. Weapon Analyzer Data with 10-star rating meters
const weapons = [
  {
    name: "Pepper Spray",
    category: "Non-Lethal Aerosol",
    ratings: { range: 8, damage: 9, mobility: 9, legality: 5, ease_of_use: 9 },
    pros: "Creates immediate visual and respiratory incapacitation, works at a distance of 1-3 meters, non-lethal (zero risk of accidental homicide charges), easy to conceal in pockets.",
    cons: "Highly vulnerable to wind blowback (can blind you); completely useless if the attacker wears a full-face motorcycle helmet or visor.",
    how_to_use: "Grip canister with a solid fist, thumb resting on the trigger nozzle. Keep a stable stance. Spray in an ear-to-ear 'Z' pattern across the eyes, then IMMEDIATELY RUN.",
    lawful_excuse: "\"Officer, this is a non-lethal stray dog deterrent and protection against sexual assault. It has no capacity to cause permanent bodily injury.\""
  },
  {
    name: "Pocket Knife / Multi-tool",
    category: "Utility Blade",
    ratings: { range: 2, damage: 7, mobility: 10, legality: 7, ease_of_use: 5 },
    pros: "Exceptional concealability, versatile daily utility tools, provides reliable cutting or slicing defense in highly intimate clutches.",
    cons: "Extremely short combat range (must be within hitting range), high tissue injury but low immediate skeletal stopping power.",
    how_to_use: "To carry legally in transit, store inside your zipped backpack or toolkit (The 'Lawful Occasion' Rule). If attacked, grip firmly and strike limbs to force release.",
    lawful_excuse: "\"Officer, this is a multi-tool for my technical maintenance. It is kept packed inside my toolbag alongside my wires and screwdrivers.\""
  },
  {
    name: "Tactical Flashlight",
    category: "Improvised Non-Lethal",
    ratings: { range: 3, damage: 7, mobility: 9, legality: 10, ease_of_use: 9 },
    pros: "Completely unsuspicious (legal in airports), aircraft-grade heavy aluminum body can be used as a striking baton, strobe mode instantly blinds attackers at night.",
    cons: "Requires battery management; only works defensively at night or in dark rooms.",
    how_to_use: "Shine the high-lumen strobe mode directly into the suspect's eyes. If they attack, hold the flashlight in a hammer grip and strike their collarbone or shins with the crenellated metal bezel.",
    lawful_excuse: "\"Officer, it is a standard flashlight. I use it for illumination due to power blackouts.\""
  },
  {
    name: "Machete / Cutlass",
    category: "Lethal Blade",
    ratings: { range: 6, damage: 10, mobility: 2, legality: 6, ease_of_use: 6 },
    pros: "Extreme psychological intimidation; devastating chopping power; cheap and widely available.",
    cons: "Highly illegal to carry on foot in urban centers (Lagos/Abuja); slow recovery time; highly dangerous in narrow hallways or tight rooms.",
    how_to_use: "Keep strictly inside your residential compound for home/perimeter defense. Swing with wide, stable strikes targeting limbs to disarm intruders.",
    lawful_excuse: "\"Officer, I am a gardener. I use this tool strictly for clearing weeds and overgrown grass around my compound to ward off snakes.\""
  },
  {
    name: "Katana Sword",
    category: "Lethal Decorative Blade",
    ratings: { range: 7, damage: 10, mobility: 1, legality: 3, ease_of_use: 4 },
    pros: "Devastating cutting and slicing capabilities, long reach, serves as a high-intimidation art display piece in residential properties.",
    cons: "Completely illegal to carry in public spaces or car cabins, chips easily against concrete wall frames.",
    how_to_use: "Keep mounted as an art display in your private living room. If a compound invasion occurs, grab the hilt with both hands and defend your bedroom safe room doors.",
    lawful_excuse: "\"Officer, I am a historical art collector and martial arts student. This is a decorative replica sword stored locked in the boot for home display.\""
  },
  {
    name: "Aluminum Baseball Bat",
    category: "Blunt Impact",
    ratings: { range: 6, damage: 9, mobility: 3, legality: 7, ease_of_use: 8 },
    pros: "Shatters bone and disables limbs; excellent reach; robust aluminum construction will not break like wood.",
    cons: "Requires two-handed operation; completely useless inside vehicles or narrow corridors where swinging is impossible; highly suspicious if carried on foot in public.",
    how_to_use: "Keep in your car boot (with a baseball glove to establish sports utility) or behind your bedroom door. Swing horizontally targeting shins, knees, or elbows.",
    lawful_excuse: "\"Officer, this is sports equipment. I play baseball/softball with a local league.\""
  },
  {
    name: "Stun Gun / Taser",
    category: "Electroshock Deterrent",
    ratings: { range: 3, damage: 7, mobility: 7, legality: 4, ease_of_use: 7 },
    pros: "High-voltage crackling spark provides extreme psychological deterrence; stun guns disable muscles upon direct skin contact.",
    cons: "Stun guns require direct physical contact (too close!); thick leather jackets or multiple layers of clothing can insulate and block the shock; Tasers have a single-shot wired probe limit.",
    how_to_use: "Aim for massive muscle groups like the torso or upper thighs. Drive the metal prongs firmly into the target's skin and hold for 3-5 seconds.",
    lawful_excuse: "\"Officer, this is a non-lethal electrical deterrent for self-protection against stray dogs and extreme assaults.\""
  },
  {
    name: "Brass Knuckles",
    category: "Impact Weapon",
    ratings: { range: 1, damage: 8, mobility: 10, legality: 1, ease_of_use: 4 },
    pros: "Very compact and easily concealed; amplifies punching power.",
    cons: "Guaranteed arrest if found by police; high risk of breaking your own fingers if you punch incorrectly; forces you into close physical grappling range.",
    how_to_use: "Slip fingers through rings. Ensure the palm bar is firmly seated against your palm heel, NOT your fingers, to absorb impact. (NOT RECOMMENDED).",
    lawful_excuse: "None. Carrying brass knuckles in public is treated as a criminal offense (cultism or intent to rob)."
  },
  {
    name: "Bow and Arrow",
    category: "Ranged Projectile",
    ratings: { range: 9, damage: 8, mobility: 2, legality: 4, ease_of_use: 3 },
    pros: "Silent, lethal projectile capacity; highly effective when shooting down from elevated balconies or secure roofs during estate invasions.",
    cons: "Useless in close combat, traffic jams, or rapid street assaults; slow reload speed; requires substantial training and upper body strength.",
    how_to_use: "Stand in an elevated, secure position. Draw arrow string to cheekbone, anchor, align sights with the target's center of mass, and release.",
    lawful_excuse: "\"This is traditional hunting gear or sporting archery equipment.\""
  }
];

// 4. State Police Directories
const stateHotlines = [
  { state: "Federal Capital Territory (Abuja)", primary: "08032003913", secondary: "08061581938, 07057337653" },
  { state: "Lagos State", primary: "08063113931", secondary: "07055462708, 08035963919" },
  { state: "Kaduna State", primary: "09034386111", secondary: "08123822284" },
  { state: "Kano State", primary: "08034674477", secondary: "08093967619" },
  { state: "Rivers State", primary: "08032003514", secondary: "08098880134" },
  { state: "Oyo State", primary: "08034903121", secondary: "07055495413" },
  { state: "Enugu State", primary: "08032003702", secondary: "08075390883" },
  { state: "Delta State", primary: "08036684974", secondary: "08125958005" },
  { state: "Edo State", primary: "08037646272", secondary: "08077773721" },
  { state: "Anambra State", primary: "07039194332", secondary: "08039334002" },
  { state: "Ogun State", primary: "08081770416", secondary: "08081770419" },
  { state: "Kwara State", primary: "08125275046", secondary: "07032069501" },
  { state: "Imo State", primary: "08034773600", secondary: "08098880197" },
  { state: "State Security Services (DSS)", primary: "08132222105", secondary: "08132222106" },
  { state: "Federal Road Safety Corps (FRSC)", primary: "122", secondary: "Toll-Free (Accidents)" },
  { state: "National Toll-Free Emergency", primary: "112", secondary: "Police, Fire, Ambulance" }
];

// 5. Checklist Data
const checklists = {
  travel: [
    "Verify route safety status on X/Google in the last 24 hours.",
    "Depart early enough to arrive at destination before 4:00 PM.",
    "Ensure spare tyre is inflated; carry jack, wheel spanner, and C-caution.",
    "Share Live Location with emergency contact via WhatsApp.",
    "Remove high-balance banking apps from your travel phone.",
    "Hide all laptop bags, purses, and valuables completely on the car floor or in the boot.",
    "Lock all car doors and wind up windows before starting the engine."
  ],
  transit: [
    "Board commercial vehicles strictly inside registered, gated union parks.",
    "Inspect passenger layout; avoid vehicles squeezing you into the center of empty seats.",
    "Avoid vehicles with heavily tinted windows or missing license plates.",
    "Wear your backpack on your chest and keep hands over your pockets.",
    "Do not discuss personal business, finances, or family matters in transit.",
    "Trust your instincts; request to get off at a crowded junction if you feel uneasy."
  ],
  lockup: [
    "Lock the main compound gate with heavy padlocks and chains.",
    "Verify that solar motion floodlights are active and clear of obstructions.",
    "Lock all exterior doors and throw heavy deadbolts.",
    "Shut and lock all windows and secure burglar grilles.",
    "Remove tools, ladders, or loose iron rods from the compound yard.",
    "Place travel phone, power bank, tactical flashlight, and pepper spray next to your bed.",
    "Ensure your emergency phone is not on silent and ringtone volume is high."
  ]
};

// UI Interactions
document.addEventListener("DOMContentLoaded", () => {
  // Navigation
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".app-section");

  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetSection = link.getAttribute("data-section");

      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");

      sections.forEach(section => {
        section.classList.remove("active");
        if (section.id === targetSection) {
          section.classList.add("active");
        }
      });
      
      // Auto scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Render Book Chapters List & Content View
  const chaptersList = document.getElementById("chapters-list");
  const readerContent = document.getElementById("reader-content");

  function loadChapter(id) {
    const chapter = chapters.find(c => c.id === id);
    if (chapter) {
      readerContent.innerHTML = `
        <div class="reader-header">
          <span class="chapter-icon-large">${chapter.icon}</span>
          <h2>${chapter.title}</h2>
          <p class="chapter-subtitle">${chapter.subtitle}</p>
        </div>
        <div class="reader-body">
          ${chapter.content}
        </div>
      `;
      // Update active list item styling
      document.querySelectorAll(".chapter-item").forEach(item => {
        item.classList.remove("active");
        if (parseInt(item.getAttribute("data-id")) === id) {
          item.classList.add("active");
        }
      });
    }
  }

  chapters.forEach((ch, idx) => {
    const li = document.createElement("li");
    li.className = `chapter-item ${idx === 0 ? "active" : ""}`;
    li.setAttribute("data-id", ch.id);
    li.innerHTML = `
      <span class="ch-icon">${ch.icon}</span>
      <div class="ch-info">
        <span class="ch-title">${ch.title.split(":")[0]}</span>
        <span class="ch-name">${ch.title.split(":")[1].trim()}</span>
      </div>
    `;
    li.addEventListener("click", () => loadChapter(ch.id));
    chaptersList.appendChild(li);
  });

  // Load first chapter initially
  loadChapter(1);

  // Render Scenario Simulator
  const scenarioBox = document.getElementById("scenario-box");
  const scenarioSelect = document.getElementById("scenario-select");

  scenarios.forEach(sc => {
    const option = document.createElement("option");
    option.value = sc.id;
    option.textContent = sc.title;
    scenarioSelect.appendChild(option);
  });

  function renderScenario(id) {
    const sc = scenarios.find(s => s.id === id);
    if (sc) {
      scenarioBox.innerHTML = `
        <div class="scenario-prompt">
          <h3>${sc.title}</h3>
          <p>${sc.description}</p>
        </div>
        <div class="scenario-choices">
          ${sc.choices.map((choice, idx) => `
            <button class="choice-btn" data-status="${choice.status}" data-idx="${idx}">${choice.text}</button>
          `).join("")}
        </div>
        <div class="scenario-result hidden" id="scenario-result-box"></div>
      `;

      // Event listeners for choice buttons
      const btns = scenarioBox.querySelectorAll(".choice-btn");
      const resultBox = scenarioBox.querySelector("#scenario-result-box");

      btns.forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.getAttribute("data-idx"));
          const choice = sc.choices[idx];
          
          // Disable choices
          btns.forEach(b => b.setAttribute("disabled", "true"));
          btn.classList.add(choice.status === "success" ? "btn-success" : "btn-fail");

          resultBox.innerHTML = choice.outcome;
          resultBox.className = `scenario-result ${choice.status === "success" ? "result-success" : "result-fail"}`;
          resultBox.classList.remove("hidden");
        });
      });
    }
  }

  scenarioSelect.addEventListener("change", (e) => renderScenario(e.target.value));
  renderScenario(scenarios[0].id);

  // Render Weapons Analyzer with 10-star rating stars builder
  const weaponsGrid = document.getElementById("weapons-grid");
  const weaponDetails = document.getElementById("weapon-details");

  function buildStarsHTML(ratingValue) {
    let stars = "";
    for (let i = 1; i <= 10; i++) {
      if (i <= ratingValue) {
        stars += `<span style="color: var(--color-primary);">⭐</span>`;
      } else {
        stars += `<span style="opacity: 0.15; filter: grayscale(1);">⭐</span>`;
      }
    }
    return `<span class="star-rating-block">${stars} <span style="font-family: var(--font-mono); font-size: 0.95rem; margin-left: 0.5rem; color: var(--text-primary); font-weight: 700;">(${ratingValue}/10)</span></span>`;
  }

  function showWeaponDetails(weaponName) {
    const wp = weapons.find(w => w.name === weaponName);
    if (wp) {
      weaponDetails.innerHTML = `
        <div class="weapon-info-header">
          <h3>${wp.name}</h3>
          <span class="weapon-tag">${wp.category}</span>
        </div>
        <div class="weapon-ratings">
          <div>
            <span><strong>Tactical Range:</strong></span>
            ${buildStarsHTML(wp.ratings.range)}
          </div>
          <div>
            <span><strong>Incapacitation/Damage:</strong></span>
            ${buildStarsHTML(wp.ratings.damage)}
          </div>
          <div>
            <span><strong>Mobility/Concealment:</strong></span>
            ${buildStarsHTML(wp.ratings.mobility)}
          </div>
          <div>
            <span><strong>Legality/Checkpoint Safety:</strong></span>
            ${buildStarsHTML(wp.ratings.legality)}
          </div>
          <div>
            <span><strong>Ease of Use (No Training):</strong></span>
            ${buildStarsHTML(wp.ratings.ease_of_use)}
          </div>
        </div>
        <div class="weapon-details-body">
          <p><strong>Pros:</strong> ${wp.pros}</p>
          <p><strong>Cons:</strong> ${wp.cons}</p>
          <p><strong>How to Deploy:</strong> ${wp.how_to_use}</p>
          <div class="excuse-card">
            <h5>💡 Lawful Excuse / Excuse to Police Checkpoints:</h5>
            <p>${wp.lawful_excuse}</p>
          </div>
        </div>
      `;
      // Update active list styling
      document.querySelectorAll(".weapon-card").forEach(card => {
        card.classList.remove("active");
        if (card.getAttribute("data-name") === weaponName) {
          card.classList.add("active");
        }
      });
    }
  }

  weapons.forEach((wp, idx) => {
    const card = document.createElement("div");
    card.className = `weapon-card ${idx === 0 ? "active" : ""}`;
    card.setAttribute("data-name", wp.name);
    card.innerHTML = `
      <h4>${wp.name}</h4>
      <p class="wp-cat">${wp.category}</p>
    `;
    card.addEventListener("click", () => showWeaponDetails(wp.name));
    weaponsGrid.appendChild(card);
  });

  // Load first weapon details initially
  showWeaponDetails(weapons[0].name);

  // Render Directories Search & List
  const directoryList = document.getElementById("directory-list");
  const searchInput = document.getElementById("directory-search");

  function renderDirectory(filterText = "") {
    directoryList.innerHTML = "";
    const filtered = stateHotlines.filter(item => 
      item.state.toLowerCase().includes(filterText.toLowerCase())
    );

    if (filtered.length === 0) {
      directoryList.innerHTML = `<div class="no-results">No emergency hotlines found for "${filterText}"</div>`;
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement("div");
      card.className = "directory-card";
      card.innerHTML = `
        <div class="dir-header">
          <h5>${item.state}</h5>
        </div>
        <div class="dir-numbers">
          <div class="num-row">
            <span>Primary Control Room:</span>
            <a href="tel:${item.primary}" class="tel-link">${item.primary}</a>
          </div>
          <div class="num-row">
            <span>Backup / Support:</span>
            <span class="backup-nums">${item.secondary}</span>
          </div>
        </div>
        <button class="copy-btn" data-nums="Primary: ${item.primary}, Backup: ${item.secondary}">Copy Numbers</button>
      `;
      
      const copyBtn = card.querySelector(".copy-btn");
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(`Emergency: ${item.state} - Primary: ${item.primary}, Backup: ${item.secondary}`);
        copyBtn.textContent = "Copied!";
        copyBtn.classList.add("btn-success");
        setTimeout(() => {
          copyBtn.textContent = "Copy Numbers";
          copyBtn.classList.remove("btn-success");
        }, 1500);
      });

      directoryList.appendChild(card);
    });
  }

  searchInput.addEventListener("input", (e) => renderDirectory(e.target.value));
  renderDirectory();

  // Render Interactive Checklists
  const travelChecklist = document.getElementById("travel-checklist-items");
  const transitChecklist = document.getElementById("transit-checklist-items");
  const lockupChecklist = document.getElementById("lockup-checklist-items");

  const progressBars = {
    travel: document.getElementById("travel-progress"),
    transit: document.getElementById("transit-progress"),
    lockup: document.getElementById("lockup-progress")
  };

  const progressLabels = {
    travel: document.getElementById("travel-progress-text"),
    transit: document.getElementById("transit-progress-text"),
    lockup: document.getElementById("lockup-progress-text")
  };

  function updateProgress(type) {
    const listContainer = document.getElementById(`${type}-checklist-items`);
    const checkboxes = listContainer.querySelectorAll("input[type='checkbox']");
    const checked = listContainer.querySelectorAll("input[type='checkbox']:checked");
    const percent = checkboxes.length ? Math.round((checked.length / checkboxes.length) * 100) : 0;
    
    progressBars[type].style.width = `${percent}%`;
    progressLabels[type].textContent = `${percent}% Completed (${checked.length}/${checkboxes.length})`;
  }

  function renderChecklistItems(items, container, type) {
    container.innerHTML = "";
    items.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "checklist-item-row";
      li.innerHTML = `
        <label class="chk-label">
          <input type="checkbox" id="${type}-item-${idx}">
          <span class="chk-custom"></span>
          <span class="chk-text">${item}</span>
        </label>
      `;
      
      const input = li.querySelector("input");
      input.addEventListener("change", () => {
        li.classList.toggle("completed", input.checked);
        updateProgress(type);
      });

      container.appendChild(li);
    });
    updateProgress(type);
  }

  renderChecklistItems(checklists.travel, travelChecklist, "travel");
  renderChecklistItems(checklists.transit, transitChecklist, "transit");
  renderChecklistItems(checklists.lockup, lockupChecklist, "lockup");
});
