// The inside of every document as a tree: document > clause > part. Clause numbers and pages are real; titles and meanings are our own words.
// @id|kind|edition that was read|pages|one line        kind: full = read from the document itself, open = from public pages about it, plan = not published yet
// clause|icon|title|page|meaning|diagram               - number title@page ; number title@page
const RAW = String.raw`
@IG1260|full|5.0.0|35|The map of all TM Forum guides for autonomous networks
1|sign-out|Why this guide|5|Tells you which guide to open first.
2|infinity|Autonomous networks in short|6|The vision, the framework and the road to Level 4.
- 2.1 What the project is@7;2.2 The framework@7;2.3 The way to Level 4@9
3|users-three|Who does the work|11|Teams, leads and how to join.
4|hard-hat|The workstreams|13|Seven teams, each with its own part of the subject.
- 4.1 Business architecture@13;4.2 Technical architecture@13;4.3 AI for autonomous networks@13;4.4 Level evaluation and pilots@14;4.5 Self-healing domains@14;4.6 Autonomous computing network@14;4.7 Working with other standards bodies@15
5|books|The blueprint|16|The full list of guides, sorted on shelves.
- 5.1 Vision guides@17;5.2 Business guides@18;5.3 Technical guides@21;5.3.1 Intent guides@24;5.4 Level evaluation guides@27;5.5 AI, self-healing and others@28;5.6 Planned guides@29;5.7 Member reports and white papers@32
@IG1218|full|3.0.0|37|Why operators want autonomy, and what it must deliver
1|path|Method|9|Start from user stories, then find the abilities the network needs.
2|handshake|Vision and business models|11|The Zero-X promise and new ways to earn money.
- 2.1 Business vision@11;2.2 Business models@12
3|users|User stories and services|14|Who needs what? Stories lead to a small set of common services.
- 3.1 The user stories@14;3.2 Common services@14;3.2.1 What these services need@17
4|stack|Framework and abilities|19|Three layers, four loops, six levels and the abilities behind them.
- 4.1 Three layers and four loops@19;4.2 The levels@20;4.3 Abilities@22;4.3.1 Closed loops@23;4.3.2 Autonomous domains@23;4.3.3 Working with intent@24;4.3.4 Simpler infrastructure@27;4.3.5 Self-X operation@27;4.3.6 AI in every layer@28;4.4 The framework in one picture@29
5|gear|Operations|30|How services live from design to end, and how to measure the effect.
- 5.1 Automating the services of today@30;5.2 New autonomous services@33;5.3 Effectiveness indicators@34
@IG1230|full|1.1.1|91|How an autonomous network works inside
1|mountains|Overview|15|Why the old way ends, and the key ideas.
- 1.1 Introduction@15;1.2 Scope@15;1.3 Goals@16;1.4 From manual to autonomous operations@17;1.5 Technical requirements@18;1.6 Key concepts@19
2|user-gear|Autonomy: ideas and principles|21|Three words made clear, and how people and machines share the work.
- 2.1 Automatic, autonomic, autonomous@21;2.2.1 Autonomy is a sliding scale@22;2.2.2 People are part of it@22;2.2.3 People and machines are both agents@23;2.2.4 Hand over work, keep accountability@24;2.3.1 People and machines work together@25;2.3.2 Built from platforms@25;2.3.3 Trust and explanation@26;2.3.4 AI safety@26;2.3.5 Security from the start@28
3|blueprint|Technical architecture|30|Domains, layers and the ways to connect old systems.
- 3.1 Framework overview@30;3.2 Core concepts@31;3.3 Autonomous domain@33;3.3.1 Layers are decoupled@33;3.4 The architecture drawing@35;3.5 Joining two autonomous networks@36;3.6 Joining older systems with adapters@37;3.7 The model behind it@38;3.8 Fit with other architectures@40
4|steps|Levels|41|Level 0 to 5, and a first way to score them.
- 4.1 The levels@41;4.2 Why levels help@41;4.3 How levels are sorted@41;4.4 Evaluation@43;4.5 A practical method@44
5|shield-check|Autonomous domains|48|Areas that look after themselves, and how they work together.
- 5.1 Definition@48;5.2 An example@49;5.2.1 A domain can contain domains@50;5.2.2 Autonomous platform@50;5.3 Many domains together@51
6|target|Working with intent|53|What intent is, its types and how it is handled.
- 6.1 How the idea grew@53;6.2 What follows from it@54;6.3 Properties@55;6.4 Types of intent@56;6.5 Intent in the framework@57;6.5.1 Intent requests@59;6.6 Management by intent@62
7|arrows-clockwise|Control loops|64|Loops that watch, think and act, and how people can step in.
- 7.1.1 Definitions@64;7.1.3 How a closed loop works@64;7.1.4 Loops that cooperate@65;7.1.5 Stepping in@66;7.1.6 Loops that learn@66;7.1.7 Many loops in one network@66;7.2 How loops developed@67;7.2.1 Life of a loop@68;7.2.2 Ways to run a loop@69;7.2.4 A loop is managed too@70
8|brain|Knowledge and intelligence|72|Where AI sits, how it learns and how it is run.
- 8.1.1 Intelligence in layers@72;8.2 Making and using models@73;8.2.1 Data service@73;8.2.2 Training@74;8.2.4 Inference@74;8.3.1 AutoML@76;8.3.3 Transfer learning@76;8.3.4 Federated learning@76;8.3.5 Knowledge graph@77;8.4 AI in telecom tasks@78;8.5 AIOps@79
9|cpu|Intelligent infrastructure|81|Simpler equipment that knows its own state.
- 9.1.1 Lighter radio sites@81;9.1.2 Simpler fibre networks@81;9.2.1 Network awareness@82;9.2.2 Intelligence at the site@82;9.3 Requirements@83
A|tree-structure|Appendix: the metamodel|89|How the main ideas connect in one model.
@IG1251|full|1.0.1|36|The reference architecture: blocks and connections
1|sign-out|Overview|8|Purpose, words and limits of the drawing.
- 1.1 Structure of the guide@8;1.2 Terminology@9;1.3 Scope@10
2|compass|Six principles|12|The rules every solution must follow.
- 2.2.1 Decoupled layers@12;2.2.2 Open interfaces with intent@12;2.2.3 Closed loops@13;2.2.4 Intelligence built in@13;2.2.5 Each domain runs itself@13;2.2.6 Domains work together@13
3|list-checks|Requirements|15|What the network and each domain must be able to do.
- 3.2 General requirements@15;3.3 Requirements for a domain@16
4|blueprint|The architecture|18|The drawing: layers, blocks and nine reference points.
- 4.2 The drawing@18;4.3.1 What a domain is@19;4.3.2 Its building blocks@20;4.3.3 Domains made of domains@21;4.3.4 Domains side by side@21;4.4.1 The consumer@23;4.4.2 The blocks in a domain@23;4.4.3 Knowledge and intelligence@24;4.5.1 Interfaces at the points@26;4.5.2 Intent interfaces@27
5|puzzle-piece|Built with ZSM|28|How the ETSI ZSM framework can carry it out.
- 5.1 ZSM architecture@28;5.1.1 Service and resource operations@28
6|flow-arrow|Call flows|29|One wish, step by step through all blocks.
- 6.1 An intent through the layers@29;6.2 Between two domains@30
@IG1252|full|1.2.0|53|How to work out the level of a network
1|text-aa|Words|5|Effectiveness indicator, operation flow, task and maturity model.
2|sign-out|Scope|6|What the method is for, and where it stops.
3|question|Why measure|7|One shared scale, so that plans and progress can be compared.
- 3.1 Background and benefits@7;3.2 How to use it@7
4|steps|The levels|8|Who does the work at each level: people, system or both.
- 4.2.1 Principle@8;4.2.2 Method@9;4.2.3 Features of each level@10
5|list-numbers|The evaluation|14|Choose the object, cut it into tasks, score each task, combine the scores.
- 5.1 The procedure@14;5.1.2 Choose what to test@14;5.1.4 Draw conclusions@16;5.2.1 Operation flows@16;5.2.2 Cut flows into tasks@21;5.2.3 Put tasks in context@36;5.3.1 Score general abilities@37;5.3.2 Score the resource loop@40
A|triangle|Appendix: data to wisdom|51|Data, information, knowledge, wisdom.
@IG1253|full|1.3.0|104|What intent is and how machines handle it
1|sign-out|Overview|12|Scope and the whole suite of intent documents.
2|mountains|Why intent|14|From manual work to systems that choose the way themselves.
- 2.1 Fully manual@14;2.2 Automated execution@14;2.3 Automation that adapts@16;2.4 The purpose of intent@17
3|target|Definition|18|The history of the word, and the exact meaning.
- 3.1 History@18;3.2 Definition@18
4|seal-check|Properties|21|What makes an intent an intent.
- 4.1 Goals and value, not steps@21;4.2 Can be combined@22;4.3 Lasts until removed@22;4.4 Does not depend on equipment@22;4.5 Can be measured@23
5|chat-circle-text|What it can express|24|From contracts to laws, risk and common sense.
- 5.1 Service contracts@24;5.2 Delivery of services@25;5.3 Behaviour of resources@25;5.4 Laws and rules@26;5.5 Preferred solutions@26;5.6 Less risk@27;5.7 Common sense@28;5.8 Tell a person@28;5.9 Value for customers@29;5.10 Minimum needs@29
6|squares-four|Types|31|Ways to sort intents.
7|compass|Principles of operation|33|The intent manager, reporting and the place in the framework.
- 7.1 Intent management function@33;7.2 Reporting@34;7.3 Place in the framework@35
8|arrows-clockwise|Life cycle|37|Five phases from need to operation.
9|user-list|Who is responsible|40|Responsible, accountable, consulted, informed.
- 9.1 Tasks of the life cycle@43;9.1.1 Managing the ability to handle@47
10|plugs|The interface|48|The procedures between two intent managers.
11|selection|Scope of a manager|51|Which part of the world one manager takes care of.
12|identification-card|Abilities of a manager|52|A profile to describe them, a registry to find them.
- 12.1 Profile@52;12.2 Register and discover@54
13|cube|Modelling intent|56|Why an ontology was chosen.
- 13.1 What models are for@56;13.2 Expressiveness@56;13.3 Needs of a model@58;13.4 Comparing modelling standards@60
14|share-network|Model federation|65|One core model, many extensions that fit together.
- 14.1 Kinds of models@66;14.2 Governance@68;14.3 Rules for extensions@69;14.4 Examples@69;14.5 Links to other models@72;14.6 Across industries@74
15|books|The specified models|75|Which model lives in which document.
16|infinity|Loops around intent|77|Slow thinking loops above fast control loops.
- 16.1 With real-time loops@79
17|translate|From human language|81|Turn sentences or domain languages into formal intent.
- 17.1 From domain languages@83
18|wrench|Building it|86|Practical points: conflicts and the ideal state.
- 18.1 Intent or implementation?@86;18.2 Find and solve conflicts@87;18.3 The ideal state@88
19|tree-structure|Appendix: RDF and Turtle|89|How facts are written so that machines can read them.
- 19.1 The RDF family@89;19.2 Triples@89;19.3 Names as IRIs@91;19.4 Turtle@91;19.5 Kinds of objects@92;19.6 Short forms@94
20|text-aa|Appendix: terminology|96|Domain model, intent interface, intent object.
21|equals|Appendix: 3GPP mapping|97|Which TM Forum word matches which 3GPP word.
@IG1253A|full|1.0.0|25|The first intent common model, now replaced by TR290
1|key|Before you start|8|Notation and namespaces.
2|target|The intent model|9|Intent, its expectations and their parameters.
- 2.1 The intent class@9;2.2 Basic properties@9;2.3 Expectation and its kinds@9;2.3.1 Delivery@10;2.3.2 Properties@11;2.3.3 Metrics@11;2.3.4 Allocation@12;2.3.5 Coexistence@13;2.3.6 Sharing@14;2.3.7 Connection@15;2.3.8 Reporting@16;2.4 Context@17
3|file-text|The report model|18|The answer has the same shape as the wish.
- 3.2 The report class@18;3.3.1 Which intent it is about@18;3.3.2 Handling status@19;3.3.3 Report number@19;3.3.4 Time@19;3.4 Report per expectation@19
4|code|A full example|21|One intent and its report, line by line.
@IG1253D|full|1.0.0|31|The business card of an intent manager
1|selection|Scopes|10|Which part each manager handles, in each layer.
- 1.1 Governance@13;1.2.1 Business examples@13;1.2.2 Service examples@13;1.2.3 Resource examples@14
2|identification-card|Capability|15|What a manager says about itself.
3|address-book|Registry|16|Managers register; owners search.
- 3.1 Register@17;3.2 Discover@17
A|brackets-curly|Appendix: the profile model|18|Every field of the profile.
- A.1 Background@18;A.2 Notation@18;A.3 Address, scope, role, formats, procedures, models@19;A.4 Classes, instances, properties@21;A.5 Example@26
@TR292|full|3.6.0|15|The front page of the TM Forum Intent Ontology
1|sign-out|Introduction|6|What the ontology is, and what changed in this release.
- 1.1 Revision@7
2|share-network|Principles|8|One core model with extensions, each with its own version.
- 2.1 Model federation@8;2.2 Version numbers@9
3|books|The documents|10|Which document holds which part of the vocabulary.
- 3.1 General documents@10;3.2 Base ontology@10;3.3 Common model@11;3.4 Extension models@11
A|text-aa|Appendix: vocabulary|14|Twelve exact words of the management ontology.
- A.1 BaseOntologyModel@14;A.2 IntentCommonModel@14;A.3 IntentExtensionModel@14;A.4 IntentManager@14;A.5 LCMrole@15;A.6 Handler and handler@15;A.7 Owner and owner@15;A.8 TIOmodel@15
@TR290B|full|3.6.0|28|How an intent report is written
1|key|Notation|7|Prefixes and the models it needs.
2|tree-structure|Structure of a report|9|It mirrors the intent, piece by piece.
3|selection|Scope|13|What a report must, may and need not contain.
4|link|Pointing at the intent|15|How each part of a report names the part of the wish.
5|package|Content|16|Overview of everything a report can carry.
6|check-circle|Basic content|17|Result, reason, time, state and target reports.
- 6.1 Result@17;6.2 Reason@18;6.3.1 Time@18;6.3.2 Number@19;6.3.3 States@19;6.4 Expectation report@20;6.5 Target report@20;6.6 Delivery@21;6.7 Property@22;6.8 Reporting@22;6.9 Conditions@23
7|eye|Observed values|24|The numbers that were really measured.
8|puzzle-piece|Extra content|26|What extension models can add.
- 8.1 Context reports@26;8.2 Information@26

@IG1193|open|1.0.1|0|The 2019 vision that started it all
A|rocket-launch|Motivation and vision|0|Why the industry needs networks that run themselves.|flow:[warning]Complexity > [target]*Vision > [steps]Levels > [path]Roadmap
B|users-three|Ecosystem and business models|0|Who works together, and how money is made.
C|steps|Framework, levels and roadmap|0|The first version of the levels used today.
D|flask|Proofs and testing|0|How ideas are tried together.
@IG1229|open|1.0.0|0|Guiding principles for solutions
A|compass|High-level principles|0|Rules that guide the design of a solution.|hub:[compass]Principles | [blueprint]Design | [wrench]Build | [gauge]Measure
B|users|Context and culture|0|How people and organisations must change.
C|wrench|Practical points|0|Small, concrete advice for building and measuring.
@IG1258|open|1.0.0|0|The glossary of the project
A|text-aa|Shared words|0|One list of terms for all the guides of the project.|hub:[text-aa]Glossary | [target]Intent guides | [blueprint]Architecture guides | [steps]Level guides | [handshake]Business guides
@IG1401|open|6.0|0|The Level 4 blueprint
A|star|High-value scenarios|0|Where Level 4 pays off first.|flow:[star]*Choose a scenario > [gauge]Score today > [wrench]Close the gap > [seal-check]Level 4
B|steps|Levels 3 and 4 in detail|0|What must be true at these levels.
C|factory|Operator scenarios|0|An appendix with more than 20 contributed examples.
@IG1218F|open|2.1.0|0|Methods to carry the framework out
A|briefcase|For leaders|0|Value, generations of the framework, main goals.|vs:[briefcase]Leaders: value; direction | [compass]Programme leads: indicators; target architecture | [wrench]Teams: closed loops; daily steps
B|compass|For programme leads|0|Indicators, evaluation, target architecture and priorities.
C|wrench|For teams|0|How to build closed loops for a chosen scenario.
@IG1339|open|2.5.0|0|Practice guide
A|books|What we know|0|Described on the publisher page. The inside has not been read for this atlas.|hub:[books]IG1339 | [handshake]Business | [steps]Levels
@IG1256|open|3.2.0|0|What does autonomy bring?
A|gauge|Key effectiveness indicators|0|Levels say how autonomous. Indicators say what it brings.|vs:[steps]Level: how autonomous? | [gauge]*Indicator: what did it bring?
B|user|Customer view|0|Effects that customers feel.
C|wrench|Operations view|0|Effects on daily work.
D|handshake|Business view|0|Effects on cost and income.
@GB1059|open|1.1.0|0|The level evaluation tool, ANLET
A|cell-tower|Radio fault questionnaire|0|Fault management in the radio network.|flow:[list-checks]Answer questions > [calculator]*Get a level > [path]Plan the next step
B|hard-drives|Core fault questionnaire|0|Fault management and stability in the core network.
C|chart-line-up|IP quality questionnaire|0|Quality optimisation in the IP network.
D|warning|IP fault questionnaire|0|Fault management in the IP network.
@IG1251A|open|1.0.0|0|Real solutions built on the reference architecture
A|flask|Proofs of concept|0|Trials that use the architecture.|hub:[blueprint]IG1251 | [flask]Trials | [factory]Projects | [puzzle-piece]Other architectures
B|factory|Real projects|0|How operators used the interfaces.
C|puzzle-piece|Other architectures|0|How the frameworks of other groups fit.
@IG1259|open|1.0.0|0|How different groups model intent
A|scales|Compare the approaches|0|What each group chose and how ready it is.|vs:[tree-structure]Ontology: TM Forum | [cube]Information model: 3GPP | [scroll]Concepts: IRTF
B|tree-structure|Next to the ontology way|0|Where the TM Forum choice differs.
@IG1253E|open|1.0.0|0|Intent examples, step by step
A|code|Expressions|0|Real intents for every layer.|flow:[handshake]Business intent > [gear]Service intent > [hard-drives]Resource intent
B|plugs|Exchange by API|0|How TMF921 carries them.
@TMF921|open|5.0|0|The API that carries intent
A|identification-card|Profile|0|What a system must support to conform.|seq:Owner,Handler|Owner>Handler POST intent|Handler>Owner 201 accepted|Handler>Owner report event
B|brackets-curly|Specification|0|Resources: intent, intent report, and event subscriptions.
C|book-open|User guide|0|How to use the calls, with examples.
D|flask|Test kit|0|Checks whether a product follows the rules.
@TR290|open|3.6.0|0|The intent common model
A|target|TR290A: writing an intent|0|Intent, expectations, targets, context.|hub:[target]Common model | [pencil-simple]A: expression | [file-text]B: reporting | [text-aa]V: vocabulary
B|file-text|TR290B: writing a report|0|The mirror of the intent.
V|text-aa|TR290V: vocabulary|0|Every class and property with its meaning.
@TR291|open|3.6.0|0|Extension models
A|calendar-check|A and B: validity|0|When an intent counts, also in time.|hub:[puzzle-piece]Extensions | [calendar-check]Validity | [star]Best proposal | [check-circle]Accept or reject | [timer]Latency | [tree-structure]Families | [sliders]Property context
C|star|C: proposal of best|0|Ask what the best possible result is.
D|check-circle|D: accept or reject|0|Control how a handler may answer.
E|timer|E: compliance latency|0|How long a goal may be missed.
F|tree-structure|F: family relations|0|Which intent came from which.
G|sliders|G: property context|0|Limits that count only in some conditions.
@IG1345|open|1.1.0|0|Generative AI for autonomous networks
A|chat-circle-text|Why generative AI|0|How language models can help operations towards higher levels.|flow:[bell-ringing]Data and alarms > [chat-circle-text]*Language model > [lightbulb]Explanation and plan > [user]Person or agent
B|robot|From chat to agent|0|Helpers that also act.
@IG1395|open|1.1.0|0|Who standardises generative AI?
A|scales|The landscape|0|Work on generative AI in different groups.|hub:[scales]Generative AI | [broadcast]3GPP | [buildings]ETSI | [globe]ITU-T | [handshake]TM Forum
B|robot|Agent frameworks|0|Tools and protocols for building agents.
@IG1373|open|1.0.0|0|Self-healing in practice
A|bandaids|How self-healing works|0|Notice, find the cause, repair, check.|loop:[eye]Detect>[magnifying-glass]Find cause>[wrench]*Repair>[check-circle]Verify@Healthy
B|path|Company connections|0|SD-WAN links that repair themselves.
C|package|Containers|0|Software parts that restart themselves.
D|lightning|Service activation|0|New services switched on without hands.
@IG1251C|plan|planned|0|Functions inside an autonomous domain
A|squares-four|Planned content|0|Cut a domain into functions for automation, intelligence and closed loops.|nest:Reference architecture > Autonomous domain > *Functions
@IG1251D|plan|planned|0|AI agents in the architecture
A|robot|Planned content|0|Where agents belong in the reference architecture.|nest:Reference architecture > Autonomous domain > *Agents
@TR298|plan|planned|0|An addition to the intent ontology
A|books|Planned content|0|Named in the work plan of IG1260.|nest:Intent ontology > *TR298
@TIO 4|plan|planned|0|The next release of the intent ontology
A|books|Planned content|0|Named in the work plan of IG1260.|time:2022 Release 2|2024 Release 3|next Release 4

@ZSM 002|full|1.1.1, August 2019|80|The house plan of zero-touch management
1|sign-out|Scope and references|8|What the text covers, and which documents it builds on.
- 1 Scope@8;2 References@8
3|text-aa|Words|9|Terms and short forms. Most words moved to ZSM 007 later.
- 3.1 Terms@9;3.3 Short forms@10
4|compass|Thirteen principles|12|Rules for the design, from modular parts to simple use.|hub:[compass]13 principles | [puzzle-piece]Modular | [arrows-out]Can grow | [plugs]Open interfaces | [arrows-clockwise]Closed loops | [target]Intent interfaces | [hand-palm]Made for automation
- 4.2.1 Modularity@12;4.2.2 Extensibility@12;4.2.3 Scalability@12;4.2.4 Open interfaces from models@12;4.2.5 Closed loops@13;4.2.6 Stateless functions@13;4.2.7 Resilience@13;4.2.8 Separate concerns@13;4.2.9 Combine services@13;4.2.10 Intent interfaces@13;4.2.11 Hide the inside@13;4.2.12 Simplicity@13;4.2.13 Made for automation@14
5|list-checks|Requirements|14|What the framework must do, and how well.
- 5.2 How well it must work@14;5.3 What it must do@15;5.3.5 Lawful interception@17;5.4 Security@17
6|blueprint|Reference architecture|18|Management domains, one end-to-end domain, and a fabric that joins them.|stack:[path]*End-to-end management domain | [share-network]Integration fabric and data services | [squares-four]Management domains | [hard-drives]Managed resources
- 6.1 Building blocks@18;6.2 The drawing@21;6.3 Integration fabric@22;6.4 Data services@26;6.5 Management domain@29;6.5.2 Data collection@29;6.5.3 Analytics@31;6.5.4 Intelligence@34;6.5.5 Orchestration@36;6.5.6 Control@40;6.6 End-to-end management domain@42
7|arrows-clockwise|Closed loops in operation|52|How the services of the framework form a loop.
- 7.1 Support for closed loops@52
8|lock-key|Security|53|Protect data, privacy and the system itself.
- 8.2 Data security@53;8.3 Privacy@53;8.4 System security@53
A|puzzle-piece|Annex: connecting old systems|55|Adapters, and domains inside domains.
- A.1 Older management systems@55;A.2 Valid ways to deploy@56
B|plugs|Annex: ways to use a service|58|Ask and answer, or subscribe and be told.|vs:[question]Request: ask; get an answer | [bell-ringing]Subscribe: wait; be told
- B.2 Register and discover@58;B.3 Request and response@58;B.4 Publish and subscribe@59
E|flow-arrow|Annex: scenarios|66|A new domain, a new service, and one loop at work.
- E.2 A new domain appears@66;E.3 Deploy a service@67;E.4 A closed loop@68
@ZSM 007|full|2.1.1, April 2023|17|The dictionary of ETSI ZSM
1|sign-out|Scope and references|6|What the text covers, and which documents it builds on.
- 1 Scope@6;2 References@6
3.1|text-aa|Terms|7|About 60 words, from access control to ZSM service.|hub:[text-aa]ZSM words | [squares-four]Management domain | [share-network]Integration fabric | [arrows-clockwise]Self-X words | [shield-check]Trustworthy ML | [handshake]Service levels
- A to F: access control, data governance, end-to-end service@7;H to M: integration fabric, KPI, managed entity, management domain@8;N to S: network function, self-healing, service levels@9;T to Z: trust, vulnerability, ZSM framework@10
3.3|brackets-curly|Abbreviations|11|Short forms used in all ZSM texts.
@ZSM 009|full|009-1 v1.1.1, June 2021|40|Closed loops: how to build, govern and join them
1|sign-out|Scope and references|6|What the text covers, and which documents it builds on.
- 1 Scope@6;2 References@6
3|text-aa|Words|7|Delegation, escalation, managed entity and other loop words.
- 3.1 Terms@7;3.3 Short forms@7
5|list-checks|Requirements|8|What loop automation must offer.
6|sign-out|What loop automation is|10|Goals and limits for each loop.
7|arrows-clockwise|Loops in the framework|10|Four stages around the managed things, plus knowledge.|loop:[eye]Monitoring>[magnifying-glass]Analysis>[scales]Decision>[wrench]Execution@Knowledge
- 7.2 The stages@11;7.2.2 How data and control flow@13;7.3 Where loops are deployed@15;7.4 Types of loops@17
8|sliders|Govern and coordinate|18|Set goals, start, pause, and stop loops from working against each other.|vs:[sliders]Governance: goals; start and stop; life cycle | [handshake]Coordination: before acting; after acting; hierarchy or peers
- 8.1.2 Ways to govern a loop@18;8.1.3 Life of a loop@19;8.1.4 Models of a loop@21;8.1.5 Contact with the outside@25;8.2.2 How loops relate@27;8.2.3 Parent and child loops@28;8.2.4 Loops side by side@28;8.2.5 Coordination services@28
9|plugs|Management services|32|The services that make this possible.
- 9.2.2 Governance service@32;9.2.3 Reporting service@33;9.2.4 Execution service@33;9.2.5 Usage statistics@34;9.3.2 Coordinate before acting@34;9.3.3 Coordinate after acting@35
A|pause|Annex: pause points|36|Places where a person can stop the loop and check.
@ZSM 011|full|2.1.1, September 2024|63|Intent inside the ZSM framework
1|sign-out|Scope and references|7|What the text covers, and which documents it builds on.
- 1 Scope@7;2 References@7
3|text-aa|Words|8|Intent, intent owner, intent handler, negotiation, utility.
- 3.1 Terms@8;3.3 Short forms@9
4|target|What intent means|9|Definition, principles and trust, with two use cases.
- 4.2 Definition and principles@10;4.2.3 Trust@11;4.3.2 Use case: cars@13;4.3.3 Use case: private lines to the cloud@15
5|robot|Intent at work|17|The intent management entity, its life cycle, its interface and its conflicts.|flow:[eye]Detect a need > [magnifying-glass]Investigate > [pencil-simple]*Define > [paper-plane-tilt]Distribute > [arrows-clockwise]Operate
- 5.1 Intent management entity@17;5.2 Match with closed loops@21;5.3 Between domains@23;5.4 Joining models@24;5.5 Life cycle@30;5.5.3 States@31;5.6 The interface@33;5.6.4 Registry@39;5.7 Conflicts@40;5.8 Translation@42;5.9 Deployment@43
6|path|Next steps|44|Open problems and future work.
B|cube|Annexes A and B: examples and model|46|Example intents and a declarative model.
C|flask|Annex C: testing|52|How to test networks led by intent.
E|scales|Annex E: who else works on intent|56|TM Forum, 3GPP, IRTF, NFV and F5G side by side.
- E.1 TM Forum@56;E.2 3GPP SA5@57;E.3 IRTF@58;E.4 ETSI NFV@59;E.5 ETSI F5G@60
@ZSM 012|full|1.1.1, December 2022|42|AI for zero-touch management
1|sign-out|Scope and references|7|What the text covers, and which documents it builds on.
- 1 Scope@7;2 References@7
3|text-aa|Words|8|Trustworthy, explainable, fair and robust machine learning.
- 3.1 Terms@8;3.3 Short forms@9
4|brain|Five enabling areas|9|What AI needs before it can work in a network.|hub:[brain]AI in ZSM | [play]Execution | [database]Data | [chats-circle]Between AIs | [wrench]Action | [scales]Governance
- 4.2 Execution@10;4.3 Data@12;4.4 Between AIs@13;4.5 Action@15;4.6 Governance@15;4.7 Common ML services@18
A|flask|Annex A: scenarios|22|Six worked cases.
- A.1 Trustworthy ML@22;A.2 Decentralised ML@25;A.3 Validation before and after use@27;A.4 Unusual behaviour@28;A.5 Models that cooperate@30;A.6 Federated learning@31
B|text-aa|Annex B and C: words and mapping|33|Terms, and how earlier scenarios use AI.
@ZSM 018|full|1.1.1, December 2024|20|Digital twins of networks
1|sign-out|Scope and references|5|What the text covers, and which documents it builds on.
- 1 Scope@5;2 References@5
3|text-aa|Words|6|Digital twin, network digital twin, physical twin.
- 3.1 Terms@6;3.3 Short forms@6
4|cube-transparent|Concept and principles|6|A virtual copy that follows the real network.|flow:[hard-drives]Physical twin > [database]Data > [cube-transparent]*Digital twin > [lightbulb]Answer
- 4.1 Concept@6;4.2 Principles@7
5|flask|Use cases|8|What a twin can do for operations.
- 5.2 Predict risk for slices@8;5.3 Show the network@9;5.4 Make synthetic data@10;5.5 Study old incidents@11;5.6 Move data between twins@11;5.7 Place cloud work@12
6|list-checks|Requirements|12|What a network twin must offer.
7|blueprint|Place in the framework|13|The twin uses and offers management services.
8|plugs|Services for twins|15|Manage a twin, and check whether a question can be answered.
- 8.1 Twin management@15;8.2 Feasibility check@15
@ZSM 027–031|full|five reports, v1.1.1, November 2026|87|Agents and large models in zero-touch management
027|megaphone|Agent that offers abilities|1|It knows the consumers and tells them what the network can do for them.|flow:[hard-drives]Network ability > [robot]*Exposure agent > [user]Right consumer
- 4 Overview@6;5.1 Offer network abilities@6;5.2 Offer management abilities@7;6.1 Functional architecture@8;6.2 Subscriptions@9;6.3 Register abilities@10;6.4 Know the consumer@10;6.5 Update abilities@10
028|arrows-clockwise|Running large models|1|The life of a model in a live network, from first check to retirement.|flow:[tray-arrow-down]Onboard > [play]Deploy > [eye]*Assure > [arrow-counter-clockwise]Update or roll back > [archive]Retire
- 4 Overview@6;5.2 Onboarding@9;5.3 Deployment and activation@10;5.4 Assurance while running@12;5.5 Update, rollback, retirement@14;6 States of a model@15;7 Requirements@18
029|database|Data management agent|1|It turns a wish for data into a workflow that finds, collects and delivers it.|flow:[target]Data wish > [magnifying-glass]Discover > [tray-arrow-down]*Collect > [shield-check]Protect > [package]Deliver
- 4.2 The concept@6;4.4 Roles@8;4.5 Functional blocks@9;5.1 Discovery@11;5.2 Authentication@12;5.3 Collection@12;5.4 Keep and delete@13;5.5 Workflow@13;6 Process@14;7 Data for twins and business@16
030|robot|Agent for end-to-end optimisation|1|An agent that sees, thinks, acts and remembers across the whole network.|loop:[eye]Perceive>[magnifying-glass]Analyse and decide>[wrench]Execute>[check-circle]Check@Memory
- 5.2 Functional architecture@6;5.3 Perception@8;5.4 Analysis and decision@8;5.5 Execution@10;5.6 Knowledge@10;5.7 Models@11;5.8 Short and long memory@11;5.9 People and other agents@11;5.10 Conflicts of actions@12;6 Scenarios@12
031|exam|Testing agents|1|How to judge an agent fairly.|hub:[exam]Evaluation | [wrench]Function | [gauge]Performance | [lock-key]Security
- 5 Goals@6;6.1 Function@7;6.2 Performance@9;6.3 Security@9;7.1 Process@10;7.2 Methods: automated, human, combined@11;8 A model as judge@13
@ENI 005|full|4.1.1, January 2026|261|An AI system that sits beside a network and helps it
1|sign-out|Scope and references|14|What the text covers, and which documents it builds on.
- 1 Scope@14;2 References@14
3|text-aa|Words|18|The longest word list of all: over 200 terms from agent to transpiler.
- 3.1 Terms@18;3.3 Abbreviations@32
4|robot|Overview|35|The ENI System helps an Assisted System. Three classes of partners.|flow:[hard-drives]Assisted system > [plugs]API broker > [brain]*ENI system > [chat-circle-text]Recommendation or command
- 4.2 Why ENI@35;4.3 Benefits@36;4.4 The idea and three classes@37;4.5 Functional architecture@47
5|list-checks|Requirements|55|What the system must do, in ten groups.
- 5.2 Operation@55;5.3 Modes: advice or command@56;5.4 Quality@57;5.5 Reference points@57;5.6 Knowledge@59;5.7 Control loops@60;5.8 Functional blocks@61;5.9 Models and training@63;5.10 APIs@64;5.11 Large language models@65
6|brain|The architecture|66|Blocks that take in, understand, plan and give out.|flow:[tray-arrow-down]Input > [database]Knowledge > [eye]Context > [brain]*Cognition > [compass]Situation > [scroll]Policy > [tray-arrow-up]Output
- 6.2 Design principles@66;6.3 The functional blocks@79;6.4 API broker@174;6.5 Talk between blocks@176;6.6 Security@180
7|plugs|Reference points|181|Named connections outside and inside.
- 7.2 External points@181;7.3 Definitions@185;7.4 Protocols@192;7.5 APIs@193;7.6 Internal points@206;7.7 Definitions@210;7.8 Protocols@214
8|brackets-curly|API design|214|How the APIs are made, and what they offer.
- 8.2 Goals@215;8.3 Method@216;8.4 Functions@220
9|puzzle-piece|Next to other architectures|250|How ENI works with other systems, such as NFV.
- 9.2 General way@250;9.3 With standards bodies@251;9.4 With NFV MANO@252
10|path|Future study|255|Open questions, and the phases of ENI in the annexes.
- 10.1 Open issues@255;10.2 Later work@255;A Other groups@257;B Phases of ENI@259
@ENI 059|plan|planned|0|How AI agents will talk in a mobile network
A|robot|Planned content|0|Interfaces for AI agents. A work item, so there is nothing to read yet.|nest:ENI system > AI agents > *Interfaces between them

@TS 28.100|full|19.0.0 (Release 19)|35|Levels for mobile networks
1|sign-out|Scope and references|8|What the text covers, and which documents it builds on.
- 1 Scope@8;2 References@8
3|text-aa|Words|8|Autonomous network, deployment, maintenance, optimisation.
- 3.1 Terms@8;3.3 Short forms@9
4|compass|Concepts|9|Levels depend on scenario, scope and workflow.|hub:[steps]Level | [wrench]Which scenario? | [selection]Which scope? | [flow-arrow]Which tasks?
- 4.1 Autonomous network@9;4.2 Level@9;4.3.2 Scenarios@10;4.3.3 Management scope@10;4.3.4 Workflow@10
5|steps|Framework for levels|11|Level 0 to 5: who does each group of tasks, people or system?|steps:0 Manual | 1 Assisted | 2 Preliminary | 3 Intermediate | *4 Advanced | 5 Full
6|list-checks|Use cases|13|Deployment, faults, coverage and throughput.
- 6.2 Set up a radio site@13;6.3 Faults@13;6.4.1 Radio coverage@13;6.4.2 User throughput@13
7|table|Levels in detail|14|Tasks A, B, C and so on, with a level for each.|flow:[target]Intent handling > [eye]Awareness > [magnifying-glass]Analysis > [scales]Decision > [wrench]Execution
- 7.1 Optimisation@14;7.2 Radio deployment@18;7.3 Fault management@21
A|flask|Annex: examples|27|Coverage and throughput worked out.
- A.1 Radio coverage@27;A.2 User throughput@30
@TS 28.312|full|19.5.0 (Release 19)|156|Intent for mobile networks
1|sign-out|Scope and references|11|What the text covers, and which documents it builds on.
- 1 Scope@11;2 References@11
3|text-aa|Words|12|Intent and intent handling function.
- 3.1 Terms@12;3.3 Short forms@12
4|target|Concepts|12|What intent is, who uses it, and how it differs from rules and policies.|steps:Rule: exact steps | Policy: if this, then that | *Intent: only the goal
- 4.1.1 Intent@12;4.1.2 By user: customer, provider, operator@13;4.1.3 By need@14;4.2.1 Management by intent@14;4.2.2 The management service@15;4.2.3 Translation@16;4.3 Closed loop@16;4.4 Rule, policy, intent@17;4.5 Expectation, target, object, context@17;4.6 Negotiation@19;4.7 States@20
5|list-checks|Use cases and requirements|21|Nine kinds of wishes, and the general rules.
- 5.1.1 Radio network@21;5.1.2 Radio service@22;5.1.3 Edge service@22;5.1.4 Coverage@23;5.1.5 Radio performance@24;5.1.6 End-to-end optimisation@25;5.1.7 Save energy@25;5.1.8 5G core@26;5.1.9 Maintenance@27;5.3.1 What can you handle?@28;5.3.2 Reports@30;5.3.3 Feasibility check@33;5.3.4 Conflicts@34;5.3.5 Exploration@35;5.3.8 Utility function@37;5.3.9 Negotiation@39
6|cube|The model and procedures|44|Operations, information model, and the calls step by step.|seq:MnS consumer,MnS producer|MnS consumer>MnS producer create intent|MnS producer>MnS consumer accepted|MnS producer>MnS consumer intent report
- 6.1 Operations@44;6.2.1 The general model@45;6.2.2 Models per scenario@82;6.3.2 Create@103;6.3.3 Change@106;6.3.4 Delete@107;6.3.5 Query@107;6.3.6 Solve a conflict@108;6.3.7 Reports@109;6.3.8 Exploration@109;6.3.9 Negotiation@110
7|brackets-curly|The API|112|The same as web calls.
- 7.1 REST over HTTP@112
B|arrows-clockwise|Annex B: life cycle|127|The life of an intent.
C|equals|Annex C: match with TM Forum|128|Which word matches which.|table:3GPP, TM Forum | IntentExpectation, Expectation | expectationTargets, propertyParams | expectationObject, target
D|code|Annex D: examples in YAML|130|Fourteen example files.
F|blueprint|Annexes E to H: extra help|142|Procedures, deployment and utility functions.
@TS 28.567|full|19.3.0 (Release 19)|95|Closed control loops for mobile networks
1|sign-out|Scope and references|11|What the text covers, and which documents it builds on.
- 1 Scope@11;2 References@11
3|text-aa|Words|11|Closed control loop, and related words.
- 3.1 Terms@11;3.3 Short forms@12
4|arrows-clockwise|Concepts|12|Four steps, the facts that describe a loop, and conflicts.|loop:[eye]Monitor>[magnifying-glass]Analyse>[scales]Decide>[wrench]Execute@Managed things
- 4.1 What a loop is@12;4.2 Its steps@12;4.3 Its facts: goals, actions, scope@13;4.4 Purposes@14;4.5 Ways to build it@15;4.6 Conflicts@15
5|wrench|Abilities|16|Build, watch, use, calm and escalate loops.|hub:[arrows-clockwise]Loop | [puzzle-piece]Compose | [gauge]Measure | [play]Use | [scales]Solve conflicts | [megaphone]Escalate
- 5.1 Build loops on the fly@16;5.2 Measure loops@19;5.3 Usage scenarios@21;5.4 Conflicts and coordination@23;5.5 Hand a decision upwards@32
6|cube|The model|33|Classes for loop, scope, report, trigger and conflicts.
- 6.2 Class diagram@33;6.3.1 ClosedControlLoop@35;6.3.2 CCLScope@36;6.3.3 CCLReport@37;6.3.4 CCLTrigger@37;6.3.7 FaultManagement@39;6.3.17 The conflict types@45;6.4 Attributes@50
7|flow-arrow|Procedures|60|Eleven procedures, most about avoiding and solving conflicts.|vs:[selection]Scope conflict: same area | [timer]Trigger conflict: same moment | [wrench]Action conflict: opposite actions | [gauge]Metric conflict: opposite goals
- 7.1 Start a loop on a condition@60;7.2 Compose a loop@61;7.3 Measure it@62;7.4 Escalate@64;7.5 Judge the impact@65;7.6 Scope conflicts@67;7.7 Trigger conflicts@69;7.8 Actions at the same time@71;7.9 Actions one after the other@73;7.10 Metric conflicts@75;7.11 Learn from old loops@79
8|gauge|Performance of loops|80|Broken goals, time to fix, number of conflicts.
9|brackets-curly|The API|81|The same as web calls.
@TS 28.104|full|19.3.0 (Release 19)|137|Management data analytics: the thinking step
1|sign-out|Scope and references|14|What the text covers, and which documents it builds on.
- 1 Scope@14;2 References@14
3|text-aa|Words|15|Management data analytics and its abilities.
- 3.1 Terms@15;3.3 Short forms@16
4|sign-out|Overview|16|What management data analytics is.
5|chart-line-up|The service|16|Data in, analysis, report out.|flow:[database]Measurements and alarms > [brain]*Analytics > [file-text]Report > [scales]Decision
- 5.1 Framework@16;5.2 With core and radio@17;5.3 Several analytics together@19;5.4 Network context@20;5.5 Old data@21;5.6 AI and ML@21
6|arrows-clockwise|Its place in the loop|21|It is the analysis step.
- 6.1 In the loop@21;6.2 For service quality@22;6.3 Across domains@22
7|list-checks|What it can analyse|25|Coverage, slices, faults, energy, mobility and more.
- 7.2 The abilities@25;7.3 The service@48
8|table|Data in and out|51|The exact data for each ability.
- 8.2 About analytics@51;8.3 Common output@51;8.4 Per ability@52;8.5 Data types@89
9|cube|The model|111|Classes, attributes and events.
11|flow-arrow|Workflows and API|124|Request, report, and web calls.
- 10.1 Service parts@124;11.1 Request and report@126;12.1 REST over HTTP@129
@TS 28.105|full|19.6.0 (Release 19)|133|Managing AI and machine learning
1|sign-out|Scope and references|14|What the text covers, and which documents it builds on.
- 1 Scope@14;2 References@14
3|text-aa|Words|15|Model, training, testing, inference, fine-tuning, federated learning.
- 3.1 Terms@15;3.3 Short forms@16
4|brain|Concepts|17|Where AI is managed: radio, core and analytics.
- 4.2 In radio@18;4.3 In the 5G core@18;4.4 In analytics@18
4a|arrows-clockwise|Life of a model|18|Train, test, try, deploy, use.|flow:[barbell]Train > [exam]Test > [flask]Try out > [play]Deploy > [lightning]*Inference
- 4a.0 Life cycle@18;4a.1 Training service@19;4a.2 Where functions sit@20
6|list-checks|Use cases|23|What can be managed in each phase.
- 6.1 Abilities@23;6.2b Training@24;6.2c Testing@41;6.3 Trying out@43;6.4 Deployment@44;6.5 Inference@45
7|cube|The model|54|Classes for training, testing, deployment and inference.
- 7.2a Common model@55;7.3a Per phase@58;7.4 Data types@79;7.5 Attributes@93
8|brackets-curly|Operations and API|113|Managing it with web calls.
@Release 21|plan|planned|0|The first 6G release of 3GPP
A|cell-tower|Planned content|0|First normative 6G work. Functions are planned to be frozen in December 2028.|time:2024 Release 18|2025 Release 19|2027 Release 20|2028 Release 21

@RFC 7575|full|final, June 2015|16|Autonomic networking: words and goals
1|sign-out|Introduction|3|Close the loops inside the nodes, not outside.
2|text-aa|Definitions|4|Autonomic, automatic, intent, autonomic domain, node and network.|vs:[list-numbers]Automatic: follows written steps | [heartbeat]*Autonomic: manages itself from goals
3|compass|Design goals|5|Ten goals for a network that manages itself.|hub:[heartbeat]Autonomic | [gear]Self-management | [handshake]Next to old ways | [lock-key]Secure by default | [share-network]Distributed | [cube]Abstract | [file-text]Reports
- 3.1 Self-management@5;3.2 Next to traditional management@6;3.3 Secure by default@7;3.4 Distributed@8;3.5 Simple interface upwards@8;3.6 Abstraction@8;3.7 Reporting@9;3.8 One shared infrastructure@9;3.9 For every function and layer@10;3.10 For the full life@10
4|prohibit|What it does not want|11|It does not remove people, emergency repairs or central control.
- 4.1 Remove people@11;4.2 Remove emergency repairs@11;4.3 Remove central control@11
5|blueprint|Reference model|12|Agents on top of a shared infrastructure.
6|lock-key|Security|13|What to protect.
@RFC 8993|full|final, May 2021|26|The reference model for autonomic networking
1|sign-out|Introduction|0|Who should read it, and why it exists.
2|globe|Network view|0|Autonomic nodes joined by one shared infrastructure.|stack:[robot]Autonomic functions | [share-network]*Autonomic Networking Infrastructure | [arrows-split]Basic system and hardware
3|arrows-split|One autonomic element|0|Agents, a list of neighbours and three states.|flow:[package]Factory default > [identification-card]Enrolled > [seal-check]*In the control plane
- 3.1 Architecture;3.2 Neighbour table;3.3 The three states
4|share-network|Shared infrastructure|0|Names, addresses, discovery, signalling and a protected control plane.
- 4.1 Names;4.2 Addresses;4.3 Discovery;4.4 Signalling;4.5 Routing;4.6 Autonomic control plane;4.7 Spreading information
5|lock-key|Trust|0|Certificates decide who belongs.
- 5.1 Key infrastructure;5.2 Domain certificate;5.3 The maker's authority, MASA;5.4 Subdomains;5.5 Across domains
6|robot|Autonomic service agents|0|The small programs that do the work.
- 6.1 What an agent is;6.2 Its life;6.3 Agents of the infrastructure
7|sliders|Management|0|Intent, reports and loops to the control room.
- 7.1 Partly autonomic networks;7.2 Intent;7.3 Reports;7.4 Feedback to the control room;7.5 Control loops;7.6 APIs;7.7 Data model
8|scales|Coordination|0|When two functions want opposite things.
- 8.1 The problem;8.2 The block that solves it
9|shield-check|Security|0|Attacks from outside and inside.
@RFC 9315|full|final, October 2022|23|Intent-based networking: ideas and definitions
1|sign-out|Introduction|0|Why networks should be managed by goals.
2|text-aa|Definitions|0|Intent, intent-based network and system, policy, service model.
3|scales|Three neighbours|0|Service model, policy and intent are not the same.|vs:[cube]Service model: what a service is | [scroll]Policy: rules, if and then | [target]*Intent: goals and outcomes
- 3.1 Intent and its management;3.2.1 Service models;3.2.2 Policy;3.2.3 How they differ
4|compass|Principles|0|One source of truth, supervised freedom, learning, showing abilities, outcomes.|hub:[target]Intent-based | [database]One truth | [chats-circle]One touch, many talks | [user-gear]Freedom with supervision | [brain]Learning | [identification-card]Shown abilities | [seal-check]Outcomes
5|gear|Functions|0|Two halves: make it true, and keep it true.|vs:[paper-plane-tilt]Fulfilment: take in; translate; orchestrate | [eye]Assurance: watch; judge; correct; report
- 5.1 Fulfilment;5.1.1 Take in the intent;5.1.2 Translate it;5.1.3 Orchestrate;5.2 Assurance;5.2.1 Watch;5.2.2 Judge;5.2.3 Correct;5.2.4 Report
6|arrows-clockwise|Life cycle|0|An outer loop with people, an inner loop without.
9|lock-key|Security|0|Who may give an intent?
@RFC 9316|full|final, October 2022|39|How to sort intents
1|sign-out|Introduction|0|Why intents must be sorted.
3|text-aa|Definitions|0|Intent, intent user and other base words.
4|list-checks|What an intent needs|0|What it is, who uses it and what they gain.
- 4.1 What is intent?;4.2 Solutions and users;4.3 Benefits;4.4 Types to support
5|squares-four|Features to sort by|0|User, scope, network part, abstraction, life cycle.|hub:[target]Intent | [user]User type | [selection]Scope | [globe]Network part | [stack]Abstraction | [arrows-clockwise]Life cycle
- 5.1 Hiding the how;5.2 Types of users;5.3 Scope;5.4 Network scope;5.5 Abstraction;5.6 Life cycle;5.7 Levels like in cars
6|table|The classification|0|The same method for three worlds.|vs:[cell-tower]Carrier | [hard-drives]Data centre | [buildings]Enterprise
- 6.1 Method;6.2 The tree of types;6.3 Carrier;6.4 Data centre;6.5 Enterprise
8|lock-key|Security|0|Risks when goals are open to many users.
@agentproto|plan|working group, October 2026|0|New IETF work on agent communication
A|chats-circle|Planned content|0|Protocols that let agents talk over the internet. The group has just started.|nest:IETF > *Agent communication

@Y.3172|full|06/2019|34|Machine learning inside networks
1|sign-out|Scope and references|7|What the text covers, and which documents it builds on.
- 1 Scope@7;2 References@7
3|text-aa|Definitions|7|Pipeline, sandbox, orchestrator, overlay and underlay.
- 3.1 Words from elsewhere@7;3.2 New words@7;4 Short forms@8;5 Conventions@9;6 Introduction@10
7|list-checks|Requirements|11|What the network must offer to machine learning.
- 7.1 Join data from many places@11;7.2 Deploy models@13;7.3 Interfaces@15;7.4 Describe it, do not program it@16;7.5 Manage the ML functions@18
8|blueprint|Architecture|19|Three parts: management, pipeline, sandbox.|flow:[hard-drives]Source > [tray-arrow-down]Collector > [funnel]Preprocessor > [brain]*Model > [scroll]Policy > [share-network]Distributor > [wrench]Sink
- 8.1 The parts@20;8.2 The drawing@22;8.3 How to realise it@25
9|lock-key|Security|25|What to protect.
A|flask|Appendices: real networks|26|The same drawing on 5G and other networks.
@Y.3173|full|02/2020|34|Intelligence levels of networks
1|sign-out|Scope and references|7|What the text covers, and which documents it builds on.
- 1 Scope@7;2 References@7
3|text-aa|Definitions|7|Network intelligence level and related words.
- 3.1 Words from elsewhere@7;3.2 New words@7;4 Short forms@8;5 Conventions@8
6|question|Why measure intelligence|9|Problems in operations, and why levels help.
- 6.1 Challenges@9;6.2 Why it matters@10
7|steps|The method|10|Five dimensions, three answers, six levels.|hub:[steps]Level | [target]Demand mapping | [tray-arrow-down]Data collection | [magnifying-glass]Analysis | [scales]Decision | [wrench]Action
- 7.1 Five dimensions@10;7.2 The basic method@12;7.3 Requirements@13
8|blueprint|Architecture|14|Who collects the facts and gives the score.
- 8.1 Requirements@14;8.2 Framework@14;8.3 Main scenarios@15
I|scales|Appendix I: other levels|18|Cars, GSMA, TM Forum and ENI side by side.
- I.1 Cars, SAE@18;I.2 GSMA@20;I.3 TM Forum@21;I.4 ETSI ENI@21
II|flask|Appendix II: worked examples|23|Five network jobs with their scores.
- II.1 Radio coverage@23;II.2 Moving to new equipment@25;II.3 Root cause and repair@26;II.4 Resources@27;II.5 Service for utilities@29
@Y.3061|full|12/2023|52|Networks that create their own controllers
1|sign-out|Scope and references|7|What the text covers, and which documents it builds on.
- 1 Scope@7;2 References@7
3|text-aa|Definitions|7|Controller, autonomy engine, sandbox, knowledge base and more.
- 3.1 Words from elsewhere@7;3.2 New words@8;4 Short forms@9;5 Conventions@10
6|sign-out|Introduction|10|Why fixed controllers grow old.
7|list-checks|Requirements|12|Evolve, experiment, adapt, know, orchestrate.
- 7.1 Evolution@12;7.2 Experiments while running@16;7.3 Adaptation@18;7.4 Knowledge@22;7.5 Orchestration@24
8|dna|Architecture|26|An engine that invents, a sandbox that tests, a part that installs.|flow:[dna]Evolve > [flask]*Experiment > [puzzle-piece]Adapt > [cell-tower]Live network
- 8.1 The framework@26;8.2 The controller@27;8.3.1 Autonomy engine@28;8.3.2 Adaptation@32;8.3.3 Knowledge base@36;8.3.4 Orchestrator@37;8.3.5 Underlay network@37
9|flow-arrow|Sequences|37|The three processes, call by call.
- 9.1 Evolution@37;9.2 Experiments@38;9.3 Adaptation@40
I|flask|Appendices|43|An example, use on itself, and outside functions.
@Y.3063|full|12/2025|26|What does autonomy really bring?
1|sign-out|Scope and references|7|What the text covers, and which documents it builds on.
- 1 Scope@7;2 References@7
3|text-aa|Definitions|7|IMT-2020 and words about measuring.
- 3.1 Words from elsewhere@7;3.2 New words@7;4 Short forms@7;5 Conventions@8
6|sign-out|Why measure effects|8|A level says how. Effects say how good.
7|blueprint|Framework|9|Goals, indicators, method, summing up, measuring.|flow:[target]Business goal > [gauge]Indicator > [calculator]*Value method > [plus]Sum up > [ruler]Measure
8|list-checks|Requirements|10|The five parts in detail.
- 8.2 Business goals@11;8.3.1 End-to-end outcomes@11;8.3.2 Domain metrics@13;8.4 Value method@14;8.5 Summing up@15;8.6 Measuring@16
A|calculator|Annex A: formulas|17|Nineteen indicators, each with a formula.
- A.2 Delivery time@17;A.3 Quality and repair@17;A.4 Deployment time@18;A.5 Automation ratio@18;A.6 Energy@18;A.7 Use of resources@18
I|flask|Appendices: examples|19|A worked value example and four real cases.
- I Value example@19;II.2 Home broadband@20;II.3 Broken cell@21;II.4 Energy saving@21;II.5 Many agents together@22

@Non-RT RIC|open|series|0|The slow, smart controller of the radio network
A|clock|Slow loop|0|Loops slower than one second. They guide, they do not steer each phone.|stack:[clock]*Non-RT RIC: over 1 second | [timer]Near-RT RIC: 10 ms to 1 second | [lightning]Radio unit software: under 10 ms
B|squares-four|rApps|0|Apps that run in it, for example to save energy.
C|scroll|A1 interface|0|Sends policies and information down to the near-RT RIC.
D|gear|O1 interface|0|Settings, alarms and measurements of the radio parts.
E|plugs|R1 interface|0|Connects rApps to the platform.
@A2A-T|open|June 2026|0|Agents of different makers work together
A|identification-card|Agent card|0|An agent says who it is and what it can do. From the public A2A 1.0.0 text, on which the telecom version builds.|seq:Client agent,Remote agent|Client agent>Remote agent read agent card|Client agent>Remote agent send message|Remote agent>Client agent task state|Remote agent>Client agent artifact
B|list-checks|Task|0|One piece of work with a state, such as working or completed.
C|chat-circle-text|Message and part|0|What the agents say to each other.
D|package|Artifact|0|The result that is handed over.
E|plugs|Bindings|0|The same meaning over JSON-RPC, gRPC or HTTP.
F|lock-key|Security|0|How agents prove who they are.
@CAMARA|open|since 2022|0|Network abilities as simple APIs
A|plugs|The APIs|0|Quality on demand, device location, number checks and many more.|flow:[device-mobile]App > [plugs]*CAMARA API > [buildings]Operator > [cell-tower]Network
B|book-open|Design guide|0|All APIs look alike, so developers learn once.
C|bell-ringing|Event guide|0|How an app is told when something changes.
D|text-aa|Glossary|0|Device, API producer, API consumer and other shared words.
`;
const clean = s => (s || '').trim(), page = t => { const m = /^(.*?)@(\d+)$/.exec(t); return m ? [m[1].trim(), +m[2]] : [t.trim(), 0]; };
export const TREES = {};
let doc = null, br = null;
for (const l of RAW.split('\n')) {
  if (!l.trim()) continue;
  if (l[0] === '@') { const [id, kind, ver, pages, line] = l.slice(1).split('|').map(clean); doc = TREES[id] = { id, kind, ver, pages: +pages, line, b: [] }; continue; }
  if (l.startsWith('- ')) { br.l = l.slice(2).split(';').map(x => { const [t, p] = page(x), m = /^((?:[A-Z]|[IVX]+|\d+)[\da-z]*(?:\.[\da-z]+)*) (.+)$/.exec(t); return m && !/^[A-Z] to /.test(t) ? { n: m[1], t: m[2], p } : { n: '', t, p }; }); continue; }
  const [n, i, t, p, x, ...g] = l.split('|'); br = { n: clean(n), i: clean(i), t: clean(t), p: +p, x: clean(x), g: clean(g.join('|')), l: [] }; doc.b.push(br);
}
// Where each clause ends: at the next one, or at the end of the document.
for (const d of Object.values(TREES)) d.b.forEach((b, i) => { b.to = b.p ? Math.max(b.p, d.b[i + 1]?.p > 1 ? d.b[i + 1].p : d.pages) : 0; });
