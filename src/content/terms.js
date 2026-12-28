// The words of all standards bodies that are not among the 229 ideas. Meanings are our own short wording, never the original text.
// #body    id|Word|other names|icon|what it is|what it is not|document and clause; ...|neighbours
const RAW = String.raw`
#gpp
gnb|gNB|base station,5G base station,NG-RAN|cell-tower|The 5G base station. It talks to phones by radio and to the core by fibre.|It is not one box. It can be split into RU, DU and CU.|3GPP TS 38.300|ran,ru,du,cu
ru|Radio unit|RU,O-RU|broadcast|The part near the antenna. It turns bits into radio waves.|It does not decide who gets which radio time. The DU does.|O-RAN architecture|gnb,du,fronthaul
du|Distributed unit|DU,O-DU|cpu|The part that plans radio time for each phone, a thousand times per second.|It is not the core. It sits close to the antennas.|3GPP TS 38.401|gnb,ru,cu
cu|Centralised unit|CU,O-CU|hard-drives|The part that handles connections for many DUs at once.|It does not touch radio waves.|3GPP TS 38.401|gnb,du
ue|User equipment|UE,UEs|device-mobile|Any device with a SIM: a phone, a car, a meter.|It is not the person. One person can have many.|3GPP TR 21.905|gnb,ran
amf|AMF|access and mobility function|identification-card|The first function in the 5G core that your phone talks to. It checks who you are and follows where you go.|It never sees your data traffic.|3GPP TS 23.501|core,smf,upf
smf|SMF|session management function|link|Opens, changes and closes your data connection.|It does not carry the data. The UPF does.|3GPP TS 23.501; Y.3172 3|core,upf,amf
upf|UPF|user plane function|arrows-split|The gate all your data passes through, on the way to the internet.|It does not decide the rules. It follows them.|3GPP TS 23.501|core,smf,transport
pcf|PCF|policy control function|scroll|Tells the core which rules count for which customer.|It is not an intent handler. It gives rules, not goals.|3GPP TS 23.501|core,smf,not-policy
nwdaf|NWDAF|network data analytics function|chart-line-up|The analyst inside the 5G core. It predicts load, movement and strange behaviour.|It looks at the core. MDA looks at the whole managed network.|TS 28.104 5.1|core,mda,analysis
nssai|Slice name|S-NSSAI,NSSAI|hash|The number that says which slice a connection belongs to.|It is not the slice itself, only its label.|3GPP TS 23.501|slice
network-function|Network function|NF,NFs|cube|One job of the network with a clear border, such as routing or checking identity.|It is not always a box. Today it is mostly software.|ZSM 007 3.1; Y.3172 3.1.1|amf,upf,vnf
vnf|Virtual network function|VNF,CNF,VNFs|cube-transparent|A network function that runs as software on normal servers.|It is not a simulation. It carries real traffic.|ZSM 007 3.1|network-function,pnf,mano
pnf|Physical network function|PNF,PNFs|hard-drives|A network function in its own hardware box.|It is not out of date. Radio units will stay physical.|ZSM 007 3.1|network-function,vnf
mns|Management service|MnS,management services|plugs|One ability to manage something, offered over an open interface.|It is not a service for customers.|TS 28.312 4.2.2; ZSM 007 3.1|mns-producer,mns-consumer,exposure
mns-producer|MnS producer||tray-arrow-up|The system that offers a management service and does the work.|For intent, it plays the role that others call handler.|TS 28.312 4.2.2|mns,intent-handler
mns-consumer|MnS consumer||tray-arrow-down|The system that uses a management service.|For intent, it plays the role that others call owner.|TS 28.312 4.2.2|mns,intent-owner
moi|Managed object|MOI,managed object instance|cube|The record of one real thing in a management system, such as one cell.|It is not the thing itself, only its description.|TS 28.312 6.2|nrm,managed-entity
nrm|Network resource model|NRM|tree-structure|The shared list of which objects a mobile network has, and which settings each one has.|It holds no measurements.|TS 28.567 6; TS 28.105 7|moi,information-model
intent-csc|Customer intent|Intent-CSC|user|A wish from a customer to the service provider.|It says nothing about slices or cells.|TS 28.312 4.1.2|intent,intent-csp,intent-nop
intent-csp|Provider intent|Intent-CSP|handshake|A wish from the service provider to the network operator.|It is not a contract with a customer.|TS 28.312 4.1.2|intent-csc,intent-nop
intent-nop|Operator intent|Intent-NOP|cell-tower|A wish from the network operator to the equipment, for example better coverage.|It is not a command to one device.|TS 28.312 4.1.2|intent-csp,intent
expectation-object|Expectation object|expectationObject|package|The thing an expectation is about, such as one slice or one area.|It is not the wanted value.|TS 28.312 4.5.3|expectation,expectation-target
expectation-target|Expectation target|expectationTargets,expectationTarget|gauge|The wanted value: at most, at least or exactly this number.|It is not the thing. In TM Forum words, target means the thing.|TS 28.312 4.5.2|expectation,expectation-object,target-params
feasibility|Feasibility check||check-circle|Asking first: could this wish be met at all?|It is not a promise. The situation can change.|TS 28.312 5.3.3; ZSM 018 8.2; ZSM 011 5.5|probe,exploration
exploration|Intent exploration||binoculars|Both sides look for the best wish that the network can really meet.|It does not start any work yet.|TS 28.312 5.3.5|feasibility,best,negotiation
utility-function|Utility function||function|A formula that says how much each possible result is worth.|It is not a limit. It ranks results.|TS 28.312 5.3.8; ZSM 011 3.1|utility,preference
intent-translation|Intent translation||translate|Turning a wish into smaller wishes, policies or settings.|It is not a word-for-word translation between languages.|TS 28.312 4.2.3; ZSM 011 5.8; RFC 9315 5.1.2|intent,decomposition
fulfilment-state|Fulfilment state|fulfilmentInfo|traffic-signal|Says whether a wish is met now, not met, or still being worked on.|It does not say why. The report does.|TS 28.312 4.7|handling-state,reporting
ccl|CCL|closed control loops|arrows-clockwise|The 3GPP short form for closed control loop: it watches and controls without a person.|A first setting by a person is allowed.|TS 28.567 3.1|closed-loop,ccl-conflict,ccl-scope
ccl-scope|Loop scope|CCL scope|selection|The things that a loop measures, and the things that it may change.|The two sets can be different.|TS 28.567 4.3.4|ccl,ccl-conflict
ccl-conflict|Loop conflict|CCL conflict,CCL conflicts|lightning|Two loops want opposite things: the same place, moment, setting or number.|It is not a fault. Each loop alone works well.|TS 28.567 4.6|coordination,ccl-scope
mda|Management data analytics|MDA,MDAF,MDAS|chart-bar|The service that turns measurements and alarms into causes, predictions and advice.|It does not decide or act.|TS 28.104 4.1|analysis,nwdaf,root-cause
mda-capability|MDA capability|MDA type|squares-four|One kind of question that MDA can answer, such as a coverage problem.|It is not a product name.|TS 28.104 3.1|mda
mdt|Drive test by phones|MDT,minimisation of drive tests|map-pin|Phones measure the radio quality where they are, so fewer test cars are needed.|It is not tracking for advertising.|TS 28.104 5.1; Y.3173 II.1|ue,coverage
coverage|Coverage||broadcast|Where the radio signal is strong enough to use.|It is not capacity. A place can have signal and still be full.|TS 28.104 7.2; TS 28.312 5.1.4|cell,capacity
capacity|Capacity||users-three|How much traffic a place can carry at once.|It is not coverage.|TS 28.312 5.1.1|coverage,cell
pm|Performance measurement|PM|chart-line-up|Counters of the network, often sent every few minutes.|They are raw numbers. A KPI is worked out from them.|TS 28.104 5.1|kpi,awareness
fm|Fault management|FM|warning|Notice faults, find the cause, repair, confirm.|It is more than showing alarms.|TS 28.100 7.3|alarm,fault,self-healing
cm|Configuration management|CM|sliders|Reading and changing the settings of the network.|It does not say which setting is best.|TS 28.104 5.1; Y.3173 4|yang,netconf
rlf|Radio link failure|RLF|link-break|A phone loses its radio connection. It later reports where and when.|It is one phone, not a broken antenna.|TS 28.104 5.1|coverage,ue
ml-model|ML model|machine learning model,ML models|brain|What a computer has learned from data, stored so that it can be used and managed.|It is not the data, and not the training program.|TS 28.105 3.1; Y.3172 3.2.3|ml-training,ml-inference
ml-training|ML training|ML model training|barbell|Feeding examples to a model until its answers become good.|It is not the daily use.|TS 28.105 3.1|ml-model,ml-testing,ml-inference
re-training|Re-training|retraining|arrow-counter-clockwise|Training a model again with new data. The kind of question stays the same.|It is not a new model for a new question.|TS 28.105 3.1|ml-training,model-drift
fine-tuning|Fine-tuning|pre-specialised training|sliders-horizontal|Taking a model with general knowledge and training it for one job.|It is not re-training for the same job.|TS 28.105 3.1|ml-training,llm
ml-testing|ML testing|ML model testing|exam|Checking a model with data that it has never seen.|Good results on training data prove nothing.|TS 28.105 3.1|ml-training,ml-emulation
ml-inference|Inference|AI/ML inference|lightning|Using a trained model: data goes in, an answer comes out.|The model does not learn during this step.|TS 28.105 3.1|ml-model,training-inference
ml-emulation|Inference emulation||flask|Letting a model answer in a safe copy first, to see how well it does.|Its answers do not touch the real network.|TS 28.105 6.3|sandbox,ml-testing
fl-client|FL client and server|FL client,FL server|share-network|Clients train at home and send only what changed. A server joins the changes.|The data itself never travels.|TS 28.105 3.1|federated-learning
rl-agent|Reinforcement learning||game-controller|Learning by trying: good actions earn points, bad ones lose points.|It needs no list of right answers.|TS 28.105 3.1; ENI 005 3.1|ml-training,sandbox
net-deploy|Network deployment||hammer|Plan, install, set up, switch on and check a new part of the network.|It ends when the part works. Then maintenance starts.|TS 28.100 3.1|six-flows,net-maintain
net-maintain|Network maintenance||first-aid-kit|Watch, analyse and heal problems of the running network.|It is not improving a healthy network. That is optimisation.|TS 28.100 3.1|fm,net-optimise
net-optimise|Network optimisation||trend-up|Watch, analyse and improve a network that already works.|It is not repair.|TS 28.100 3.1|net-maintain,kpi
#zsm
zsm-framework|ZSM framework||house-line|The set of services that together manage networks without hands.|It is not a product. It says what services exist.|ZSM 007 3.1; ZSM 002 6|zsm,integration-fabric,mgmt-domain
mgmt-domain|Management domain|management domains|selection|A border around things that one party manages, with services offered to the outside.|It is about management. An autonomous domain also runs itself.|ZSM 007 3.1; ENI 005 3.1|domain,e2e-domain
e2e-domain|End-to-end management domain|E2E service management domain|path|The special domain that takes care of a service through all other domains.|It does not touch equipment.|ZSM 002 6.6; ZSM 007 3.1|mgmt-domain,e2e-service
e2e-service|End-to-end service|E2E service|flow-arrow|A service made of parts from several domains, from one end to the other.|One domain alone cannot promise it.|ZSM 007 3.1|e2e-domain,cfs
cfs|Customer-facing service|CFS,CFSs|storefront|A service as the customer sees and buys it.|It does not show how it is made.|ZSM 007 3.1|rfs,e2e-service
rfs|Resource-facing service|RFS,RFSs|wrench|An inner service that uses equipment to build a customer service.|Customers never see it.|ZSM 007 3.1|cfs
integration-fabric|Integration fabric||share-network|The shared meeting place where management services register, find and talk to each other.|It does not make decisions.|ZSM 002 6.3; ZSM 007 3.1|zsm-framework,semantic-bus,mns
data-services|Data services|cross-domain data services|database|Shared storage, so that domains can use each other's data with permission.|It is not a free-for-all.|ZSM 002 6.4; ZSM 007 3.1|data-governance,integration-fabric
data-governance|Data governance||key|Rules about who may use which data, and labels that explain the data.|It is not storage.|ZSM 007 3.1|data-services
managed-entity|Managed entity|managed entities|cube-focus|Anything under management: a resource, a service, or even another loop.|It is not the manager.|ZSM 007 3.1; ZSM 009 3.1; Y.3061 3.2.11|closed-loop,loop-managed
managed-resource|Managed resource||hard-drives|A piece of the network that a management service takes care of.|It is not a service.|ZSM 007 3.1|managed-entity
mgmt-function|Management function||gear|A piece of software that offers management services, uses them, or both.|It is not a network function. It carries no customer traffic.|ZSM 007 3.1|mns,network-function
exposure|Exposure|capability exposure|eye|Showing outside what you can do, without showing how.|It does not give away control.|ZSM 002 6.3; ZSM 027 4; RFC 9315 4|registry,exposure-agent
fed-orchestration|Federated orchestration||handshake|Several independent domains set up one service together, as equals.|There is no boss.|ZSM 007 3.1|orchestration,hier-orchestration
hier-orchestration|Hierarchical orchestration||tree-structure|One orchestrator hands parts of the job down to others.|It is not cooperation between equals.|ZSM 007 3.1|orchestration,fed-orchestration
escalation|Escalation|escalate|megaphone|Telling a higher level: this goal cannot be reached with what is allowed here.|It is not a normal report. A limit was reached.|ZSM 009 3.1; TS 28.567 5.5|delegation,intervention
loop-governance|Loop governance|closed loop governance|sliders|Services to set goals for a loop, start, pause or stop it, and see its state.|It does not join several loops. That is coordination.|ZSM 009 8.1|coordination,pause-point
coordination|Loop coordination|closed loop coordination|traffic-sign|Making sure that several loops do not work against each other.|It does not run the loops.|ZSM 009 8.2; TS 28.567 5.4; RFC 8993 8|ccl-conflict,loop-governance
pause-point|Pause point|pause points|pause|A place in the loop where it waits, so a person can check.|It is not an emergency stop.|ZSM 009 A|intervention,loop-governance
operation-autonomy|Operation autonomy||arrows-out-simple|The room to act that a part gets for its goal.|It has limits. Outside them it must escalate.|ZSM 009 3.1; ZSM 002 7|delegation,escalation
autonomous-entity|Autonomous entity||robot|Any part of a network that may decide and act within its own area.|It is not free to do anything.|ZSM 011 3.1|domain,intent-entity
intent-entity|Intent management entity|IME|user-gear|The part of a domain that gives intents, receives them, or both.|It is the ZSM word. TM Forum says intent management function.|ZSM 011 3.1|imf,intent-owner,intent-handler
negotiation|Intent negotiation|negotiation|chats|Owner and handler agree on the terms before the wish is accepted.|It can also end with a no.|ZSM 011 3.1; TS 28.312 4.6; ENI 005 3.1|probe,best,judge
intent-object|Intent object|intent information object|file-text|One written wish with its goals and limits, as a record.|It is not the model. The model is the empty form.|ZSM 011 3.1; IG1253 20|intent,information-model
opportunity-cost|Opportunity cost||scales|What you give up when you choose one thing over another.|It is not a bill.|ZSM 011 3.1|utility,utility-function
declarative|Declarative||target|Saying what you want.|The opposite is imperative: saying each step.|ZSM 007 3.1; RFC 9315 2|intent,imperative
imperative|Imperative||list-numbers|Saying each step that must be done.|It gives no room to find a better way.|ENI 005 3.1|declarative,automatic
trustworthy-ml|Trustworthy ML|trustworthy machine learning|seal-check|A model that follows laws and values, and also works reliably.|Good accuracy alone is not enough.|ZSM 012 3.1; ZSM 007 3.1|trust,explainable-ml,fair-ml,robust-ml
explainable-ml|Explainable ML|explainable machine learning|chat-circle-text|A model that can say why it decided so, in a way that people understand.|A long log file is no explanation.|ZSM 012 3.1; ZSM 007 3.1|explainability,trustworthy-ml
fair-ml|Fair ML|fair machine learning|scales|A model that does not favour or harm groups of people without reason.|It does not mean the same result for everybody.|ZSM 012 3.1; ZSM 007 3.1|bias-privacy,trustworthy-ml
robust-ml|Robust ML|robust machine learning|shield-check|A model that stays useful with bad data, errors or attacks, and has a safe fallback.|It is not a model without errors.|ZSM 012 3.1; ZSM 007 3.1|trustworthy-ml,data-poisoning
qot|Quality of trustworthiness|QoT|gauge|A number that says how trustworthy a model or its data is.|It is not its accuracy.|ZSM 012 3.1; ZSM 007 3.1|trustworthy-ml
data-poisoning|Data poisoning||skull|An attacker puts false data into the training, so the model learns wrong things.|It is not a normal error in the data.|ZSM 012 3.1|robust-ml
physical-twin|Physical twin||hard-drives|The real thing that a digital twin copies.|It keeps working without the copy.|ZSM 018 3.1|digital-twin,ndt
ndt|Network digital twin|NDT|cube-transparent|A virtual copy of a network, or of a part of it.|It is not a map. It behaves like the real one.|ZSM 018 3.1|digital-twin,what-if,physical-twin
what-if|What-if question|what-if|question|Asking the twin: what would happen if I did this?|It changes nothing in the real network.|ZSM 018 5|ndt,feasibility
synthetic-data|Synthetic data||shuffle|Made-up data that behaves like real data, for rare cases or privacy.|It is not fake proof.|ZSM 018 5.4|ndt,ml-training
sls|Service level specification|SLS|ruler|The technical part of a contract: the numbers a service must reach.|It holds no prices or penalties.|ZSM 007 3.1|sla,slo
slo|Service level objective|SLO|crosshair|One single promise with a number, such as delay under 10 ms.|It is one line. The SLA is the whole contract.|ZSM 007 3.1|sla,sls
tenant|Tenant||user|One customer or group that uses a shared system as if it were their own.|Tenants cannot see each other.|ZSM 007 3.1|slice,sharing-exp
risk|Risk||warning-diamond|How likely an attack or failure is, together with the damage it would do.|It is not the threat itself.|ZSM 007 3.1|threat,vulnerability
threat|Threat||skull|Something that could do harm by using a weak point.|It has not happened yet.|ZSM 007 3.1|vulnerability,risk
vulnerability|Vulnerability||lock-open|A weak point in a system.|It does no harm until somebody uses it.|ZSM 007 3.1|threat,risk
access-control|Access control||lock-key|Checking who you are and what you may do, and writing down what you did.|A password alone is not access control.|ZSM 007 3.1|zero-trust,data-governance
self-monitoring|Self-monitoring||eye|A part watches its own behaviour.|It does not repair anything yet.|ZSM 007 3.1|awareness,self-healing
self-optimisation|Self-optimisation|self-optimization,self-optimizing|trend-up|A part keeps improving itself as the world around it changes.|It is not repair.|ZSM 007 3.1; RFC 7575 2|self-x,self-healing
self-configuration|Self-configuration|self-configuring|wrench|A part sets itself up without a person.|It is not only the first start.|ZSM 007 3.1; RFC 7575 2|self-x,zero-touch
self-scaling|Self-scaling|scaling|arrows-out|A part adds or removes power by itself when the load changes.|It is not planning for next year.|ZSM 007 3.1|self-x,capacity
self-protection|Self-protection|self-protecting|shield|A part defends itself against attacks and mistakes.|It does not replace security people.|RFC 7575 2|self-x,security-goal
exposure-agent|Capability exposure agent||megaphone|An agent that offers network abilities to the consumers who can use them.|It is not a list that waits for readers.|ZSM 027 4|exposure,agents
data-agent|Data management agent||database|An agent that turns a wish for data into finding, collecting and delivering it.|It does not decide about the network.|ZSM 029 4.2|agents,data-services
opt-agent|Optimisation agent|AN agent|robot|An agent that sees, thinks, acts and remembers to improve the whole network.|It does not work alone. It must agree with other agents.|ZSM 030 5|agents,agent-memory,ccl-conflict
agent-memory|Agent memory|short-term memory,long-term memory|notebook|Short memory holds the task of now. Long memory holds what was learned before.|It is not the training of the model.|ZSM 030 5.8|agents,knowledge
model-lifecycle|Model life cycle|model onboarding|arrows-clockwise|From first check to use, update and retirement of a model in a live network.|It is more than training.|ZSM 028 5; TS 28.105 4a|ml-model,rollback
rollback|Rollback||arrow-counter-clockwise|Going back to the last version that worked.|It does not find out what went wrong.|ZSM 028 5.5|model-lifecycle,pause-point
operational-assurance|Operational assurance||heartbeat|Watching a model at work, and acting when it gets worse.|It is not the test before the start.|ZSM 028 3.1|model-drift,model-lifecycle
evaluation-case|Evaluation case||exam|One defined test task for an agent.|One good result is not enough.|ZSM 031 3.1|model-judge,agents
model-judge|Model as judge|model-based evaluation|gavel|An AI model that marks the work of another AI, by rules set before.|People still check the judge.|ZSM 031 8|evaluation-case,llm
#eni
eni-system|ENI System||brain|An AI system next to a network. It learns, understands the situation and gives advice or commands.|It is not part of the network that it helps.|ENI 005 4.4|assisted-system,api-broker
assisted-system|Assisted System||hard-drives|The network or system that gets help from ENI.|It does not have to be changed to get help.|ENI 005 3.1|eni-system,designated-entity
designated-entity|Designated entity||user-gear|Whoever acts for the assisted system: a person, a controller or an orchestrator.|It is not the ENI System.|ENI 005 3.1|assisted-system
api-broker|API broker||plugs|The translator between ENI and all kinds of other systems.|It does not think. It only translates.|ENI 005 6.4|eni-system,adapters
recommendation|Recommendation mode|recommendations|chat-circle-text|The AI suggests, and a person or system decides.|Nothing changes until somebody agrees.|ENI 005 5.3|command-mode,human-on-loop
command-mode|Command mode||lightning|The AI may act directly.|It is not for every task. Both modes can be mixed.|ENI 005 5.3|recommendation,guardrail
cognition|Cognition||brain|Taking in data, understanding it, and making new knowledge from it.|It is more than storing data.|ENI 005 3.1|cognitive-loop,knowledge
situation-awareness|Situation awareness||compass|Knowing what is happening, what it means and what may come next.|It is more than seeing alarms.|ENI 005 3.1|awareness,context-eni
context-eni|Context of a thing|context-aware|frame-corners|Everything measured or known about the surroundings of a thing.|It is not the thing itself.|ENI 005 3.1; TS 28.312 4.5.4|context,situation-awareness
semantic-bus|Semantic bus||bus|A message line that understands meaning and brings each message to who needs it.|A normal bus only looks at the address.|ENI 005 3.1|integration-fabric,ontology
functional-block|Functional block|functional blocks|cube|A black box with a clear job, drawn without saying how it is built.|It is not a product or a server.|ENI 005 3.1|function-blocks,abstraction
intent-policy|Intent policy||target|A policy written as a goal in simple, limited language.|It gives no steps.|ENI 005 3.1|not-policy,declarative-policy,imperative-policy
imperative-policy|Imperative policy||list-numbers|A policy that says: when this, then do that.|It cannot handle a case nobody thought of.|ENI 005 3.1|intent-policy,imperative
declarative-policy|Declarative policy||scroll|A policy written in logic: what must be true.|It does not say how to make it true.|ENI 005 3.1|intent-policy,declarative
policy-conflict|Policy conflict||lightning|Two policies count at the same time and ask for opposite things.|It is not a typing error.|ENI 005 3.1|intent-conflict,ccl-conflict
reasoning|Reasoning||lightbulb|Drawing new conclusions from known facts.|It is not looking something up.|ENI 005 3.1|inference,deduction,induction
deduction|Deduction|deductive reasoning|arrow-down|From a rule to a case. If the rule is true, the result is sure.|It never adds a new rule.|ENI 005 3.1|reasoning,induction,abduction
induction|Induction|inductive reasoning|arrow-up|From many cases to a rule that is probably true.|It is never quite sure.|ENI 005 3.1|reasoning,deduction
abduction|Abduction|abductive reasoning|magnifying-glass|From an effect to its most likely cause. This is how faults are found.|It gives the best guess, not a proof.|ENI 005 3.1|reasoning,root-cause
concept-drift|Concept drift||wind|The world changes, so what a model learned is no longer true.|The model itself did not change.|ENI 005 3.1|model-drift,re-training
forgetting|Catastrophic forgetting||eraser|A model learns something new and loses what it knew before.|It is not slow ageing. It can happen in one training.|ENI 005 3.1|re-training,fine-tuning
bias|Bias||scales|A constant pull in one direction in data or results.|It is not a random error.|ENI 005 3.1|fair-ml,bias-privacy
embedding|Embedding|embeddings|dots-nine|The meaning of a word as a row of numbers. Close meaning gives close numbers.|It is not a translation.|ENI 005 3.1|llm,transformer
transformer|Transformer||circuitry|The design behind large language models. It weighs which words matter for each other.|It is not the electric device.|ENI 005 3.1|llm,embedding
neural-network|Neural network|deep learning|graph|A model made of many simple units in layers.|It is not a brain, only loosely inspired by one.|ENI 005 3.1|ml-model,transformer
supervised|Supervised learning||chalkboard-teacher|Learning from examples with the right answer written on them.|It needs people or systems to label the data.|ENI 005 3.1; Y.3172 3.2.1|unsupervised,rl-agent
unsupervised|Unsupervised learning|clustering|circles-three|Finding groups and patterns without right answers.|It does not know what the groups mean.|ENI 005 3.1; Y.3172 3.2.1|supervised,anomaly
anomaly|Anomaly|anomalies|warning-circle|Something that does not look like normal.|It is not always bad.|ENI 005 3.1; ZSM 012 A.4|alarm,unsupervised
telemetry|Telemetry||wave-sine|The network sends measurements by itself, all the time.|It is not asking each device one by one.|ENI 005 3.1|pm,awareness,gnmi
orchestration|Orchestration|orchestrator|music-notes|Setting up many parts in the right order so that they work as one.|Automation does one task. Orchestration joins many.|ENI 005 3.1; ZSM 002 6.5.5|fed-orchestration,hier-orchestration
planning|Planning||path|Finding a row of actions that leads from now to the goal.|It is not doing them.|ENI 005 3.1|decision,reasoning
actor|Actor||user|A role that somebody or something plays towards a system.|It is not one particular person.|ENI 005 3.1|roles
blackboard|Blackboard||chalkboard|A shared space where many agents write what they know, until the problem is solved.|No agent gives orders to the others.|ENI 005 3.1|agents,knowledge
dsl|Domain-specific language|DSL|code|A small language made for one field only.|It is not a general programming language.|ENI 005 3.1; IG1253 17.1|natural-language,yaml
information-vs-data|Information model and data model|data model,data models|tree-structure|The first says which things exist. The second says how they are stored and sent.|One information model can have many data models.|ENI 005 3.1|information-model,yang
mano|NFV MANO|MANO|squares-four|The ETSI system that starts, stops and moves network software on servers.|It does not know the meaning of a service.|ENI 005 9.4|vnf,orchestration
nfv|NFV|network functions virtualisation|cube-transparent|Network functions as software on normal servers, instead of special boxes.|It is not autonomy. It makes autonomy easier.|ZSM 007 3.1|vnf,mano
logic-first-order|First-order logic|description logic|function|A strict way to write facts and rules, so that a machine can prove things.|It cannot say maybe. Fuzzy logic can.|ENI 005 3.1|reasoning,owl
#ietf
asa|Autonomic service agent|ASA,ASAs|robot|A small program in a node that does one autonomic job.|It does not need a language model.|RFC 7575 2; RFC 8993 6|agents,autonomic-node
autonomic-node|Autonomic node|autonomic nodes|heartbeat|A device that sets itself up and needs no configuration.|You may still override it.|RFC 7575 2|autonomic,asa,ani
autonomic-function|Autonomic function|autonomic functions|gear|A feature that finds out by itself all it needs to know.|It is not a script.|RFC 7575 2|autonomic-node,asa
autonomic-domain|Autonomic domain||selection|All autonomic nodes that follow the same intent.|It is not the TM Forum autonomous domain, which offers services.|RFC 7575 2|domain,autonomic-node
autonomic-net|Autonomic network||graph|A network made only of autonomic nodes.|It does not promise business goals.|RFC 7575 2|autonomic-node,autonomous-network
ani|Autonomic networking infrastructure|ANI|share-network|What all agents in the nodes share: names, addresses, discovery, trust and messages.|It does no job for customers.|RFC 8993 4|acp,grasp,asa
acp|Autonomic control plane|ACP|lock-key|A protected private path for management. It works even when the normal settings are broken.|It does not carry customer data.|RFC 8993 4.6|ani,brski
grasp|GRASP||chats-circle|The protocol that agents in nodes use to find each other and to agree.|It is not a language for people.|RFC 8993 4.4|ani,asa
brski|Secure first contact|BRSKI,MASA|identification-card|A new device joins by itself, and proves with a certificate that it belongs here.|No password is typed.|RFC 8993 5|acp,zero-touch
ibn|Intent-based network|IBN,intent-based networking|target|A network that can be managed by goals.|It is a kind of management, not a kind of cable.|RFC 9315 2|intent,ibs
ibs|Intent-based system|IBS|gear|The system that takes the goals and makes them true.|It is not the network itself.|RFC 9315 2|ibn,intent-handler
ssot|Single source of truth|SSoT,SVoT|database|One place that holds the valid goals. Everybody reads from there.|A copy in a spreadsheet is not it.|RFC 9315 4|ibn,registry
intent-ingestion|Intent ingestion||tray-arrow-down|Taking in the wish of a person, and asking back when it is unclear.|It is not the translation yet.|RFC 9315 5.1.1|intent-translation,natural-language
intent-assurance|Intent assurance||eye|Checking all the time whether the wish is still true, and correcting.|It is more than checking the settings.|RFC 9315 5.2|intent-drift,reporting
intent-drift|Intent drift||wind|The network slowly moves away from the goal, although no part is broken.|It is not a fault with an alarm.|RFC 9315 5.2|intent-assurance,range-of-states
service-model|Service model||cube|A description of a service: its parts and settings.|It says what the service is, not why you want it.|RFC 9315 3.2.1|intent,yang
policy-ietf|Policy|policies|scroll|Rules for how a system chooses: when this happens, do that.|It is not a goal. That is intent.|RFC 9315 3.2.2; TS 28.312 4.4; ENI 005 3.1|not-policy,intent-policy
pdp|Policy decision and enforcement point|PDP,PEP|traffic-sign|One point decides what the rule means. Another point carries it out.|They are often in different places.|RFC 9315 2|policy-ietf
intent-user|Intent user||user|The person or team who gives the wish.|It is not the end customer. In RFC 9315 it is the operator.|RFC 9316 3; RFC 9315 2|intent-owner
intent-scope-ietf|Intent scope and network scope|network scope|selection-all|Two borders: what the wish is about, and in which part of the network.|It is not the size of the company.|RFC 9316 5.3|intent-scope,intent-user
yang|YANG||tree-structure|The language that describes settings and states of network devices.|It holds the form, not the values.|IETF RFC 7950|netconf,information-vs-data
netconf|NETCONF|RESTCONF|plugs|A protocol to read and change device settings safely, all or nothing.|It is not a screen for people.|IETF RFC 6241|yang,cm
gnmi|gNMI||wave-sine|A modern way for devices to stream measurements and take settings.|It comes from the OpenConfig group, not from the IETF.|OpenConfig|telemetry,yang
snmp|SNMP||clock-counter-clockwise|The old way to ask devices for their state, one by one.|It is slow for closed loops, but still widely used.|IETF RFC 3411|telemetry,alarm
cli|Command line|CLI|terminal|Typing commands into a device, line by line.|It does not scale to thousands of devices.|IG1253 2; RFC 9315 3|manual-ops,netconf
bgp|Routing protocol|BGP,OSPF,IS-IS|signpost|Routers tell each other the ways, and find a new way when one breaks.|It reacts, but knows no service goals. It is autonomic.|RFC 7575 1|router,autonomic
sdn|SDN|SDN controller,software-defined networking|git-fork|One controller sees all routers and tells them which way to send traffic.|A controller alone is not autonomous.|ITU-T Y.3300; RFC 7426|router,transport
segment-routing|Segment routing|SRv6|road-horizon|The first router writes the whole way into the packet.|The routers on the way need no list of all connections.|IETF RFC 8402|router,sdn
#itu
an-sandbox|AN sandbox||flask|A safe place where new controllers are tried on a model of the network.|Nothing here reaches customers.|Y.3061 3.2.2|sandbox,experimentation
controller-itu|Controller in Y.3061||joystick|In Y.3061: a loop or workflow, built from modules, that solves one problem.|It is not only an SDN controller.|Y.3061 3.2.4|closed-loop,evolution
controller-design|Controller design and specification||blueprint|The specification says what the controller must do. The design says from which modules.|Neither can run yet.|Y.3061 3.2.5|controller-itu
evolution|Exploratory evolution||dna|Making many versions of a controller, and keeping the best.|It is not blind luck. Each version is tested.|Y.3061 7.1|controller-itu,experimentation
experimentation|Experimentation|online experimentation|flask|Trying new controllers in many scenarios and collecting the results.|It is not done on live customers.|Y.3061 3.2.8|an-sandbox,evolution
dynamic-adaptation|Dynamic adaptation||puzzle-piece|Choosing a tested controller and putting it into the running network.|It does not invent controllers.|Y.3061 7.3|evolution,controller-itu
autonomy-engine|Autonomy engine||engine|The workshop where new controllers are made and tested without people.|It is not the network.|Y.3061 3.2.3|evolution,experimentation
knowledge-base|Knowledge base||books|The place where knowledge is stored, searched and kept fresh.|It is more than a database of numbers.|Y.3061 3.2.10|knowledge,ontology
underlay|Underlay and overlay|underlay network,ML overlay,ML underlay|stack|The underlay is the real network. The overlay is what is put on top of it.|The words are relative: one can carry another.|Y.3172 3.2.4; Y.3061 8.3.5|transport,ml-pipeline
mlfo|ML function orchestrator|MLFO|music-notes|Sets up and manages all steps of a machine learning pipeline.|It does not do the learning.|Y.3172 3.2.2|ml-pipeline,orchestration
ml-nodes|Pipeline nodes|collector,preprocessor,distributor,sink|flow-arrow|Source, collector, preprocessor, model, policy, distributor, sink. Seven stations from data to action.|They can sit in different places.|Y.3172 8.1|ml-pipeline,ml-model
intelligence-level|Network intelligence level|intelligence levels|steps|The ITU-T scale: how much of the work is done by the system.|It is not the TM Forum level, although the numbers look alike.|Y.3173 3.2.1|levels,demand-mapping
demand-mapping|Demand mapping||target|Turning a demand into settings. The first of five dimensions in Y.3173.|Others call it intent translation.|Y.3173 7.1|intelligence-level,intent-translation
effect-indicator|Effectiveness indicator|SLA compliance ratio,operation automation ratio|ruler|A formula that shows what autonomy brought, such as faster repair.|It is not a level.|Y.3063 8.3; IG1252 1.1|kei,mttr
imt|IMT-2020|IMT-2030|cell-tower|The ITU name for 5G. IMT-2030 is the name for 6G.|It is not a product.|Y.3063 3.1.1|gnb,core
#oran
smo|SMO|service management and orchestration|monitor|The management centre of an open radio network.|It does not carry calls.|O-RAN architecture|non-rt,o1,o2
non-rt|Non-RT RIC|non-real-time RIC|clock|A radio controller for slow decisions, over one second. It lives in the SMO.|It never steers a single radio moment.|O-RAN architecture|rapp,a1,near-rt
near-rt|Near-RT RIC|near-real-time RIC|timer|A radio controller for quick decisions, from 10 ms to 1 second.|It is not in every antenna.|O-RAN architecture|xapp,e2,non-rt
rapp|rApp|rApps|app-window|An app for the slow controller, for example to save energy at night.|It may contain an agent, but it is not the same thing.|O-RAN architecture|non-rt,r1
xapp|xApp|xApps|app-window|An app for the quick controller, for example to move phones to a better cell.|It is not an app on your phone.|O-RAN architecture|near-rt,e2
a1|A1||arrow-down|The interface that brings policies from the slow controller to the quick one.|It carries no commands for radios.|O-RAN architecture|non-rt,near-rt
e2|E2||arrows-down-up|The interface between the quick controller and the base station.|It is not the interface for settings. That is O1.|O-RAN architecture|near-rt,du
o1|O1||wrench|The interface for settings, alarms and measurements of the radio parts.|It is not for quick steering.|O-RAN architecture|smo,cm,pm
o2|O2||cloud|The interface to the cloud servers under the radio software.|It does not manage radio.|O-RAN architecture|smo,o-cloud
r1|R1||plugs|The interface between rApps and their platform, so apps can be exchanged.|It does not leave the SMO.|O-RAN architecture|rapp
o-cloud|O-Cloud||cloud|The servers on which the radio software runs.|It is not the public cloud, though it can use it.|O-RAN architecture|o2,vnf
fronthaul|Fronthaul, midhaul, backhaul|midhaul,backhaul|path|Three stretches of fibre: antenna to DU, DU to CU, CU to core.|They are not equally strict. Fronthaul allows almost no delay.|O-RAN architecture|ru,du,transport
son|Self-organising network|SON|arrows-clockwise|The first self-managing functions in 4G radio: set up, optimise, heal.|Each function knew one task only, and no shared goal.|Y.3172 4|self-x,self-healing
#gsma
quality-on-demand|Quality on demand|QoD|lightning|An app asks the operator for a better connection for a while.|It is not a new tariff.|CAMARA A|slo,api
api-producer|API producer and consumer|API producer,API consumer|handshake|One offers the API, the other calls it.|It is not about who wrote the code.|CAMARA D|api,mns-producer
open-gateway|Open Gateway||door-open|The promise of many operators to offer the same network APIs.|It is not a network.|GSMA Open Gateway|quality-on-demand
#lfn
agent-card|Agent card||identification-card|A small public file: who this agent is, what it can do, where to reach it.|It is not a proof that the agent is good.|A2A-T A|capability-profile,a2a
a2a-task|Agent task||list-checks|One piece of work between two agents, with a state that both can see.|It is not a chat message.|A2A-T B|a2a,artifact
artifact|Agent artifact||package|The finished result that one agent hands to the other.|It is not a progress message.|A2A-T D|a2a-task
mcp|Model Context Protocol|MCP|plugs|A common plug between an AI model and its tools or data.|It joins a model with tools. A2A joins agents with agents.|Open standard, 2024|a2a,agentic-ai
json-rpc|JSON-RPC and gRPC|gRPC,JSON-RPC|brackets-curly|Two common ways for programs to call each other over the network.|They carry meaning, but do not define it.|A2A-T E|api,a2a
yaml|YAML and JSON|JSON,YAML|file-code|Two plain text formats for structured data. YAML is easier to read, JSON is stricter.|They give shape, not meaning. RDF gives meaning.|TS 28.312 D|api,rdf
onap|ONAP and Nephio|ONAP,Nephio|git-branch|Two open source projects that automate networks.|They are software, not standards.|LF Networking|orchestration,a2a
#tmf
accountability|Accountability||user-check|Having to answer for the result. Only a person or a company can.|It cannot be handed to a machine. The work can.|IG1230 1; IG1253 9|delegation,raci
responsibility|Responsibility||hammer|The duty to do the work.|It is not accountability. This one can be handed over.|IG1230 1; IG1253 9|accountability,delegation
interpretability|Interpretability||eye|You can look into the model and see how it works.|Explainability is about the answer, not the inside.|IG1230 1|explainability
operation-flow|Operation flow||flow-arrow|One kind of work of an operator, such as fault management, from start to end.|It is not one task. It is cut into tasks.|IG1252 1.1|six-flows,task-decomposition
maturity-model|Maturity model|technology maturity model|chart-line-up|A ladder that shows how developed something is, step by step.|A higher step is not always worth the money.|IG1252 1.1|levels
decomposition|Decomposition|decompose|git-fork|Cutting one big wish or service into smaller ones.|The small ones together must still give the big one.|IG1230 6.5; ZSM 030 5.4|intent-layers,intent-translation
knowledge-graph|Knowledge graph||graph|Facts stored as things and the lines between them.|It is not a table.|IG1230 8.3.5|triple,ontology
transfer-learning|Transfer learning||arrows-left-right|Using what a model learned in one place for a similar place.|It is not copying the data.|IG1230 8.3.3|fine-tuning,ml-model
smart-site|Radio site||map-pin|One place with equipment: mast, power, cooling, radio.|One site can have many cells.|IG1230 9.1|cell,gnb
sdwan|Company connection|SD-WAN,private line|office-chair|Links between the offices of one company, steered by software.|It is not the public internet, though it may use it.|IG1373 B; ZSM 011 4.3.3|slice,sla
`;
export const TERMS = {}; let body = '';
for (const l of RAW.split('\n')) { if (!l.trim()) continue; if (l[0] === '#') { body = l.slice(1).trim(); continue; } const [id, t, a, i, p, n, o, k] = l.split('|').map(x => x.trim()); TERMS[id] = { t, a: a ? a.split(',').map(x => x.trim()) : [], i, p, n, o, b: body, l: k.split(',') }; }

// The same idea in the words of each group. idea > body: [document, clause, how it is described there, in our own words]
export const SAID = {
  automatic: { tmf: ['IG1230', '2.1', 'Runs fixed steps that people wrote. No own judgement.'], ietf: ['RFC 7575', '2', 'Steps run without a person, but people set the rules. A start-up script is an example.'] },
  autonomic: { ietf: ['RFC 7575', '2', 'Manages itself: sets up, protects, heals and improves itself, guided by intent.'], tmf: ['IG1230', '2.1', 'Reacts by itself, like the nerves of a body.'] },
  autonomous: { tmf: ['IG1230', '2.1', 'Chooses its own way to a goal, also when things are new.'], zsm: ['ZSM 011', '3.1', 'A part that decides and acts within its given freedom and area.'], gpp: ['TS 28.100', '3.1', 'A telecom system that governs itself with little or no human help.'] },
  'autonomous-network': { tmf: ['IG1230', '3.2', 'Many autonomous domains that serve users with Zero-X.'], gpp: ['TS 28.100', '3.1', 'Network plus its management system, able to govern itself.'], ietf: ['RFC 7575', '2', 'Says autonomic network: only nodes that manage themselves.'], itu: ['Y.3061', '6', 'A network that can create, test and install its own controllers.'] },
  levels: { tmf: ['IG1252', '4.2', 'Level 0 to 5, scored task by task.'], gpp: ['TS 28.100', '5', 'Level 0 to 5, by scenario, scope and workflow.'], itu: ['Y.3173', '7', 'Level 0 to 5, from five dimensions: person, both, or system.'], ietf: ['RFC 9316', '5.7', 'Mentions levels only for comparison with cars.'] },
  'closed-loop': { tmf: ['IG1230', '7.1', 'Measures the result and corrects itself.'], zsm: ['ZSM 009', '7.2', 'Four stages around managed things, with knowledge beside them.'], gpp: ['TS 28.567', '3.1', 'A management function that watches and controls without a person.'], itu: ['Y.3061', '3.1.4', 'Watches outputs and adjusts behaviour towards goals.'], eni: ['ENI 005', '3.1', 'Senses a result, compares it, and corrects. Several types are listed.'], ietf: ['RFC 8993', '7.5', 'Loops inside nodes, and slower loops with the control room.'] },
  aade: { tmf: ['IG1230', '7.1.3', 'Awareness, analysis, decision, execution.'], zsm: ['ZSM 009', '7.2', 'Monitoring, analysis, decision, execution.'], gpp: ['TS 28.567', '4.2', 'Monitoring, analysis, decision, execution.'], itu: ['Y.3173', '7.1', 'Data collection, analysis, decision, action. Demand mapping comes first.'], ietf: ['RFC 9315', '5', 'Two halves: make it true, and check that it stays true.'] },
  knowledge: { tmf: ['IG1230', '8', 'Shared by all layers in one knowledge plane.'], zsm: ['ZSM 009', '7.2', 'Stored next to the loop, used by every stage.'], eni: ['ENI 005', '3.1', 'What data and information mean, after analysis.'], itu: ['Y.3061', '3.1.1', 'Patterns that explain what happened and predict what may come.'] },
  domain: { tmf: ['IG1230', '5.1', 'An area that runs itself and offers services through one gate.'], zsm: ['ZSM 007', '3.1', 'Says management domain: a border drawn by business, technology or administration.'], ietf: ['RFC 7575', '2', 'Says autonomic domain: all nodes that follow the same intent.'], eni: ['ENI 005', '3.1', 'Things with a common purpose, managed by the same rules.'], gpp: ['TS 28.104', '5.2', 'Talks about radio domain and core domain.'] },
  intent: { tmf: ['IG1253', '3.2', 'Expectations given to a technical system: requirements, goals and limits.'], gpp: ['TS 28.312', '3.1', 'Expectations given to a 3GPP system, without the how.'], zsm: ['ZSM 011', '3.1', 'Takes over the TM Forum meaning.'], ietf: ['RFC 9315', '2', 'Goals to meet and outcomes to deliver, without the how.'], eni: ['ENI 005', '3.1', 'Sees it as one kind of policy, written in simple language.'] },
  'intent-owner': { tmf: ['IG1253', '9', 'Creates the intent and stays accountable for it.'], zsm: ['ZSM 011', '3.1', 'Creates intents and manages their life.'], gpp: ['TS 28.312', '4.2.2', 'Says MnS consumer.'], ietf: ['RFC 9316', '3', 'Says intent user.'] },
  'intent-handler': { tmf: ['IG1253', '9', 'Receives the intent and is responsible for making it true.'], zsm: ['ZSM 011', '3.1', 'May refuse an intent, but may not change it.'], gpp: ['TS 28.312', '3.1', 'Says intent handling function, or MnS producer.'], ietf: ['RFC 9315', '2', 'Says intent-based system.'] },
  expectation: { tmf: ['IG1253A', '2.3', 'One requirement, about one kind of thing.'], gpp: ['TS 28.312', '4.5.1', 'Object, targets and context together.'], ietf: ['RFC 9315', '2', 'No own word. It speaks of goals and outcomes.'] },
  context: { tmf: ['IG1253A', '2.4', 'When and where a requirement counts.'], gpp: ['TS 28.312', '4.5.4', 'Conditions and limits for an expectation.'], eni: ['ENI 005', '3.1', 'All that is known about the surroundings of a thing.'] },
  reporting: { tmf: ['TR290B', '2', 'A mirror of the intent, with a result for each part.'], gpp: ['TS 28.312', '5.3.2', 'A report object that belongs to the intent.'], zsm: ['ZSM 011', '5.6.3', 'The handler reports back to the owner.'], ietf: ['RFC 9315', '5.2.4', 'Shows results on the same level as the wish.'] },
  delegation: { tmf: ['IG1230', '2.2.4', 'You can hand over work, but not accountability.'], zsm: ['ZSM 009', '3.1', 'Handing over goals within limits, with rules for escalation.'] },
  sandbox: { itu: ['Y.3172', '3.2.6', 'A place to train and test models without touching the network.'], zsm: ['ZSM 007', '3.1', 'An isolated copy with real or made-up data.'], gpp: ['TS 28.105', '6.3', 'Says inference emulation.'] },
  registry: { tmf: ['IG1253D', '3', 'Managers register, owners search.'], zsm: ['ZSM 011', '5.6.4', 'A registry of intent management entities.'], ietf: ['RFC 8993', '4.3', 'Nodes discover each other directly.'] },
  agents: { tmf: ['IG1230', '2.2.3', 'People and machines are both agents.'], zsm: ['ZSM 030', '5', 'Sees, analyses, decides, acts and remembers.'], eni: ['ENI 005', '3.1', 'A program that acts and communicates on its own.'], ietf: ['RFC 7575', '2', 'Says autonomic service agent: a program in a node.'], lfn: ['A2A-T', 'A', 'Anything with an agent card that takes tasks.'] },
  utility: { tmf: ['IG1230', '2', 'The value that a decision tries to make as big as possible.'], zsm: ['ZSM 011', '3.1', 'A word from economics: how satisfied the user is.'], gpp: ['TS 28.312', '5.3.8', 'A formula in the intent that ranks results.'] },
  'self-healing': { tmf: ['IG1230', '5', 'A domain repairs itself.'], zsm: ['ZSM 007', '3.1', 'Notices that it does not work right, and restores itself.'], ietf: ['RFC 7575', '2', 'One of the four parts of autonomic.'] },
  'ml-pipeline': { itu: ['Y.3172', '3.2.5', 'Stations that together form one learning application.'], tmf: ['IG1230', '8.2', 'From data service to training to use.'], gpp: ['TS 28.105', '4a.0', 'Train, test, emulate, deploy, use.'] }
};
