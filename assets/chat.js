/* The YALLA assistant: a guided helper in the corner of every page.
   It points visitors to the right page, answers from the questions and answers already on the site,
   and writes up a service or estimate request and sends it straight to YALLA's inbox (window.yallaSend, in enhance.js).
   If that fails, the visitor can send it from their own text or email app.
   This script sends nothing anywhere by itself.
   tools/build_site.py fills in the data on the first line of the function below (from content/site.json,
   content/pages and content/chat.json) and writes the result to website/assets/chat.js. Edit this file, not that one. */
(() => {
  const D = {"phone":"913-565-4455","tel":"+19135654455","mail":"UV@YALLA-LRR.COM","mailShown":"UV@YALLA-LRR.COM","site":"YALLA-LRR.COM","about":"YALLA is a family owned and operated Kansas City design-build construction company that built for other contractors and private clients for years and now works directly with homeowners and businesses. Licensed and insured, with more than 40 years of experience.","pages":{"basement-finishing":{"label":"Basement finishing","blurb":"Family rooms, guest suites, offices, bars, and bathrooms in your basement.","ask":"Basement finishing","call":false},"bathroom-remodeling":{"label":"Bathroom remodeling","blurb":"Primary baths, hall baths, powder rooms, and tub-to-shower conversions.","ask":"Bathroom remodeling","call":false},"capex-projects":{"label":"CapEx projects","blurb":"Every CapEx project and every lender request for apartment properties, including roofing and asphalt.","ask":"CapEx project","call":false},"commercial-build-outs":{"label":"Tenant finish & office build-outs","blurb":"White box construction, tenant finish, tenant improvements, office build-outs, and drop-down ceilings.","ask":"Commercial build-out","call":false},"custom-homes":{"label":"Custom homes & barndominiums","blurb":"New homes and barndominiums, designed and built on your lot.","ask":"Custom home or barndominium","call":false},"deck-builder":{"label":"Deck builder","blurb":"New wood and composite decks, stairs, railings, covered decks, and deck repair.","ask":"Deck building","call":false},"demolition-cleanup":{"label":"Demolition & cleanup","blurb":"Demolition and cleanup for homes, apartments, and commercial space.","ask":"Demolition and cleanup","call":false},"design-build":{"label":"What is design-build?","blurb":"How one company for design and construction compares with hiring two.","ask":"","call":false},"electrician":{"label":"Electrician","blurb":"Electrical work for homes and businesses: repairs, new electrical service, service upgrades, panels, wiring, lighting, and LED upgrades.","ask":"Electrical","call":true},"garage-upgrades":{"label":"Garage upgrades","blurb":"Epoxy floors, organizers and shelving, wider or higher openings, and new doors and openers.","ask":"Garage upgrade","call":false},"handyman":{"label":"Handyman","blurb":"Handyman and maintenance for homes and businesses. No task is too small. No project is too big.","ask":"Handyman & maintenance","call":true},"heating-cooling":{"label":"Heating & cooling","blurb":"Heating and cooling (HVAC) for homes and businesses: furnaces, air conditioners, heat pumps, and rooftop units.","ask":"HVAC","call":true},"home-additions":{"label":"Home additions","blurb":"Room additions, primary suites, bump-outs, and second stories.","ask":"Home addition","call":false},"instant-budget":{"label":"Instant budget","blurb":"See a kitchen starting price or a ballpark deck price in a few taps.","ask":"","call":false},"kitchen-remodeling":{"label":"Kitchen remodeling","blurb":"New cabinets and counters, a new layout, or a kitchen opened up to the rest of the house.","ask":"Kitchen remodeling","call":false},"multi-family-renovations":{"label":"Multi-family renovations","blurb":"Unit renovations, CapEx projects, lender requests, roofing, and asphalt paving for apartments.","ask":"Multi-family renovation","call":false},"plumber":{"label":"Plumber","blurb":"Plumbing for homes and businesses: drains, sewer lines, hydro jetting, water heaters, and fixtures.","ask":"Plumbing","call":true},"project-planner":{"label":"Plan your project","blurb":"Send your idea, photos, measurements, and inspiration before we visit.","ask":"","call":false},"questions-to-ask-a-contractor":{"label":"Questions to ask a contractor","blurb":"Eight questions to ask every bidder before you sign, and what a good answer sounds like.","ask":"","call":false},"remodel-or-rebuild":{"label":"Remodel or rebuild?","blurb":"Whether to tear down and rebuild or remodel what is there, and what decides it.","ask":"","call":false},"retail-restaurant-build-outs":{"label":"Retail & restaurant build-outs","blurb":"Storefronts, store build-outs, restaurant spaces, drop-down ceilings, and refreshes.","ask":"Retail or restaurant build-out","call":false},"room-preview":{"label":"Design your space","blurb":"Add a photo of any space, pick a look, and see it redesigned.","ask":"","call":false},"schedule-visit":{"label":"Schedule a visit","blurb":"Offer up to three times for us to see the space. We confirm one.","ask":"","call":false},"service-area":{"label":"Service area","blurb":"The cities we work in on both sides of the state line.","ask":"","call":false},"whole-home-remodeling":{"label":"Whole-home remodeling","blurb":"Several rooms or the full interior, planned together and built in order.","ask":"Whole-home remodel","call":false},"index":{"label":"Home","blurb":"Overview, recent projects, and the estimate form.","ask":"","call":false},"construction":{"label":"Decks, framing & siding","blurb":"Decks, framing, and siding for homes and businesses, plus white box construction and tenant finish.","ask":"Deck, framing, or siding","call":false},"professional-services":{"label":"Plumbing, electrical, HVAC & handyman","blurb":"Service calls and planned work for homes and businesses.","ask":"Plumbing, electrical, or HVAC","call":false},"services":{"label":"All services","blurb":"Every service on one page.","ask":"","call":false}},"groups":[{"id":"home","chip":"Home remodeling","say":"Here is what we do inside the home.","pages":["kitchen-remodeling","bathroom-remodeling","basement-finishing","whole-home-remodeling"]},{"id":"build","chip":"New home or addition","say":"For new space, start with one of these.","pages":["custom-homes","home-additions","remodel-or-rebuild"]},{"id":"business","chip":"Business or apartments","say":"For commercial space, retail, and apartments:","pages":["commercial-build-outs","retail-restaurant-build-outs","multi-family-renovations","capex-projects"]},{"id":"outside","chip":"Deck, garage, or siding","say":"Here are our construction pages.","pages":["deck-builder","garage-upgrades","demolition-cleanup","construction"]},{"id":"calls","chip":"Plumbing, electrical, HVAC, handyman","say":"Each trade has its own page with a short request form.","pages":["plumber","electrician","heating-cooling","handyman"]},{"id":"guides","chip":"Budget, preview & planning","say":"Price it, picture it, and plan it before you hire anyone.","pages":["instant-budget","room-preview","schedule-visit","project-planner","design-build","questions-to-ask-a-contractor","service-area"]}],"words":{"plumber":"plumb\\w*|water leaks?|pipe leaks?|leaky|leaking (?:pipes?|faucets?|toilets?|sinks?|water heaters?)|clogs?|clogged|drains?|sewers?|toilets?|faucets?|water heaters?|pipes?|hydro jet\\w*|boilers?|sinks?","electrician":"electric\\w*|outlets?|breakers?|(?:electrical|breaker|service) panels?|wiring|lighting|leds|led lights?|led lighting|ev chargers?|light switch(?:es)?","heating-cooling":"hvac|furnaces?|heating|heat pumps?|no heat|cooling|air condition\\w*|ac|a c|thermostats?|ducts?|ductwork|rooftop units?|ventilation","handyman":"handyman|handymen|maintenance|odd jobs?","kitchen-remodeling":"kitchens?|cabinets?|countertops?|counters?","bathroom-remodeling":"bathrooms?|baths?|showers?|bathtubs?|powder rooms?","basement-finishing":"basements?","home-additions":"additions?|add on|bump outs?|second story|second floor|primary suite","whole-home-remodeling":"whole home|whole house|entire house|entire home|full remodel|full renovation","custom-homes":"custom homes?|new home construction|build(?:ing)? (?:a|my|our) new (?:house|home)|build a house|build a home|barndominiums?|barndo","remodel-or-rebuild":"tear down|teardown|rebuild","demolition-cleanup":"demolish|demolition|demo|tear outs?|debris|haul\\w* away|(?:debris|site|job ?site|construction) clean ?ups?|clean ?outs?","commercial-build-outs":"office (?:space|suite|building|build ?out|remodel|renovation)s?|tenant|white box|build outs?|buildouts?|commercial|drop\\w* ceilings?|suspended ceilings?|ceiling tiles?","retail-restaurant-build-outs":"retail|restaurants?|storefronts?|(?:retail|grocery|convenience) stores?|(?:coffee|barber|retail) shops?","multi-family-renovations":"apartments?|multi family|multifamily|landlords?|property managers?|rental units?","capex-projects":"capex|cap ex|capital (?:projects?|improvements?|expenditures?)|lender requests?|lender repairs?|asphalt|parking lots?|roofing|roof replacements?","deck-builder":"decks?|railings?","construction":"siding|framing","garage-upgrades":"garages?|epoxy|openers?|shelving|organizers?","instant-budget":"budgets?|financ\\w*|ballpark|starting price","room-preview":"design (?:my|your) space|redesign\\w*|previews?|visuali[sz]\\w*|concept pictures?|ai pictures?|renderings?","schedule-visit":"schedul\\w*|appointments?|site visits?|visits?|come out|calendar","project-planner":"(?:send|upload|text)(?: you| us)? (?:my |some |the )?(?:photos?|pictures?)|measurements?|measure|inspiration|planner","design-build":"design build|architects?","questions-to-ask-a-contractor":"change orders?|allowances?|deposit|contract"},"calls":["plumber","electrician","heating-cooling","handyman"],"cities":["North Kansas City","Excelsior Springs","Prairie Village","Tanglewood Lake","Pleasant Valley","Bonner Springs","Weatherby Lake","Lake Winnebago","Overland Park","Mission Hills","Lake Lotawana","Pleasant Hill","Harrisonville","Lee's Summit","Independence","Blue Springs","Roeland Park","Lake Quivira","Edwardsville","Baldwin City","Grain Valley","Kansas City","Spring Hill","Platte City","Sugar Creek","Garden City","Wellsville","Osawatomie","Smithville","Plattsburg","Louisburg","Gladstone","Riverside","Parkville","Grandview","Oak Grove","Lone Jack","Greenwood","Westwood","Lawrence","Edgerton","La Cygne","Claycomo","Richmond","Peculiar","Shawnee","Leawood","Liberty","Mission","Fairway","Merriam","Basehor","De Soto","Gardner","Kearney","Lathrop","Raytown","Buckner","Raymore","Olathe","Lenexa","Eudora","Ottawa","Weston","Lawson","Odessa","Belton","Archie","Paola","Gower"],"faqs":[["How do I get an estimate?","Use the short form below, or call or text 913-565-4455. We’ll talk through what you have in mind and arrange a time to see the space.","index",[]],["What is YALLA?","YALLA is a family owned and operated Kansas City design-build construction company. It designs and builds residential, multi-family, commercial, and retail projects, and handles plumbing, electrical, HVAC, and handyman work.","index",[]],["Can homeowners hire YALLA directly?","Yes. For years YALLA built for other contractors and for private clients. In 2026 it started working directly with homeowners and businesses.","index",[]],["Does YALLA give back?","Yes. Every month, a percentage of what we earn goes to nonprofit organizations.","index",[]],["What does all-inclusive pricing mean?","Your written estimate covers everything we plan to do, and you get it before work starts. We do that work for the price we promised. No hidden fees and no surprises.","index",[]],["What area does YALLA serve?","The Kansas City metro, on both sides of the state line, within about an hour’s drive of Kansas City. We will travel for larger projects. See every city we serve.","index",["service-area"]],["Are you licensed and insured?","Yes. We’re licensed and insured, for new construction and for remodeling work.","index",[]],["What kinds of projects do you take on?","Residential, multi-family, commercial, and retail projects, whether it’s a new build or a change to what’s already there. No project is too small or too big. If you’re not sure where yours fits, just ask.","index",[]],["Do I need plans or drawings before I contact you?","No. An idea, a few photos, or a rough sketch is enough to start. Design is part of what we do.","index",[]],["How much will my project cost?","It depends on the size of the space, the scope of work, and the finishes you choose. For a kitchen or a deck, the instant budget shows a number right away: a starting price for a kitchen, a ballpark for a deck. For anything else, tell us about your project and we’ll put together an estimate for it.","index",["instant-budget"]],["Do I need to hire my own electrician or plumber?","No. Electricians, plumbers, and HVAC technicians are part of our crew, so one contractor covers the whole job.","construction",[]],["How do I get a price?","We visit the site, measure, and talk through options. Then you receive a written estimate with the scope spelled out.","construction",[]],["Wood or composite for a deck?","Wood costs less up front and needs regular sealing. Composite costs more and needs little upkeep. The comparison table above lays out the trade-offs.","construction",[]],["What is white box construction?","Also called white boxing, it takes a raw commercial shell to a clean, lease-ready state: finished walls and ceiling, basic lighting, HVAC, and utilities. The tenant’s own finishes come after.","construction",[]],["Do you take on small repairs?","Yes. Deck board replacement, siding repair after a storm, and plumbing, electrical, and HVAC service calls are all part of what we do.","construction",[]],["How much does it cost to finish a basement in Kansas City?","A bathroom, a bar, an emergency exit window, and fixing water problems move the number the most. We walk the basement with you, then give you a written estimate before any work begins.","basement-finishing",[]],["Do I need a permit to finish my basement?","Usually, yes. Framing, electrical, plumbing, and any new bedroom typically require a permit, and rules differ by city across the metro. We check what your city requires before work starts.","basement-finishing",[]],["Can I add a bedroom in the basement?","Only with a code-compliant escape opening, such as an egress window or door, plus the required ceiling height and smoke alarms. We check egress before we draw the room.","basement-finishing",[]],["Can you put a bathroom in my basement?","Usually. If the new fixtures sit below the main sewer line, the bathroom needs a pump to lift waste up to it. We find out at the first visit and price it before you decide.","basement-finishing",[]],["What if my basement gets water?","Then water comes first. If the moisture check finds a problem, we tell you before the design is final, and the fix becomes part of the written scope.","basement-finishing",[]],["How much does a bathroom remodel cost in Kansas City?","Size, tile, the shower, and whether the toilet or a drain moves make most of the difference. We visit, measure, and talk through your options, then give you a written estimate before any work begins.","bathroom-remodeling",[]],["How long does a bathroom remodel take?","It depends on the scope and on lead times for tile, the vanity, and glass. We go over the timeline with you when you get your estimate.","bathroom-remodeling",[]],["Can you turn my tub into a walk-in shower?","Yes. We check the drain location and the floor framing, then tell you whether a low or curbless entry will work in your room.","bathroom-remodeling",[]],["What if you find water damage behind the walls?","We stop, show you what we found, and agree on the fix and its cost with you before work continues.","bathroom-remodeling",[]],["Do I need a permit for a bathroom remodel?","Often, when the plumbing or electrical work changes or a wall moves. Rules differ by city across the Kansas and Missouri sides of the metro, so we check what your city requires before work starts.","bathroom-remodeling",[]],["What is a CapEx project?","CapEx is short for capital expenditure: larger work that improves a property, such as roofing, asphalt, exterior updates, common areas, and unit renovations.","capex-projects",[]],["Which CapEx projects do you take on?","Every one. Roofing, asphalt, exterior updates, common areas, and unit renovations, from a single building to the whole property.","capex-projects",[]],["Do you handle lender requests?","Yes. When your lender asks for repairs or improvements, we take on every item on the list.","capex-projects",[]],["Do you do roofing and asphalt for apartment properties?","Yes. Roofing and asphalt are part of our multi-family work, on their own or as part of a larger CapEx project.","capex-projects",[]],["Can you work in an occupied building?","Yes. We plan the work around residents and agree with the property manager on when crews are on the property and which areas are affected.","capex-projects",[]],["How do I get a price?","We walk the property with you and give you a written estimate, with the scope spelled out, before any work begins.","capex-projects",[]],["What is tenant finish?","Tenant finish, also called a build-out, is the construction that turns leased space into a working business: walls, ceilings, lighting, power, plumbing, HVAC changes, and finishes. It can start from a bare shell or from a previous tenant’s layout.","commercial-build-outs",[]],["What is white box construction?","Also called white boxing, it takes a raw commercial shell to a clean, lease-ready state: finished walls and ceiling, basic lighting, HVAC, and utilities. The tenant’s own finishes come after.","commercial-build-outs",[]],["When should I bring in a contractor?","Before you sign the lease, if you can. A walkthrough with a contractor gives you a sense of cost and schedule for the actual space, so you can negotiate the allowance and the rent start date with real numbers.","commercial-build-outs",[]],["Who pays for what, the landlord or the tenant?","The lease and its work letter decide that. We can go through the work letter with you and price the tenant side, so nobody pays twice and nobody assumes the other party has it covered.","commercial-build-outs",[]],["Can you renovate while our business stays open?","In many cases, yes. We plan the work in phases and schedule the loud and dusty tasks around your hours where the building allows it.","commercial-build-outs",[]],["Do you work from an architect’s drawings?","Yes. We build from your architect’s drawings, or design the space with you when the project does not need an architect.","commercial-build-outs",[]],["Do you install drop-down ceilings?","Yes. Drop-down ceilings are part of our commercial and retail work: the ceiling grid and the tiles, in offices, shops, and restaurants.","commercial-build-outs",[]],["Do you design the home or only build it?","Both. We design the home with you and build it, so the plan and the price are worked out together. If you already have plans, we can build from those.","custom-homes",[]],["What is a barndominium?","A home built with a barn-style shell, usually a metal or post-frame structure, with open living space inside and often a shop or garage under the same roof. We design and build them as custom homes.","custom-homes",[]],["Should I have a lot looked at before I buy it?","Yes, if you can. Site costs like long utility lines, rock under the soil, retaining walls, and a foundation an engineer has to design can change the budget for the whole house. A look before closing tells you about them while you can still negotiate or walk away.","custom-homes",[]],["Do I need a soil report?","Often, yes, especially on new lots, ground built up with fill dirt, or slopes. Some cities and engineers require one for the foundation design.","custom-homes",[]],["What if my lot is in an HOA?","We read the covenants and the architectural guidelines with you and note required materials, sizes, and setbacks. Some approvals take weeks, so it is best to plan for them up front.","custom-homes",[]],["Can you build on a lot that already has a house?","Yes. A rebuild has to meet today’s zoning and setbacks. Our guide to remodeling or rebuilding covers what to check first.","custom-homes",["remodel-or-rebuild"]],["How much does a deck cost in Kansas City?","The deck designer on this page shows a ballpark price as you change the size and the decking. Size, height, the decking material, stairs, and railings move the number the most. We look at your design and photos, visit when it is needed, and give you a written estimate before any work begins.","deck-builder",[]],["Wood or composite for a deck?","Wood costs less up front and needs regular sealing. Composite costs more and needs little upkeep. The comparison table above lays out the trade-offs.","deck-builder",[]],["Do I need a permit to build a deck?","Often, yes. Rules differ by city on the Kansas and Missouri sides of the metro, so we check what your address requires before we build.","deck-builder",[]],["Do you repair existing decks?","Yes. Deck repair and board replacement are part of what we do.","deck-builder",[]],["Do you build covered decks, pergolas, and patio covers?","Yes. Covered decks, stairs, and railings are part of our deck work. We also build pergolas and roofs over a patio or a deck you already have. The deck designer on this page shows both, with a ballpark price. Outlets, lights, a ceiling fan, and a heater can be added. We price those at a visit to your home.","deck-builder",[]],["Do you take on demolition as a job of its own?","Yes. We take on demolition and cleanup on its own, or as the first step of a remodel or a build-out.","demolition-cleanup",[]],["Do you haul the debris away?","Yes. Debris removal and cleanup are part of the job.","demolition-cleanup",[]],["Do you work in commercial space and apartments?","Yes. We do demolition and cleanup in homes, apartments, and commercial space.","demolition-cleanup",[]],["How do I get a price?","Send photos of the space with the project planner, or call. You get a written estimate, with the scope spelled out, before any work begins.","demolition-cleanup",["project-planner"]],["What is the difference between design-build and design-bid-build?","In design-build, one company designs and builds the project. In design-bid-build, you hire a designer or architect first, then put the finished drawings out to contractors for bids, and hire the builder separately.","design-build",[]],["Is design-build more expensive?","Not necessarily. You pay for design either way. The difference is when the design gets priced: in design-build it is priced while it is drawn, so you find out early if a choice does not fit the budget.","design-build",[]],["Can I still compare prices?","Yes. Compare companies before the design starts: how they price design, when the price becomes firm, and how they handle changes.","design-build",[]],["Does YALLA do design-build?","Yes. YALLA designs and builds remodels, additions, custom homes, and commercial space across the Kansas City metro. If you already have plans, we can build from those too.","design-build",[]],["What if my job is small?","You probably do not need design-build at all. Plumbing, electrical, HVAC, and handyman work is handled as a service call. See Plumbing, electrical, HVAC & handyman.","design-build",["professional-services"]],["How fast can an electrician come out?","We will contact you as soon as possible. Most service calls are scheduled or done the same day.","electrician",[]],["Do you install a new electrical service or upgrade an existing one?","Yes. We install new electrical services and upgrade existing ones, for homes and for commercial property.","electrician",[]],["Do you install EV chargers?","Yes. We install EV chargers at homes and at commercial property.","electrician",[]],["Do you convert lighting to LED?","Yes. We convert and upgrade lighting to LED in homes and commercial property, for part of the space or the whole space.","electrician",[]],["Is the work done by a licensed electrician?","Yes. We designate a licensed master electrician for your job. YALLA is licensed and insured.","electrician",[]],["Do you take electrical calls for businesses?","Yes. We take service calls for homes and for commercial property across the Kansas City metro.","electrician",[]],["How much does an electrical service call cost?","It depends on the problem. You get the price before the work starts, with no hidden fees and no surprises.","electrician",[]],["What if it is an emergency?","If you smell gas or see smoke, sparks, or fire, leave the area and call 911 first. For everything else, call or text us, or send the short form at the top of this page.","electrician",[]],["How long before I can park on the new floor?","It depends on the coating and on the weather the week it goes down. We tell you the cure time for your floor before we start, so you can plan where the cars go.","garage-upgrades",[]],["What do you do to the concrete before coating it?","Preparation comes first. The slab is cleaned and ground so the coating can bond, and cracks are repaired before any coating goes down.","garage-upgrades",[]],["Can you make my garage door opening wider or higher?","Yes. A wider or higher opening needs a new header over the door, sized for the new span. Many cities require a permit for that work, and some ask for drawings. Rules differ across the metro, so we check what your address requires.","garage-upgrades",[]],["Can two single doors become one double door?","Often, yes. The post between the two doors comes out and one header spans the full opening. We look at the framing first and tell you what it takes.","garage-upgrades",[]],["Do you repair doors and openers, or only replace them?","Both. We repair and replace garage doors and openers. Door springs and cables are under high tension, so do not try to repair those yourself.","garage-upgrades",[]],["Do you work on commercial garage doors?","Yes. We replace and repair doors and openers for commercial property as well as for homes.","garage-upgrades",[]],["Will the shelving block my outlets or door tracks?","We measure outlets, switches, and door tracks before the storage is laid out, so the shelving is planned around them.","garage-upgrades",[]],["Can you add outlets, lighting, or heating to the garage?","Yes. Electrical and heating work is done by licensed master tradespeople. See our electrician and heating & cooling pages.","garage-upgrades",["electrician","heating-cooling"]],["How much does a garage upgrade cost?","The size of the garage, the condition of the concrete, the amount of storage, and any change to the door opening move the number the most. We look at your photos and measurements, visit when it is needed, and give you a written estimate before any work begins.","garage-upgrades",[]],["How fast can a handyman come out?","We will contact you as soon as possible. Most service calls are scheduled or done the same day.","handyman",[]],["What does a handyman visit cover?","We do it all. No task is too small, and no project is too big. Tell us what you need.","handyman",[]],["Do you take handyman calls for businesses?","Yes. We take service calls for homes and for commercial property across the Kansas City metro.","handyman",[]],["How much does a handyman visit cost?","It depends on the job. You get the price before the work starts, with no hidden fees and no surprises.","handyman",[]],["Is YALLA licensed and insured?","Yes. YALLA is a licensed and insured general contractor in the Kansas City metro.","handyman",[]],["How fast can someone come out for heating or cooling?","We will contact you as soon as possible. Most service calls are scheduled or done the same day.","heating-cooling",[]],["Do you service commercial rooftop units?","Yes. We repair and replace rooftop units for commercial property.","heating-cooling",[]],["Is the HVAC work done by a licensed tradesperson?","Yes. We designate a licensed master tradesperson for your job. YALLA is licensed and insured.","heating-cooling",[]],["Do you take heating and cooling calls for businesses?","Yes. We take service calls for homes and for commercial property across the Kansas City metro.","heating-cooling",[]],["How much does an HVAC service call cost?","It depends on the problem. You get the price before the work starts, with no hidden fees and no surprises.","heating-cooling",[]],["What if it is an emergency?","If you smell gas or see smoke, sparks, or fire, leave the area and call 911 first. For everything else, call or text us, or send the short form at the top of this page.","heating-cooling",[]],["How much does a home addition cost in Kansas City?","Foundation and site conditions, where the new roof joins the old one, matching the exterior, and whether the heating and cooling can handle more space move the number the most. We visit, measure, and give you a written estimate before any work begins.","home-additions",[]],["Do I need an architect for an addition?","Not always. We design the addition with you and bring in a structural engineer when the structure calls for one. If your city requires drawings stamped by an engineer, we arrange for them as part of the project.","home-additions",[]],["Will the addition match my house?","Matching is part of the design. Rooflines, siding or brick, windows, and trim are chosen to match the existing house before we build.","home-additions",[]],["Do I need a permit for an addition?","Yes, in almost every city. Rules on how close you can build to the property line and how much of the lot can be covered, and HOA rules, also apply. Rules differ on the Kansas and Missouri sides of the metro, so we check what your address requires before the design is final.","home-additions",[]],["Should we add on or rebuild?","It depends on the lot, the house, and what you need from it. Our guide to remodeling or rebuilding walks through the trade-offs.","home-additions",["remodel-or-rebuild"]],["Is this number my price?","No. The kitchen number is a starting price and the deck number is a ballpark. Your written estimate sets the all-inclusive price, with scope and price agreed on before work begins.","instant-budget",[]],["How do I measure my kitchen?","Measure each wall that has cabinets from end to end, straight through the range, the refrigerator, and the sink. We count the base cabinets and the upper cabinets along that length, appliances included, because cabinet side panels, filler strips, and trim go around the appliances too. An island up to 3 feet wide is counted by its length, and a wider island counts for more.","instant-budget",[]],["Why is the kitchen number a starting price?","The price changes with the cabinets you choose, and with the counters, the appliances, and what is behind the walls. If your kitchen needs custom cabinets, we will consult with you further. Photos and measurements narrow it down: send them with the project planner.","instant-budget",["project-planner"]],["What is the deck ballpark based on?","The size you entered, the decking you chose, and the number of steps. Your yard, the height of the deck, and the details of the design can change it. Your written estimate sets the final price.","instant-budget",[]],["Do you offer financing?","Yes. Financing is available through QuickBooks Payments. Ask us about it when you get your written estimate.","instant-budget",[]],["What about bathrooms, basements, and additions?","Those are priced from your photos and measurements. Send them with the project planner and we will contact you as soon as possible.","instant-budget",["project-planner"]],["How much does a kitchen remodel cost in Kansas City?","It depends on the cabinets, the counters, and whether the layout moves. The instant budget shows a starting price from the length of your cabinet walls. We visit, measure, and talk through your options, then give you a written estimate with the scope spelled out before any work begins.","kitchen-remodeling",["instant-budget"]],["How long does a kitchen remodel take?","The schedule depends on the scope and on lead times for cabinets and appliances. We go over the timeline with you when you get your estimate, so you know what to expect before work starts.","kitchen-remodeling",[]],["Can we live at home during a kitchen remodel?","Most families do. We talk through a temporary kitchen setup with you before work starts, so you know which days the sink and the range are out of service.","kitchen-remodeling",[]],["Do I need a permit to remodel my kitchen?","Usually, if plumbing, gas, or electrical moves, or a wall comes out. Rules differ between cities on the Kansas and Missouri sides of the metro, so we check what your city requires before work starts.","kitchen-remodeling",[]],["Do I need to hire my own plumber or electrician?","No. Electricians, plumbers, and HVAC technicians are part of our crew, so one contractor covers the whole kitchen.","kitchen-remodeling",[]],["Can I buy my own appliances or fixtures?","Yes. Tell us at the first visit. We need the model numbers before cabinets are ordered, so the cabinets, power, gas, and venting are built to fit them.","kitchen-remodeling",[]],["Do you renovate one unit at a time or a whole building?","Either. We take on a single unit between tenants, a group of units, or a whole building, and plan the order of work with the owner or property manager.","multi-family-renovations",[]],["Can you work in an occupied building?","Yes. We plan the work around residents and agree with the property manager on when crews are in the building and which areas are affected.","multi-family-renovations",[]],["Do you handle the plumbing, electrical, and HVAC?","Yes. Electricians, plumbers, and HVAC technicians are part of our crew, so one contractor covers the whole job.","multi-family-renovations",[]],["Do you take on CapEx projects and lender requests?","Yes. We take on every CapEx project and every lender request for multi-family properties, including roofing and asphalt.","multi-family-renovations",["capex-projects"]],["Do you take maintenance and repair calls for properties?","Yes. Plumbing, electrical, HVAC, and handyman work for multi-family properties is handled as a service call, including on short notice. See Plumbing, electrical, HVAC & handyman.","multi-family-renovations",["professional-services"]],["How do I get a price?","We walk the property with you and give you a written estimate, with the scope spelled out, before any work begins.","multi-family-renovations",[]],["How fast can a plumber come out?","We will contact you as soon as possible. Most service calls are scheduled or done the same day.","plumber",[]],["Do you offer hydro jet service?","Yes. Hydro jetting uses high-pressure water to clear tough clogs and clean the inside of drain and sewer lines. Tell us what is going on and we will tell you whether it is the right fix.","plumber",[]],["Do you clean and repair sewer lines?","Yes. We clean sewer lines, including with hydro jetting, look inside them with a camera, and repair or replace them.","plumber",[]],["Do you do ground rough-in and underground plumbing?","Yes. We install ground rough-in plumbing for new construction and additions, and we repair underground water and sewer lines.","plumber",[]],["Do you work on boiler systems?","Yes. We work on boiler systems for homes and for commercial property.","plumber",[]],["Is the work done by a licensed plumber?","Yes. We designate a licensed master plumber for your job. YALLA is licensed and insured.","plumber",[]],["Do you take plumbing calls for businesses?","Yes. We take service calls for homes and for commercial property across the Kansas City metro.","plumber",[]],["How much does a plumbing service call cost?","It depends on the problem. You get the price before the work starts, with no hidden fees and no surprises.","plumber",[]],["What if it is an emergency?","If you smell gas or see smoke, sparks, or fire, leave the area and call 911 first. For everything else, call or text us, or send the short form at the top of this page.","plumber",[]],["Do I have to fill in everything?","No. The kind of project, your name, and a phone number are enough. Photos and measurements help us prepare before we talk.","project-planner",[]],["How should I measure a room?","Measure wall to wall along the floor, in feet and inches, and measure the ceiling height in one spot. Rough numbers are fine.","project-planner",[]],["What kind of inspiration helps?","Photos, screenshots, or links that show rooms, materials, and details you like. A hand sketch of the layout helps too.","project-planner",[]],["What happens after I send it?","We’ll read what you sent and get back to you about next steps.","project-planner",[]],["What is a change order?","A written agreement to change the scope after the contract is signed. A good change order states the added or removed cost and the effect on the schedule, and you sign it before the work happens.","questions-to-ask-a-contractor",[]],["What does an allowance mean in a bid?","A placeholder amount for something not chosen yet, such as tile or light fixtures. If your final choice costs more, you pay the difference. Ask how many allowances a bid contains and how each one was sized.","questions-to-ask-a-contractor",[]],["Should I pay a large deposit up front?","Be careful with large upfront payments. A payment schedule tied to finished, visible work keeps your money matched to what has been built.","questions-to-ask-a-contractor",[]],["How do I check a contractor’s license in the Kansas City area?","Licensing rules differ between Kansas and Missouri and from city to city. Ask the contractor which licenses apply at your address, then confirm them with the city or county that issued them.","questions-to-ask-a-contractor",[]],["What is the difference between an estimate and a contract?","An estimate describes the scope and the expected price. A contract is the signed agreement that both sides are bound by. Make sure the scope in the contract matches the estimate you agreed to.","questions-to-ask-a-contractor",[]],["Is it cheaper to tear down and rebuild or to remodel?","A remodel usually costs less when the foundation and framing are sound and you keep most of the layout. A rebuild often makes more sense when you would change most rooms anyway, or when the structure and systems all need replacing. The reliable answer comes from looking at both options on the same house.","remodel-or-rebuild",[]],["How do I know if my foundation is good enough to remodel?","Look for cracks, shifting, water, and settling. If anything looks structural, bring in a structural engineer before you decide, because the foundation is often the deciding factor.","remodel-or-rebuild",[]],["Can I rebuild on the same footprint?","Sometimes. An older house may sit where current setbacks or zoning would not allow a new one. A rebuild has to meet today’s rules, so check zoning and setbacks with your city before you commit.","remodel-or-rebuild",[]],["Do I need a demolition permit?","In most cities, yes. The utilities are disconnected first, and some cities require an asbestos inspection before demolition.","remodel-or-rebuild",[]],["Who decides which option to choose?","You do. We walk the house with you and tell you what we see, and the choice stays yours.","remodel-or-rebuild",[]],["How much does a retail or restaurant build-out cost?","It depends on the starting condition of the space and on the systems you need. A restaurant with a cooking line costs more per square foot than a shop. We walk the space with you, then give you a written estimate before any work begins.","retail-restaurant-build-outs",[]],["When should I bring in a contractor?","Before you sign the lease, if you can. A walk through the space tells you what it will take to open there, so you can negotiate the allowance and the rent start date with real numbers.","retail-restaurant-build-outs",[]],["Do you handle the plumbing, electrical, and HVAC?","Yes. Electricians, plumbers, and HVAC technicians are part of our crew, so one contractor covers the whole build-out.","retail-restaurant-build-outs",[]],["Can you remodel a store that is already open?","In many cases, yes. We plan the work in phases and schedule the loud and dusty tasks around your hours where the building allows it.","retail-restaurant-build-outs",[]],["Do I need a permit?","Almost always for a build-out, and restaurants add health and fire reviews. Rules differ by city on the Kansas and Missouri sides of the metro, so we check what your address requires before work starts.","retail-restaurant-build-outs",[]],["Do you install drop-down ceilings?","Yes. Drop-down ceilings are part of our retail and restaurant work: the ceiling grid and the tiles.","retail-restaurant-build-outs",[]],["Is the picture a design?","No. It is a concept picture made by AI from your photo, to help you choose a direction. The real design, the materials, and the price come from us, in your written estimate.","room-preview",[]],["What kinds of spaces work?","Any space you can photograph: a kitchen, a bathroom, a living room, a bedroom, a basement, an office, a store, or a restaurant.","room-preview",[]],["What happens to my photo?","Your photo goes to Google’s AI service to make the picture. We receive it only if you press “Send this idea to YALLA” and send the project planner.","room-preview",[]],["Which photo works best?","One wide photo of the space, taken from a corner, with the lights on and no people in it.","room-preview",[]],["What do I do with the picture?","Save it, try another look, or send it to us with your photo and the size. We will contact you as soon as possible. For a number right away, try the instant budget.","room-preview",["instant-budget"]],["Do I need a visit?","Not always. Most small jobs can be priced from photos and measurements, or over the phone. A visit is for projects we need to see in person, such as remodels, additions, and build-outs.","schedule-visit",[]],["Is my visit booked when I send my times?","Not yet. We look at your times and confirm one of them as soon as possible, by email or by phone. Until then, nothing is booked.","schedule-visit",[]],["What happens at the visit?","We look at the space, measure, and talk through what you want. Then you get a written estimate, with the scope and the price agreed on before any work begins.","schedule-visit",[]],["Can I change or cancel the time?","Yes. Call or text 913-565-4455.","schedule-visit",[]],["Do I book a plumber, an electrician, or an HVAC repair here?","No. Use the short request form on the plumber, electrician, heating and cooling, or handyman page. We will contact you as soon as possible. Most service calls are scheduled or done the same day.","schedule-visit",["plumber","electrician","heating-cooling","handyman"]],["How do I get a price without a visit?","Send photos and measurements with the project planner, or try the instant budget for a kitchen or a deck.","schedule-visit",["project-planner","instant-budget"]],["What area does YALLA serve?","The Kansas City metro, on both sides of the state line, within about an hour’s drive of Kansas City. We will travel for larger projects. The cities and communities are listed on this page: 31 in Kansas and 40 in Missouri.","service-area",[]],["My city is not on the list. Do you still come out?","Ask us. If you are close to one of the listed cities, or the project is a larger one, call or text and we will tell you whether we can take the job.","service-area",[]],["Do you work in both Kansas and Missouri?","Yes. We work on both sides of the state line.","service-area",[]],["Do permit rules differ between cities?","Yes. Each city runs its own building department, so we check what your address requires before work starts.","service-area",[]],["How much does a whole-home remodel cost in Kansas City?","It depends on how many rooms change, whether walls move, and the condition of the wiring, plumbing, and HVAC. We walk the house with you, then give you a written estimate before any work begins.","whole-home-remodeling",[]],["Can we live at home during a whole-home remodel?","Sometimes. We plan the order of work with you and tell you up front when the house will be hard to live in.","whole-home-remodeling",[]],["Do you handle the design?","Yes. We design the remodel with you and build it, so the plan and the price are worked out together.","whole-home-remodeling",[]],["Do I need to hire separate trades?","No. Electricians, plumbers, and HVAC technicians are part of our crew, so one contractor covers the whole house.","whole-home-remodeling",[]],["Is it better to remodel or to tear down and rebuild?","A remodel usually wins when the foundation and framing are sound and the layout mostly works. Our guide to remodeling or rebuilding lists what decides it.","whole-home-remodeling",["remodel-or-rebuild"]]]};
  if (!D) return;

  const P = D.pages;
  const SPEED = "We will contact you as soon as possible.";
  const SAME = "Most service calls are scheduled or done the same day.";
  const mq = (q) => !!(window.matchMedia && window.matchMedia(q).matches);
  const touch = mq("(pointer: coarse)");
  const calm = mq("(prefers-reduced-motion: reduce)");
  const small = () => mq("(max-width: 760px)");
  const file = (location.pathname.split("/").pop() || "").replace(/\.html$/, "");
  const here = P[file] ? file : (document.getElementById("gallery-more") ? "index" : "");
  const norm = (t) => t.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();

  /* Short answers to the most common questions, in the site's own words */
  const ANS = {
    licensed: ["Are you licensed and insured?", "Yes. We’re licensed and insured, for new construction and for remodeling work. Plumbing, electrical, and HVAC work is done by licensed master tradespeople, and we designate a master for your job."],
    area: ["What area do you serve?", "The Kansas City metro, on both sides of the state line, within about an hour’s drive of Kansas City. We will travel for larger projects.", ["service-area"]],
    estimate: ["How do estimates work?", "Tell us what you need. We look at the space, take measurements, and talk through your options. Then you get a written estimate with a clear scope and price before any work begins. It covers everything we plan to do, and we do that work for the price we promised."],
    cost: ["How much will it cost?", "It depends on the size of the space, the scope of work, and the finishes you choose. Tell us about your project and we’ll put together a written estimate for it."],
    soon: ["How soon will you contact me?", SPEED + " " + SAME],
    small: ["Do you take small jobs?", "Yes. No project is too small or too big, from a service call to a full build."],
    plans: ["Do I need plans first?", "No. An idea, a few photos, or a rough sketch is enough to start. Design is part of what we do.", ["project-planner"]],
    who: ["Who is YALLA?", D.about]
  };
  /* What a request can be about when the visitor has not picked a page: [name, is it a service call] */
  const ASKS = D.calls.map((slug) => [P[slug].ask, 1]).concat([["Remodeling", 0], ["New home or addition", 0],
    ["Business or apartments", 0], ["Deck, garage, or siding", 0], ["Something else", 0]]);

  /* ---------- markup ---------- */
  const ICON = {
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/></svg>',
    roof: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13 12 6l8 7M7 11v7h10v-7"/></svg>',
    redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  const el = (tag, attrs, ...kids) => {
    const node = document.createElement(tag);
    Object.keys(attrs || {}).forEach((k) => node.setAttribute(k, attrs[k]));
    node.append(...kids.filter((k) => k !== null && k !== undefined && k !== ""));
    return node;
  };
  const btn = el("button", { class: "chat-btn", type: "button", "aria-expanded": "false", "aria-controls": "chat-panel" });
  btn.innerHTML = ICON.chat + "<span>Chat</span>";
  const panel = el("section", { class: "chat", id: "chat-panel", role: "dialog", "aria-label": "YALLA assistant", hidden: "" });
  panel.innerHTML =
    '<header class="chat__head"><span class="chat__mark">' + ICON.roof + "</span>" +
    '<div class="chat__who"><b id="chat-title" tabindex="-1">YALLA assistant</b><small>Automated helper. Answers come from this site.</small></div>' +
    '<button class="chat__tool" type="button" data-do="reset" aria-label="Start the chat over">' + ICON.redo + "</button>" +
    '<button class="chat__tool" type="button" data-do="close" aria-label="Close chat">' + ICON.x + "</button></header>" +
    '<div class="chat__log" role="log" aria-live="polite" aria-label="Conversation"><div class="chat__chips"></div></div>' +
    '<form class="chat__form" novalidate><label class="sr" for="chat-input">Your message</label>' +
    '<input id="chat-input" type="text" autocomplete="off" maxlength="400" enterkeyhint="send" placeholder="Type a question">' +
    '<button type="submit" aria-label="Send message">' + ICON.send + "</button></form>" +
    '<p class="chat__foot">To reach a person, call or text <a href="tel:' + D.tel + '">' + D.phone + "</a>.</p>";
  const log = panel.querySelector(".chat__log");
  const chipBox = panel.querySelector(".chat__chips");
  const form = panel.querySelector("form");
  const input = panel.querySelector("input");
  const root = document.documentElement;

  /* ---------- memory for this visit: the conversation follows the visitor from page to page ---------- */
  const KEY = "yalla-chat";
  let S = { open: false, log: [], chips: [], flow: null, carry: "" };
  try {
    const old = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (old && Array.isArray(old.log) && Array.isArray(old.chips)) S = old;
  } catch (e) { /* private window: the chat still works, it just starts fresh on each page */ }
  const save = () => {
    try { S.log = S.log.slice(-60); sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* see above */ }
  };

  /* ---------- drawing ---------- */
  const link = (cls, text, href) => el("a", { class: cls, href: href }, text);
  const card = (slug) => {
    const inside = [el("b", null, P[slug].label), el("span", null, P[slug].blurb), el("i", null, slug === here ? "You are on this page" : "Open page")];
    return slug === here ? el("div", { class: "chat__card" }, ...inside) : el("a", { class: "chat__card", href: slug + ".html" }, ...inside);
  };
  const reach = () => el("div", { class: "chat__go" },
    link("btn btn--primary btn--sm", "Call " + D.phone, "tel:" + D.tel),
    link("btn btn--quiet btn--sm", "Text us", "sms:" + D.tel + "?&body=" + encodeURIComponent("Hi YALLA, I'd like to talk about a project.")),
    link("btn btn--quiet btn--sm", "Email " + D.mailShown, "mailto:" + D.mail));
  const sendRow = (m) => {
    const sms = "sms:" + D.tel + "?&body=" + encodeURIComponent(m.sum);
    const mail = "mailto:" + D.mail + "?subject=" + encodeURIComponent(m.subj) + "&body=" + encodeURIComponent(m.sum + "\n");
    return el("div", { class: "chat__go" },
      touch ? link("btn btn--primary btn--sm", "Text this request", sms) : null,
      link("btn btn--sm " + (touch ? "btn--quiet" : "btn--primary"), touch ? "Email it" : "Email this request", mail),
      link("btn btn--quiet btn--sm", "Call " + D.phone, "tel:" + D.tel),
      el("small", null, "Sending opens your " + (touch ? "text or email" : "email") + " app with your request filled in."));
  };
  /* after the request went through: nothing more to do, but a phone can text it too */
  const sentRow = (m) => el("div", { class: "chat__go" },
    touch ? link("btn btn--quiet btn--sm", "Text it to us too", "sms:" + D.tel + "?&body=" + encodeURIComponent(m.sum)) : null,
    link("btn btn--quiet btn--sm", "Call " + D.phone, "tel:" + D.tel));
  const draw = (m) => {
    if (m.w === "u") return el("p", { class: "chat__msg chat__msg--me" }, m.t);
    const turn = el("div", { class: "chat__turn" });
    if (m.t) turn.append(el("div", { class: "chat__msg" }, m.src ? el("small", { class: "chat__src" }, m.src) : null, m.q ? el("b", { class: "chat__q" }, m.q) : null, m.t));
    (m.cards || []).forEach((slug) => { if (P[slug]) turn.append(card(slug)); });
    if (m.sum) turn.append(el("pre", { class: "chat__pre" }, m.sum));
    if (m.kind === "plan" && P["project-planner"]) turn.append(el("a", { class: "chat__card", href: "project-planner.html" + (m.slug ? "?project=" + m.slug : "") + "#planner" },
      el("b", null, P["project-planner"].label), el("span", null, P["project-planner"].blurb), el("i", null, "Open the planner")));
    if (m.kind === "reach") turn.append(reach());
    if (m.kind === "send") turn.append(sendRow(m));
    if (m.kind === "sent") turn.append(sentRow(m));
    return turn;
  };
  /* Long answers start at their first line; short ones sit at the bottom */
  const settle = (node) => {
    log.scrollTop = node && log.scrollHeight - node.offsetTop > log.clientHeight ? node.offsetTop - 10 : log.scrollHeight;
  };
  const tune = () => {
    const s = S.flow && S.flow.step;
    input.type = s === "phone" ? "tel" : "text";
    input.setAttribute("inputmode", s === "phone" ? "tel" : "text");
    input.setAttribute("autocomplete", s === "name" ? "name" : s === "phone" ? "tel" : s === "where" ? "postal-code" : "off");
    input.placeholder = s === "name" ? "Your name" : s === "phone" ? "Phone number" : s === "where" ? "ZIP code or city" : s ? "Type your answer" : "Type a question";
  };

  /* ---------- chips: every choice has an id, so the choices can be shown again on the next page ---------- */
  const group = (id) => D.groups.find((g) => g.id === id);
  const label = (id) => {
    const k = id.split(":")[0], v = id.slice(k.length + 1);
    if (k === "say") return v;
    if (k === "menu") return "Main menu";
    if (k === "find") return "Find a service";
    if (k === "grp") return group(v).chip;
    if (k === "faq") return v ? "More questions" : "Common questions";
    if (k === "ans") return ANS[v][0];
    if (k === "q") return D.faqs[+v][0];
    if (k === "reach") return "Call or text us";
    if (k === "plan") return "Send photos & measurements";
    if (k === "req") return v && P[v] && P[v].ask ? (P[v].call ? "Request service" : "Request an estimate") : "Request service or an estimate";
    if (k === "nope") return "That’s not my question";
    if (k === "cancel") return "Cancel request";
    return id;
  };
  const showChips = (ids) => {
    const made = [];
    ids.forEach((id) => {
      let text = "";
      try { text = label(id); } catch (e) { return; }
      const quiet = /^(menu|cancel|nope)$/.test(id) || id === "say:Skip";
      const chip = el("button", { class: "chat__chip" + (quiet ? " chat__chip--quiet" : ""), type: "button" }, text);
      chip.addEventListener("click", () => { me(text); act(id); });
      made.push(chip);
    });
    chipBox.replaceChildren(...made);
  };
  const menu = () => (here && P[here] && P[here].ask ? ["req:" + here, "plan", "faq", "find", "reach"] : ["find", "req", "plan", "faq", "reach"])
    .filter((id) => id !== "plan" || (P["project-planner"] && here !== "project-planner"));

  /* ---------- talking ---------- */
  const me = (text) => {
    const m = { w: "u", t: text };
    S.log.push(m);
    chipBox.replaceChildren();
    log.insertBefore(draw(m), chipBox);
    settle();
  };
  let line = Promise.resolve();
  const reply = (parts, chips) => {
    parts = [].concat(parts).map((p) => (typeof p === "string" ? { w: "b", t: p } : Object.assign({ w: "b" }, p)));
    chips = chips || [];
    parts.forEach((p) => S.log.push(p));
    S.chips = chips;
    save();
    tune();
    line = line.then(() => new Promise((done) => {
      const dots = el("div", { class: "chat__msg chat__typing", "aria-hidden": "true" }, el("i"), el("i"), el("i"));
      chipBox.replaceChildren();
      if (!calm) { log.insertBefore(dots, chipBox); settle(); }
      setTimeout(() => {
        dots.remove();
        const nodes = parts.map(draw);
        nodes.forEach((n) => log.insertBefore(n, chipBox));
        showChips(chips);
        settle(nodes[0]);
        done();
      }, calm ? 0 : 420);
    }));
  };
  const hello = () => reply("Hi! I’m the YALLA assistant, an automated helper. I can point you to the right page, answer common questions, or write up a request for you to send. What do you need?", menu());

  /* ---------- finding pages and answers ---------- */
  const WORDS = Object.keys(D.words).map((slug) => [slug, new RegExp("\\b(?:" + D.words[slug] + ")\\b")]);
  const match = (s) => WORDS.filter((w) => P[w[0]] && w[1].test(s)).map((w) => w[0]).slice(0, 3);
  const STOP = new Set(("a an the do does did you your i im my me we our us is are was it its to of for in on at and or can could will would should " +
    "how what whats when where who why with if that this be have has need want there from about get any some much many so just also not no yes please yalla").split(" "));
  const stem = (w) => (w.length > 4 ? w.replace(/(ing|ers|er|ed|es|s|e)$/, "") : w);
  const bag = (t) => norm(t).split(" ").filter((w) => w && !STOP.has(w)).map(stem);
  const FAQ = D.faqs.map((f) => new Set(bag(f[0])));
  /* The closest question on the site, or -1. Two shared words at least, and half of what was asked. */
  const lookup = (s, hits) => {
    const q = Array.from(new Set(bag(s)));
    let best = -1, top = 0;
    FAQ.forEach((set, i) => {
      const f = D.faqs[i], near = f[2] === here || hits.indexOf(f[2]) >= 0;
      if (f[2] !== here && /\b(this page|below|above)\b/.test(f[1])) return;      /* that answer only makes sense on its own page */
      const n = q.filter((w) => set.has(w)).length;
      if (!n || n / q.length < 0.5) return;
      if (n < 2 && !(q.length === 1 && near && !hits.length)) return;
      const score = n + n / q.length + n / set.size + (hits.indexOf(f[2]) >= 0 ? 1.5 : 0) + (f[2] === here ? 0.5 : 0);
      if (score > top) { top = score; best = i; }
    });
    return best;
  };
  const faqOf = (word, slugs) => D.faqs.findIndex((f) => slugs.indexOf(f[2]) >= 0 && new RegExp("\\b(?:" + word + ")").test(norm(f[0])));
  const tell = (i, cite) => {
    const f = D.faqs[i], slug = f[2], extra = f[3] || [];
    const cards = extra.concat(cite && slug !== here && slug !== "index" && extra.indexOf(slug) < 0 ? [slug] : []);
    reply({ src: cite ? "From the " + (slug === "index" ? "home" : P[slug].label) + " page" : "", q: cite ? f[0] : "", t: f[1], cards: cards },
      [P[slug] && P[slug].ask ? "req:" + slug : "req"].concat(cite ? ["nope"] : [], ["menu"]));
  };
  const lost = (text) => {
    S.carry = text.length > 7 ? text : "";
    reply("I’m an automated helper, so I don’t have an answer for that one. Our team does: call or text " + D.phone + ", or send a request here and we will contact you as soon as possible.", ["req", "reach", "find"]);
  };

  const answer = (text) => {
    const s = " " + norm(text) + " ";
    const hits = match(s);
    const lead = hits.find((h) => P[h].ask) || "";
    const req = lead ? "req:" + lead : "req";
    const asking = text.indexOf("?") >= 0 || /\b(how|what|whats|when|where|who|why|can|could|do|does|is|are|will|would|should)\b/.test(s);
    S.carry = "";

    if (/\b(smell gas|gas smell|gas leak|smoke|sparks?|sparking|fire|carbon monoxide|emergency|911)\b/.test(s))
      return reply("If you smell gas or see smoke, sparks, or fire, leave the area and call 911 first. For everything else, call or text " + D.phone + ", or send a request here. " + SPEED + " " + SAME, [req, "reach"]);
    if (/^ (hi|hello|hey|good (morning|afternoon|evening))( there)? $/.test(s)) return reply("Hi! What can I help you with?", menu());
    if (/\b(thanks|thank you|thx)\b/.test(s) && s.length < 40) return reply("You’re welcome. Anything else?", menu());
    if (/\b(human|real person|a person|someone|somebody|agent|representative|operator|talk to|speak to|speak with|call me|call you|phone number|your number|email address|your email|contact info)\b/.test(s)) return act("reach");
    if (/\b(hours|what time|open today|open now|open on|are you open|closed|weekends?|saturdays?|sundays?)\b/.test(s))
      return reply("I don’t have our hours here. Call or text " + D.phone + ", or send a request and we will contact you as soon as possible.", [req, "reach"]);

    const topic = [
      ["licensed", /\b(licen[sc]e[ds]?|licensing|insured|insurance)\b/],
      ["soon", /\b(how soon|how fast|how quick|how quickly|respond|response|get back|same day)\b/],
      ["area", /\b(areas?|serve|how far|travel|kansas|missouri|metro|near me|located|location)\b/],
      ["plans", /\b(plans?|drawings?|blueprints?|sketch)\b/],
      ["small", /\b(small|tiny|minor)\b/],
      ["estimate", /\b(written|process|how does it work|how it works|steps)\b/],
      ["who", /\b(who are you|who is yalla|what is yalla|about yalla|about you|family|owner|owned|experience|years)\b/]
    ].find((x) => x[1].test(s));
    if (topic && !hits.length) return act("ans:" + topic[0]);
    if (asking) {
      const i = lookup(s, hits);
      if (i >= 0) return tell(i, true);
    }
    if (/\b(cost|costs|price|prices|priced|pricing|how much|budget|rates?|fees?|charge|expensive|cheap)\b/.test(s)) {
      const i = faqOf("cost|price", hits.length ? hits : [here]);
      return i >= 0 ? tell(i, true) : reply({ t: ANS.cost[1], cards: hits }, [req, "menu"]);
    }
    if (/\bpermits?\b/.test(s)) {
      let i = faqOf("permit", hits.length ? hits : [here]);
      if (i < 0) i = faqOf("permit", ["service-area"]);
      if (i >= 0) return tell(i, true);
    }
    const city = D.cities.find((c) => s.indexOf(" " + norm(c) + " ") >= 0);
    if (city) return reply({ t: "Yes, " + city + " is in our service area. We work across the Kansas City metro, on both sides of the state line.", cards: hits.length ? hits : ["service-area"] }, [req, "menu"]);
    if (/\b(schedule|scheduling|appointment|book|booking|come out|send someone|service call|visit|today|tomorrow|tonight|asap|right away|urgent|estimate|quote|bid|hire)\b/.test(s))
      return begin(lead, asking ? "" : text);

    if (topic) return act("ans:" + topic[0]);

    if (hits.length === 1 && hits[0] === here) return reply("You’re on the right page for that. Want me to write up a request, or do you have a question?", [req, "faq", "menu"]);
    if (hits.length) return reply({ t: hits.length > 1 ? "These pages should help." : "This page should help.", cards: hits }, [req, "menu"]);
    if (P.handyman && /\b(repairs?|fix|fixing|broken|install|replace)\b/.test(s))
      return reply({ t: "For repairs and maintenance, start with our handyman page. No task is too small. No project is too big.", cards: ["handyman"] }, ["req:handyman", "menu"]);
    lost(text);
  };

  /* ---------- writing up a request, one question at a time ---------- */
  const ASK = {
    details: () => [S.flow.r.call ? "What is going on? A sentence or two is enough." : "Tell me a little about the project. A sentence or two is enough.", ["say:Skip", "cancel"]],
    when: () => ["How soon do you need it?", (S.flow.r.call ? ["As soon as possible", "This week", "No rush"] : ["As soon as possible", "In 1 to 3 months", "Just planning"])
      .map((x) => "say:" + x).concat(["cancel"])],
    name: () => ["What is your name?", ["cancel"]],
    phone: () => ["What is the best phone number, with area code?", ["cancel"]],
    where: () => ["ZIP code or city? This one is optional.", ["say:Skip", "cancel"]]
  };
  const go = (name, lead) => {
    S.flow.step = name;
    const ask = ASK[name]();
    reply((lead || "") + ask[0], ask[1]);
  };
  const begin = (slug, details) => {
    const p = slug && P[slug] && P[slug].ask ? P[slug] : null;
    S.flow = { step: "what", r: { svc: p ? p.ask : "", call: !!(p && p.call), details: details || "" } };
    S.carry = "";
    if (!p) return reply("Sure. What do you need?", ASKS.map((a) => "say:" + a[0]).concat(["cancel"]));
    const lead = "Sure, let’s set that up: " + p.ask + ". ";
    return go(details ? "when" : "details", lead);
  };
  const finish = () => {
    const r = S.flow.r, kind = r.svc === "Something else" ? "Request" : r.call ? "Service request" : "Estimate request";
    const rows = [kind.toUpperCase() + ": " + r.svc];
    if (r.details) rows.push("Details: " + r.details);
    rows.push("How soon: " + r.when, "Name: " + r.name, "Phone: " + r.phone);
    if (r.where) rows.push("Where: " + r.where);
    rows.push("From: chat on " + D.site);
    S.flow = null;
    const sum = rows.join("\n"), subj = kind + ": " + r.svc, chips = ["plan", "menu"].filter((id) => id !== "plan" || P["project-planner"]);
    const byHand = (lead) => reply({ t: lead + "One last step: press send. " + SPEED + (r.call ? " " + SAME : ""), sum: sum, subj: subj, kind: "send" }, chips);
    if (!window.yallaSend) return byHand("Your request is written and ready to go. ");
    reply("Sending your request…");
    window.yallaSend(r.svc + (r.call ? " service call" : ""), r.name, sum).then(
      () => reply({ t: "Thank you. We received your request. " + SPEED + (r.call ? " " + SAME : ""), sum: sum, subj: subj, kind: "sent" }, chips),
      () => byHand("That did not go through, so please send it yourself. "));
  };
  const step = (text) => {
    const f = S.flow, r = f.r, skip = /^skip$/i.test(text);
    if (/^(cancel|cancel request|stop|never mind|nevermind)$/i.test(text)) return act("cancel");
    if (f.step === "what") {
      const hit = ASKS.find((a) => a[0].toLowerCase() === text.toLowerCase());
      if (hit) { r.svc = hit[0]; r.call = !!hit[1]; return go(r.details ? "when" : "details", "Got it. "); }
      const m = match(" " + norm(text) + " ").find((h) => P[h].ask);      /* they described it in their own words */
      r.svc = m ? P[m].ask : "Something else"; r.call = !!(m && P[m].call); r.details = r.details || text;
      return go("when", "Got it. ");
    }
    if (f.step === "details") { if (!skip) r.details = text; return go("when"); }
    /* A question in the middle of the request: keep the request, and say how to leave it */
    if (text.indexOf("?") >= 0 || /^(how|what|whats|when|where|who|why|can|could|do|does|is|are|will|would|should)\b/i.test(text))
      return go(f.step, "I can get to that right after this request, or you can cancel it. ");
    if (f.step === "when") { r.when = text; return go("name"); }
    if (f.step === "name") {
      if (text.length < 2 || /\d/.test(text) || text.split(/\s+/).length > 5) return go("name", "I didn’t catch a name there. ");
      r.name = text;
      return go("phone", "Thanks, " + text.split(/\s+/)[0] + ". ");
    }
    if (f.step === "phone") {
      if (text.replace(/\D/g, "").length < 10) return go("phone", "That number looks short. ");
      r.phone = text;
      return go("where");
    }
    if (!skip) r.where = text;
    return finish();
  };

  /* ---------- what each choice does ---------- */
  const act = (id) => {
    const k = id.split(":")[0], v = id.slice(k.length + 1);
    if (k === "say") return S.flow ? step(v) : answer(v);
    if (k === "cancel") { S.flow = null; return reply("No problem, I canceled that request. Anything else?", menu()); }
    if (k === "menu") return reply("What can I help you with?", menu());
    if (k === "find") return reply("What kind of project is it?", D.groups.map((g) => "grp:" + g.id));
    if (k === "grp") {
      const g = group(v);
      return reply({ t: g.say, cards: g.pages }, ["req", "find", "menu"]);
    }
    if (k === "faq") {
      const mine = v ? [] : D.faqs.map((f, i) => (f[2] === here ? "q:" + i : "")).filter(Boolean).slice(0, 4);
      return mine.length ? reply("Here are questions people ask on this page. You can also type your own.", mine.concat(["faq:all", "menu"]))
        : reply("Pick a question, or type your own.", Object.keys(ANS).map((a) => "ans:" + a).concat(["menu"]));
    }
    if (k === "ans") return reply({ t: ANS[v][1], cards: ANS[v][2] || [] }, [here && P[here] && P[here].ask ? "req:" + here : "req", "faq", "menu"]);
    if (k === "q") return tell(+v, false);
    if (k === "reach") return reply({ t: "Here is how to reach us directly.", kind: "reach" }, ["req", "menu"]);
    if (k === "plan") return reply({ t: "Our project planner takes photos of the space, measurements, and your idea in one place. It helps us prepare your estimate.", kind: "plan", slug: here && P[here] && P[here].ask ? here : "" }, ["req", "menu"]);
    if (k === "req") return begin(v, v ? "" : S.carry);
    if (k === "nope") return lost("");
  };

  /* ---------- opening and closing ---------- */
  const fit = () => {
    const vv = window.visualViewport;
    if (vv && small() && !panel.hidden) {         /* phone: stay inside what is visible above the keyboard */
      panel.style.setProperty("--chat-h", vv.height + "px");
      panel.style.setProperty("--chat-top", vv.offsetTop + "px");
    } else {
      panel.style.removeProperty("--chat-h");
      panel.style.removeProperty("--chat-top");
    }
  };
  const open = () => {
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    root.classList.add("chat-open");
    S.open = true;
    fit();
    if (S.log.length) { save(); settle(); } else hello();
    (touch ? panel.querySelector("#chat-title") : input).focus({ preventScroll: true });
  };
  const shut = (back) => {
    panel.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    root.classList.remove("chat-open");
    S.open = false;
    save();
    fit();
    if (back) btn.focus({ preventScroll: true });
  };
  btn.addEventListener("click", open);
  panel.addEventListener("click", (e) => {
    const tool = e.target.closest("[data-do]");
    if (tool && tool.dataset.do === "close") return shut(true);
    if (tool) {
      S.log = []; S.chips = []; S.flow = null; S.carry = "";
      Array.from(log.children).forEach((n) => { if (n !== chipBox) n.remove(); });
      chipBox.replaceChildren();
      return hello();
    }
    const a = e.target.closest("a[href]");
    if (a && small() && !/^(tel|sms|mailto):/.test(a.getAttribute("href"))) shut(false);      /* phone: show the page they asked for */
  });
  panel.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); shut(true); } });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim().slice(0, 400);
    if (!text) return;
    input.value = "";
    me(text);
    if (S.flow) step(text); else answer(text);
  });

  document.body.append(btn, panel);
  if (document.getElementById("dock")) btn.classList.add("chat-btn--up");      /* sit above the phone call bar */
  S.log.forEach((m) => log.insertBefore(draw(m), chipBox));
  showChips(S.chips);
  tune();
  if (S.open && !small()) open(); else S.open = false;
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", fit);
    window.visualViewport.addEventListener("scroll", fit);
  }
})();
