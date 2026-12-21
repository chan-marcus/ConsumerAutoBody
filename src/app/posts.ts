// Blog posts at /blog/<slug>/. Legal points were checked against the statute
// text on leginfo.legislature.ca.gov on 2026-10-26; recheck them if you edit.
// Same copy rules as services.ts: no prices, turnaround times or warranties
// the owner hasn't given us, and no em dashes.

export type Post = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  /** Short line for the blog index card. */
  card: string;
  date: string;
  lead: string;
  sections: {
    heading: string;
    body?: string[];
    list?: string[];
    steps?: [string, string][];
    after?: string[];
  }[];
  /** Service pages this post links to and is linked from. */
  services: string[];
  sources: [string, string][];
};

export const POSTS: Post[] = [
  {
    slug: 'insurance-choose-body-shop-california',
    title: 'Can Your Insurer Choose Your Body Shop in California?',
    description:
      'No. California Insurance Code section 758.5 lets you pick the body shop after an accident. What the law says, and what to do when estimates differ.',
    h1: 'Can Your Insurance Company Choose Your Body Shop in California?',
    card: 'No. California law lets you pick the shop, on your own claim or the other driver’s.',
    date: '2026-10-26',
    lead: 'No. California law lets you take your car to the shop you choose after an accident, whether the claim is on your policy or the other driver’s. Here’s what the law says, and how to use it when you file a claim.',
    sections: [
      {
        heading: 'What the law says',
        body: [
          'Section 758.5 of the California Insurance Code says no insurer can require that your car be repaired at a specific shop. An insurer also can’t suggest or recommend a shop unless you ask for a referral, or you’ve been told in writing that you have the right to choose.',
          'Insurers are still allowed to tell you about their programs, such as a network of preferred shops and the warranties that come with them. Using one is your choice, not a requirement.',
        ],
      },
      {
        heading: 'Why the choice matters',
        body: [
          'The shop you pick does work you’ll be driving on for years. Network shops can be convenient and many do good work, but you’re the customer either way.',
          'Choose based on reviews, location and who you trust to tell you straight about the damage. It also helps to pick a shop that works with every insurer, so the claim goes smoothly wherever it’s filed.',
        ],
      },
      {
        heading: 'When the estimates don’t match',
        body: [
          'An insurer’s first estimate often comes in lower than the final bill, because some damage only shows up once the panels come off. The shop then sends the adjuster a supplement for the added work, with photos, and the adjuster reviews it.',
          'If your shop’s estimate is higher than the insurer’s, California’s fair claims regulations don’t let the insurer simply stand by its number. It has to pay the difference, adjust its estimate, or, if you ask, name a shop that will do the repair for its estimate.',
        ],
      },
      {
        heading: 'How to use your right',
        steps: [
          ['Name your shop', 'When you open the claim, tell the adjuster which shop you’ve chosen. You don’t need the insurer’s approval of the shop.'],
          ['Get the estimate there', 'Your shop writes the estimate and sends it to the adjuster, or the adjuster inspects the car at the shop.'],
          ['Approve the repair', 'Once the insurer agrees on the cost, the shop orders parts and starts the work.'],
          ['Pay any deductible', 'On a claim against your own policy, you pay your deductible to the shop. A claim against the other driver’s insurer usually has no deductible.'],
        ],
      },
    ],
    services: ['collision-repair'],
    sources: [
      [
        'California Insurance Code section 758.5',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=INS&sectionNum=758.5',
      ],
    ],
  },
  {
    slug: 'after-car-accident-san-francisco',
    title: 'What to Do After a Car Accident in San Francisco',
    description:
      'A checklist for a crash in San Francisco: safety, swapping information, SFPD, the DMV’s 10-day SR-1 report, your insurance claim and choosing a shop.',
    h1: 'What to Do After a Car Accident in San Francisco',
    card: 'A checklist for the scene, the police, the DMV’s 10-day report and your claim.',
    date: '2026-10-26',
    lead: 'A crash is stressful, and what you do in the next hour matters for your safety, your claim and your car. Here’s a checklist for an accident on San Francisco streets.',
    sections: [
      {
        heading: 'At the scene',
        steps: [
          ['Check for injuries', 'If anyone is hurt, call 911. Don’t move an injured person unless staying put puts them in danger.'],
          ['Get out of traffic', 'If the cars can move and no one is hurt, pull over to the curb or onto a side street and turn on your hazard lights.'],
          ['Swap information', 'Get the other driver’s name, phone number, license number, insurance company and policy number, plus the car’s plate number.'],
          ['Take photos', 'If it’s safe, photograph both cars, the plates, the street, the traffic signals and any skid marks.'],
          ['Talk to witnesses', 'Ask for names and phone numbers. What they saw helps if fault is disputed later.'],
        ],
      },
      {
        heading: 'Calling the police',
        body: [
          'Call 911 if anyone is hurt. For a crash with no injuries, including a hit and run where the other driver is gone, you can reach the SFPD non-emergency line at (415) 553-0123.',
          'Ask for a report number either way. Your insurance company will likely ask for it.',
        ],
      },
      {
        heading: 'Report it to the DMV within 10 days',
        body: [
          'California Vehicle Code section 16000 requires a report to the DMV, on form SR-1, within 10 days when anyone is hurt or when property damage to any one person is over $1,000. That holds no matter who was at fault or whether the police came.',
          'Body work on even a minor crash often passes $1,000, so most collisions qualify. A police report or an insurance claim doesn’t count as the SR-1. File it yourself, or through your insurance agent or broker.',
        ],
      },
      {
        heading: 'Start the claim',
        body: [
          'Call your insurance company, or the other driver’s if they caused the crash, and open a claim. In California you choose the body shop, so tell the adjuster where you want the car repaired.',
        ],
      },
      {
        heading: 'Get the car looked at, even if the damage looks small',
        body: [
          'Bumpers hide crushed brackets and bent reinforcements, and a hit that seemed minor can leave the car pulling to one side or the doors out of line. A body shop can find that before it turns into a second claim.',
          'If the car isn’t safe to drive, with lights out, a wheel bent or parts dragging, have it towed instead of driving it in.',
        ],
      },
    ],
    services: ['collision-repair', 'frame-straightening'],
    sources: [
      [
        'California Vehicle Code section 16000',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=16000',
      ],
      ['DMV form SR-1, Report of Traffic Accident', 'https://www.dmv.ca.gov/portal/uploads/2024/10/SR-1-SR-1A-R1-2017-ASB-WWW.pdf'],
      ['San Francisco Police Department: police reports', 'https://www.sanfranciscopolice.org/reports'],
    ],
  },
  {
    slug: 'insurance-claim-or-pay-out-of-pocket',
    title: 'Insurance Claim or Pay Out of Pocket for Body Damage?',
    description:
      'For a scraped bumper or dented door, paying yourself can cost less than a claim. How to weigh your deductible, fault and the repair estimate in California.',
    h1: 'Should You File an Insurance Claim or Pay Out of Pocket for Body Damage?',
    card: 'For smaller damage, paying yourself can cost less. Here’s how to weigh it.',
    date: '2026-10-26',
    lead: 'For a big collision, filing a claim is the obvious call. For a scraped bumper or a dented door, paying for the repair yourself can cost less in the long run. Here’s how to decide.',
    sections: [
      {
        heading: 'Start with a free estimate',
        body: [
          'You can’t weigh a claim against paying cash until you know what the repair costs. Get a written estimate from a body shop first. Asking a shop for an estimate doesn’t open a claim or put anything on your insurance record.',
        ],
      },
      {
        heading: 'Compare the cost to your deductible',
        body: [
          'If the repair costs less than your deductible, insurance pays nothing, so there’s no reason to file. If it costs only a little more, you’d collect a small check and still have a claim on your record.',
        ],
      },
      {
        heading: 'Who caused it?',
        body: [
          'If another driver caused the damage, claim against their insurance. Their liability coverage pays for your repair, and you usually don’t pay a deductible.',
          'California Insurance Code section 491 also bars your own insurer from raising your premium for an accident you weren’t at fault for. If you were at fault, a claim can raise your premium at renewal, so ask your agent before you decide.',
        ],
      },
      {
        heading: 'When paying yourself makes sense',
        list: [
          'The repair costs less than your deductible, or only a little more.',
          'You caused the damage and no other car, property or person was involved, like scraping a pole in a garage.',
          'You’ve filed a claim recently and would rather not add another.',
        ],
      },
      {
        heading: 'When to file a claim',
        list: [
          'Another driver caused the damage.',
          'Anyone was hurt, or you damaged another car or someone’s property.',
          'The hit may have reached the structure, since frame and hidden damage can push the cost well past the first estimate.',
          'It’s glass damage your comprehensive coverage pays for. Some policies waive the deductible for windshield repair.',
        ],
        after: [
          'Most policies also require you to report an accident promptly, even if you end up paying for the repair yourself. Check your policy so you don’t risk your coverage.',
        ],
      },
    ],
    services: ['dent-repair', 'bumper-repair', 'collision-repair'],
    sources: [
      [
        'California Insurance Code section 491',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=INS&sectionNum=491',
      ],
    ],
  },
  {
    slug: 'car-break-in-san-francisco',
    title: 'Car Break-In in San Francisco? What to Do Next',
    description:
      'Came back to a smashed window in San Francisco? How to report it to SFPD, clean up the glass, handle insurance and get the window replaced.',
    h1: 'Car Break-In in San Francisco? What to Do About a Smashed Window',
    card: 'How to report it, clean up the glass, deal with insurance and replace the window.',
    date: '2026-10-26',
    lead: 'Car break-ins are a fact of life in San Francisco. If you come back to broken glass, here’s how to report it, protect the car and get the window replaced.',
    sections: [
      {
        heading: 'Report it',
        body: [
          'If the break-in is happening now, call 911. Otherwise, SFPD takes vehicle break-in reports online when items were taken or the car was rummaged through, as long as you don’t have suspect information or video. You can also call the non-emergency line at (415) 553-0123 or go to any police station.',
          'Insurance companies often ask for a police report number, so it’s worth filing even if nothing valuable was taken.',
        ],
      },
      {
        heading: 'Clean up and cover the opening',
        body: [
          'Side and rear windows are tempered glass, made to shatter into small cubes instead of sharp shards. Wear gloves, pick out the loose pieces and vacuum the seats and floor. Glass also falls inside the door, and the shop clears that out when it fits the new window.',
          'Until the new glass goes in, tape heavy plastic over the opening to keep out rain and dust, and park in a garage when you can. A trash bag works in a pinch, but thicker plastic holds up better if you have to drive.',
        ],
      },
      {
        heading: 'What insurance covers',
        body: [
          'A broken window and other break-in damage usually fall under the comprehensive part of an auto policy, after your deductible. Things stolen from the car are usually covered by homeowners or renters insurance instead of your auto policy.',
          'A side window may cost less than your deductible, so get a quote before you decide whether to file.',
        ],
      },
      {
        heading: 'Getting the window replaced',
        body: [
          'We replace side and rear windows with OEM-quality glass, clear the broken glass out of the door and check that the new window seals and runs smoothly. If the thief pried at the door or the lock, we can repair that body damage at the same visit.',
        ],
      },
      {
        heading: 'Lower the odds next time',
        list: [
          'Leave nothing in sight, not even a charging cable or an empty bag.',
          'Move things to the trunk before you arrive, not after you park.',
          'Park in a garage or a busy, well-lit spot when you can.',
        ],
      },
    ],
    services: ['auto-glass'],
    sources: [['San Francisco Police Department: police reports', 'https://www.sanfranciscopolice.org/reports']],
  },
  {
    slug: 'muni-city-vehicle-hit-your-car-san-francisco',
    title: 'Muni Bus or City Vehicle Hit Your Car? Filing a Claim',
    description:
      'If a Muni bus or other San Francisco city vehicle damages your car, you file a claim with the City within six months. How to file it and what comes next.',
    h1: 'A Muni Bus or City Vehicle Hit Your Car in San Francisco. Now What?',
    card: 'You file a claim with the City, not an insurer, and the deadline is six months.',
    date: '2026-12-02',
    lead: 'When a Muni bus or another San Francisco city vehicle hits your car, there’s no other driver’s insurance company to call. You file a claim with the City itself, and for damage to your car California law gives you six months to do it.',
    sections: [
      {
        heading: 'Who pays when a city vehicle hits you',
        body: [
          'California Vehicle Code section 17001 makes a public agency liable for damage caused when one of its employees drives negligently on the job. The SFMTA, which runs Muni, is a department of the City and County of San Francisco, so a claim over a Muni bus goes to the City.',
          'The same goes for most other city vehicles, from work trucks to police cars. State law sets firm deadlines for these claims, and the City can turn down a late one as time-barred.',
        ],
      },
      {
        heading: 'The deadline is six months',
        body: [
          'Section 911.2 of the California Government Code gives you six months from the accident to present a claim for damage to your car or for an injury. Claims for some other kinds of loss, such as damage to a building or land, get one year.',
          'If you miss the six months, section 911.4 lets you ask the City for permission to file late, within one year of the accident and with a reason for the delay. The City can say no, so treat six months as the real deadline and file well before it.',
        ],
      },
      {
        heading: 'At the scene',
        list: [
          'Call 911 if anyone is hurt. Otherwise call the SFPD non-emergency line at (415) 553-0123 and ask for a report number.',
          'Write down the bus or vehicle number, the Muni route, the time and the exact location of the crash.',
          'Get the driver’s name, and the names and phone numbers of any witnesses or passengers who saw it happen.',
          'Photograph the damage, both vehicles and the street before anything is moved.',
          'File the DMV’s SR-1 report within 10 days if anyone was hurt or the damage to any one person’s property is over $1,000.',
        ],
      },
      {
        heading: 'Filing the claim',
        steps: [
          ['Get the form', 'Use the City’s claim form for injury, property damage or loss, linked from the File a claim page on sf.gov. Follow the instructions on the back of the form.'],
          ['Back it up', 'Attach copies of your photos, the police report number and a written repair estimate, so the claim has a clear dollar figure.'],
          ['Mail or deliver it', 'The City doesn’t accept claims by email or fax. Mail or hand deliver the original to the address on the form, and keep a copy and proof of the date.'],
          ['Keep your claim number', 'The City sends a letter with a claim number once it starts processing. Use that number whenever you ask about the claim.'],
        ],
      },
      {
        heading: 'What happens next',
        body: [
          'Under section 912.4 the City has 45 days to act on your claim, and if it doesn’t act in that time the law treats the claim as rejected. Along the way it may ask you for more information, deny the claim or make you a settlement offer.',
          'If the City sends a written denial, section 945.6 generally gives you six months from that notice to file a lawsuit. Without a written notice, the limit is two years from the accident. If it comes to that, talk with a lawyer.',
          'While the claim is pending, ask your insurance agent whether your own collision coverage can pay for the repair sooner.',
        ],
      },
    ],
    services: ['collision-repair', 'bumper-repair'],
    sources: [
      [
        'California Vehicle Code section 17001',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=17001',
      ],
      [
        'California Government Code section 911.2',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=911.2',
      ],
      [
        'California Government Code section 911.4',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=911.4',
      ],
      [
        'California Government Code section 912.4',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=912.4',
      ],
      [
        'California Government Code section 945.6',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=945.6',
      ],
      ['SF.gov: File a claim', 'https://www.sf.gov/cityattorney-file-claim'],
      ['SFMTA: About the SFMTA', 'https://www.sfmta.com/about-sfmta'],
      [
        'California Vehicle Code section 16000',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=16000',
      ],
      ['San Francisco Police Department: police reports', 'https://www.sanfranciscopolice.org/reports'],
    ],
  },
  {
    slug: 'pothole-damage-claim-san-francisco',
    title: 'Pothole Damaged Your Car in San Francisco? Filing a Claim',
    description:
      'A San Francisco pothole bent a wheel or cracked a bumper? Report it to 311, then file a claim with the City within six months. Here’s how it works.',
    h1: 'A Pothole Damaged Your Car in San Francisco. Can the City Pay?',
    card: 'Report it to 311, document everything, and file a claim with the City within six months.',
    date: '2026-12-03',
    lead: 'One hard hit on a pothole can bend a wheel, ruin a tire or crack a bumper cover. If it happened on a San Francisco city street, you can report the hole and file a claim with the City, and you have six months to do it.',
    sections: [
      {
        heading: 'Report the pothole first',
        body: [
          'Report it online, on the SF311 mobile app or by calling 311, with the street address and the nearest cross street. A photo helps the crew find it, and 311 gives you a tracking number for the report.',
          'Public Works repairs potholes on city streets. When another agency or a private utility is responsible, such as for a bad patch over a utility trench, Public Works passes the report along.',
        ],
      },
      {
        heading: 'When the City has to pay',
        body: [
          'Under section 835 of the California Government Code, a public agency is liable for damage caused by a dangerous condition of its property in two situations. One of its employees created the condition, or the agency knew about it, or should have, in time to fix it.',
          'Section 835.2 says an agency should have known when a hazard was obvious and had been there long enough that a reasonable inspection would have found it. A pothole that opened overnight is a harder claim than one drivers have dodged for weeks, which is why earlier reports can matter.',
        ],
      },
      {
        heading: 'Document it before you leave',
        list: [
          'Photograph the pothole with something for scale, plus a street sign or address so the location is clear.',
          'Photograph the damage to your wheel, tire, bumper or the underside of the car.',
          'Write down the date, the time, the lane you were in and the direction you were driving.',
          'Get the names and phone numbers of any witnesses who saw the hit.',
          'Keep the receipts for a new tire or anything else you had to pay for because of it.',
        ],
      },
      {
        heading: 'Filing the claim',
        steps: [
          ['Mind the deadline', 'Section 911.2 gives you six months from the day of the damage to present a claim for damage to your car. Claims for damage to land or buildings get one year.'],
          ['Get the form', 'Use the City’s claim form for injury, property damage or loss, from the File a claim page on sf.gov. Follow the instructions printed on the back.'],
          ['Back it up', 'Attach your photos, the 311 tracking number and a written repair estimate, so the claim names a clear dollar figure.'],
          ['Mail or deliver it', 'The City doesn’t take claims by email or fax. Mail or hand deliver the original to the address on the form, and keep a copy for yourself.'],
        ],
      },
      {
        heading: 'After you file',
        body: [
          'The City sends a letter with your claim number, then allows up to 45 days to investigate. It may ask for more information, deny the claim or make you a settlement offer. A denial tells you your deadline to sue.',
          'If the road belongs to the state instead of the City, the claim goes to the state. Section 905.2 sends claims against the state to the Department of General Services.',
          'While the claim is pending, ask your insurance agent whether your own collision coverage can pay for the repair sooner.',
        ],
      },
    ],
    services: ['bumper-repair', 'collision-repair'],
    sources: [
      ['SF.gov: Report pothole and street issues', 'https://www.sf.gov/report-pothole-and-street-issues'],
      ['San Francisco Public Works: Potholes', 'https://sfpublicworks.org/services/potholes'],
      [
        'California Government Code section 835',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=835',
      ],
      [
        'California Government Code section 835.2',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=835.2',
      ],
      [
        'California Government Code section 911.2',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=911.2',
      ],
      [
        'California Government Code section 905.2',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=905.2',
      ],
      ['SF.gov: File a claim', 'https://www.sf.gov/cityattorney-file-claim'],
    ],
  },
  {
    slug: 'how-to-read-body-shop-estimate',
    title: 'How to Read a Body Shop Estimate in California',
    description:
      'Labor hours, refinish, parts types and supplements: what each line on a body shop estimate means, and what California law says it has to include.',
    h1: 'How to Read a Body Shop Estimate',
    card: 'What the labor, paint and parts lines mean, and what California law requires.',
    date: '2026-12-03',
    lead: 'A body shop estimate can run to several pages of part numbers, abbreviations and hours. Once you know how it’s laid out, it tells you exactly what the shop plans to fix and how.',
    sections: [
      {
        heading: 'What California law requires',
        body: [
          'Under section 9884.9 of the Business and Professions Code, a repair shop has to give you a written estimate for parts and labor, and it can’t start work until you authorize it. It also can’t charge more than the estimate unless you agree to the increase before the extra work is done.',
          'If you approve an increase by phone, the shop has to note the date, the time, who approved it and the added cost on the work order. When the job is done, section 9884.8 requires an invoice that lists labor and parts separately and says whether any parts are used, rebuilt or reconditioned.',
        ],
      },
      {
        heading: 'The labor lines',
        body: ['Labor is listed in hours, and the shop’s hourly rate is applied to the total. Most estimates split it into a few kinds:'],
        list: [
          'Body labor covers removing, repairing or replacing damaged panels.',
          'Refinish labor covers preparing and painting the repaired or new parts.',
          'Frame labor covers measuring and straightening the structure underneath.',
          'Mechanical labor covers parts like the suspension, cooling system or wheels.',
        ],
        after: [
          'Each line also names an operation. Repair means fixing the original part and replace means a new one. R&I, for remove and install, means taking a part off to reach the damage and putting it back.',
        ],
      },
      {
        heading: 'Where the parts come from',
        body: [
          'Every part on the estimate should say what kind it is. OEM parts are made by or for your car’s manufacturer, and aftermarket parts come from other companies. Used parts come off another car, and some estimates call them LKQ, for like kind and quality.',
          'For crash parts like bumpers, fenders and hoods, section 9884.8 requires the final invoice to say whether each one is OEM or aftermarket. If you want a different type than the estimate shows, ask before the work starts, and check what your policy will cover.',
        ],
      },
      {
        heading: 'Paint and materials',
        body: [
          'Refinish hours cover the painting itself, and you may see separate lines for clear coat and for blending. Blending means tinting the new paint into the panels next to a repair, so the color matches in any light.',
          'A paint and materials line covers what gets used up on the job, like primer, paint, sandpaper and masking. It’s often calculated from the refinish hours instead of being itemized one product at a time.',
        ],
      },
      {
        heading: 'Why estimates change',
        body: [
          'An estimate written before the car comes apart can only cover the damage you can see. Once the bumper and panels come off, shops often find bent brackets, cracked mounts or other hidden damage.',
          'When that happens, the shop writes a supplement, an added estimate for the new work. On an insurance claim it goes to the adjuster with photos. Either way, the shop needs your consent before it charges you more than the original estimate.',
        ],
      },
    ],
    services: ['collision-repair', 'auto-painting'],
    sources: [
      [
        'California Business and Professions Code section 9884.9',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=9884.9',
      ],
      [
        'California Business and Professions Code section 9884.8',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=9884.8',
      ],
    ],
  },
  {
    slug: 'frame-straightening-cost',
    title: 'Frame Straightening Cost: What Affects the Price',
    description:
      'No two frame repairs cost the same. What drives the price of frame straightening, what a written estimate should show, and when insurance pays for it.',
    h1: 'What Affects the Cost of Frame Straightening',
    card: 'Why frame repair prices vary so much, and what to look for in the estimate.',
    date: '2026-12-21',
    lead: 'Frame straightening is priced by the damage, so an honest number starts with measuring the car. These are the things that move the price up or down.',
    sections: [
      {
        heading: 'Why nobody can quote it over the phone',
        body: [
          'Frame damage is hard to judge by eye. A car can look fine from the outside and still be pushed out of shape underneath, and one with an ugly bumper can turn out to have a straight frame.',
          'The shop has to measure first. A computerized system compares set points on your car with the factory dimensions and shows how far each one has moved. Those readings decide how much work the job needs.',
        ],
      },
      {
        heading: 'What moves the price',
        body: ['Once the car has been measured, a few things account for most of the difference between one frame repair and another:'],
        list: [
          'How far it moved: a small shift in one spot takes less setup and fewer pulls than damage that runs through several sections.',
          'Where it bent: some areas are easy to reach, and others mean taking out the interior, suspension or engine parts first.',
          'How the car is built: most cars have a unibody, where the frame and body are one structure, while many trucks have a separate frame.',
          'What the metal allows: some parts can be pulled straight, and others have to be cut out and replaced under the carmaker’s repair procedures.',
          'What else was hit: suspension parts, body panels, paint and an alignment often belong to the same repair.',
        ],
      },
      {
        heading: 'What the estimate should show',
        body: [
          'In California, a shop has to give you a written estimate for parts and labor before it starts work, and it needs your approval before it charges more than that amount. On a frame job, look for separate lines for setup and measuring, for the straightening itself, and for any structural parts being replaced.',
          'Ask for the measurements too. A printout from before the repair shows why the work is needed, and one from after shows that the car is back within the factory’s limits. If two estimates are far apart, compare the frame hours first.',
        ],
      },
      {
        heading: 'When insurance pays',
        body: [
          'If another driver caused the damage, their liability coverage should pay for the repair, up to its limit. If you caused it, or can’t find the other driver, your own collision coverage usually applies after your deductible.',
          'Frame damage is often found after the car comes apart, so the first estimate may grow. The shop sends the added work to the adjuster as a supplement, with photos and measurements. If the total gets close to what the car is worth, the insurer may decide to total it instead.',
        ],
      },
      {
        heading: 'Is it worth fixing?',
        body: [
          'Compare the full repair, including paint and suspension, with what the car would sell for in good condition. Then think about how long you plan to keep it.',
          'Putting it off has a cost of its own. A bent frame can wear out tires, make the car pull to one side, and change how it protects you in another crash. We measure frames at our shop on Valencia Street, and the estimate is free.',
        ],
      },
    ],
    services: ['frame-straightening', 'collision-repair'],
    sources: [
      [
        'California Business and Professions Code section 9884.9',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=9884.9',
      ],
    ],
  },
  {
    slug: 'scraped-car-on-wall-how-to-report',
    title: 'Scraped Your Car on a Wall? How to Report It',
    description:
      'Scraped a wall, a pole or a garage pillar? Who you have to tell in California, when the police or the DMV need to know, and how the repair works.',
    h1: 'How to Report a Car Scraped on a Wall or Pole',
    card: 'Who you have to tell after scraping a wall, a pole or a parked car.',
    date: '2026-12-21',
    lead: 'Tight garages and narrow driveways catch a lot of San Francisco drivers. Whether you have to report a scrape depends on whose property it was and whether you damaged it.',
    sections: [
      {
        heading: 'If it was your own wall',
        body: [
          'When you scrape your own garage and nobody is hurt, there’s no one to notify. You don’t need a police report, and the DMV doesn’t ask for one when the only damage off the street is to the driver’s or owner’s own property.',
          'If you rent, the wall belongs to your landlord, so treat it as someone else’s property. If you live in a condo, a shared garage usually belongs to the association.',
        ],
      },
      {
        heading: 'If it belongs to someone else',
        body: ['California Vehicle Code section 20002 covers a crash that only damages property, and that includes walls, fences, poles and parked cars. If you damaged something, the law asks you to:'],
        steps: [
          ['Stop right away.', 'Pull over at the nearest spot that’s safe and out of traffic. Moving the car doesn’t affect who was at fault.'],
          ['Find the owner.', 'Give them your name and address, and the car owner’s if that’s someone else. Show your license and registration if they ask.'],
          ['Leave a note if you can’t.', 'Put it where it’s easy to see, with the same names and addresses and a short account of what happened.'],
          ['Tell the police.', 'If you left a note, you also have to notify the police without unnecessary delay. In San Francisco, call 415-553-0123 or go to a station.'],
        ],
        after: [
          'Driving off without doing this is a misdemeanor, with a fine of up to $1,000, up to six months in jail, or both. In a parking garage, tell the attendant or call the number on the posted sign.',
        ],
      },
      {
        heading: 'When the DMV needs to know',
        body: [
          'You have 10 days to file an SR-1 form with the DMV if anyone was hurt, or if one person’s property has more than $1,000 in damage. The form is separate from a police report or an insurance claim, and it’s required no matter who was at fault.',
          'A light scuff on concrete may not come close. A bent gate, a broken garage door or a crushed fender on a parked car can pass that amount quickly.',
        ],
      },
      {
        heading: 'Should you tell your insurer?',
        body: [
          'If you damaged someone else’s property, yes. Your liability coverage is there to pay for it, and most policies ask you to report an accident promptly, even a small one.',
          'If the only damage is to your own car, it’s your choice whether to file. Collision coverage is the part that applies when you hit a wall or a pole. Get an estimate first, then compare it with your deductible and what a claim might do to your premium.',
        ],
      },
      {
        heading: 'What the repair involves',
        body: [
          'Run a fingernail across the scrape once the car is clean. If it’s smooth, it may be paint from the wall sitting on top of your clear coat, and polishing can often take it off. If your nail catches, the scratch goes deeper and the panel probably needs paint.',
          'Look for dents, loose trim and a bumper that no longer lines up. Bare metal should be sealed soon, because it starts to rust. Bring the car by 923 Valencia Street on a weekday and we’ll tell you what it needs, with a free estimate.',
        ],
      },
    ],
    services: ['dent-repair', 'auto-painting', 'bumper-repair'],
    sources: [
      [
        'California Vehicle Code section 20002',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=20002',
      ],
      [
        'California Vehicle Code section 16000',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=16000',
      ],
      [
        'California Vehicle Code section 16000.1',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=16000.1',
      ],
      ['San Francisco Police Department: police reports', 'https://www.sanfranciscopolice.org/get-service/police-reports'],
    ],
  },
  {
    slug: 'hit-and-run-san-francisco',
    title: 'Hit and Run in San Francisco: What to Do',
    description:
      'Someone hit your car in San Francisco and drove off? How to report it to the SFPD, which coverage pays, and why a license plate number matters so much.',
    h1: 'Hit and Run in San Francisco: What to Do Next',
    card: 'How to report it, which coverage pays, and why the plate number matters.',
    date: '2026-12-21',
    lead: 'You come back to a crushed fender and no note, or the other driver takes off before you can get a name. What you do in the first day decides who ends up paying for the repair.',
    sections: [
      {
        heading: 'Do these first',
        steps: [
          ['Check for injuries.', 'Call 911 if anyone is hurt or the driver is still a danger to people nearby. Don’t follow them.'],
          ['Write down the plate.', 'Even part of it helps. Add the make, the color, any damage you saw and which way the car went.'],
          ['Take photos.', 'Get the damage up close, the whole car, the street signs, and any paint or broken parts left behind.'],
          ['Look for cameras.', 'Ask nearby shops and neighbors the same day, since many systems record over old video within days.'],
          ['Find witnesses.', 'Get a name and a phone number from anyone who saw it happen.'],
        ],
      },
      {
        heading: 'How to report it to the SFPD',
        body: [
          'San Francisco takes some police reports online, but not for traffic collisions or hit and runs. Go to the nearest police station, or call the non-emergency line at 415-553-0123.',
          'Bring your photos, your registration and whatever you have on the other car. Ask for the report number before you leave, because your insurer will want it.',
          'You also have 10 days to file an SR-1 form with the DMV if anyone was hurt or if one person’s property has more than $1,000 in damage. That applies even when the other driver is unknown.',
        ],
      },
      {
        heading: 'Which coverage pays',
        body: ['With no other driver to bill, the repair usually goes through your own policy. Look for these on your declarations page:'],
        list: [
          'Collision coverage pays for the repair after your deductible, whether or not the driver is ever found.',
          'A collision deductible waiver can cover that deductible when an uninsured driver hits you.',
          'Uninsured motorist property damage is for people without collision coverage, and it pays up to $3,500 or the car’s value, whichever is less.',
        ],
        after: [
          'The last two come with conditions. Under section 11580.26 of the California Insurance Code, the other car has to have touched yours, and either the driver, the owner or the license plate has to be identified. You also have to report the accident to your insurer within 10 business days.',
        ],
      },
      {
        heading: 'Why the plate number matters',
        body: [
          'A plate can lead to the owner and their insurance company. If they’re insured, their liability coverage should pay for your repair, and you may not owe a deductible at all.',
          'Without one, collision coverage is often the only thing left. If you don’t carry it, you’d pay for the repair yourself. California also bars insurers from raising your premium over an accident that wasn’t your fault, so don’t let that stop you from reporting it.',
        ],
      },
      {
        heading: 'Before you repair the car',
        body: [
          'Leave the damage alone until your insurer has photos or has seen the car. Paint transfer and broken pieces can help match it to the other vehicle, so keep any parts you picked up.',
          'If a light is out, a tire is rubbing or a panel is hanging loose, don’t drive it until that’s fixed. We work with all insurance companies and give free estimates at 923 Valencia Street, Monday through Friday from 8:00 AM to 5:30 PM.',
        ],
      },
    ],
    services: ['collision-repair', 'bumper-repair', 'dent-repair'],
    sources: [
      ['San Francisco Police Department: police reports', 'https://www.sanfranciscopolice.org/get-service/police-reports'],
      [
        'California Vehicle Code section 16000',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=16000',
      ],
      [
        'California Insurance Code section 11580.26',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=INS&sectionNum=11580.26',
      ],
      [
        'California Insurance Code section 491',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=INS&sectionNum=491',
      ],
    ],
  },
];

export const postPath = (p: Post) => `/blog/${p.slug}/`;

/** "October 26, 2026" from an ISO date, without depending on the runtime's locale data. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${months[m - 1]} ${d}, ${y}`;
}
