// One-off: reuse the scenario questions, contrasts, orders and groups authored for the owner's earlier quiz project.
import { writeFileSync } from 'node:fs';
const base = process.argv[2];
const { STAGES } = await import(base + '/src/content.js');
const { EXTRA_A } = await import(base + '/src/extra-a.js');
const { EXTRA_B } = await import(base + '/src/extra-b.js');
const { PAIRS, ORDERS, GROUPS } = await import(base + '/src/duels.js');
const X = { ...EXTRA_A, ...EXTRA_B };
const MAP = `automatic autonomic autonomous an=autonomous-network manualops=manual-ops automatedops=automated-ops autonomousops=autonomous-ops delegate=delegation continuum=sliding-autonomy ontheloop=human-on-loop agent=sliding-autonomy
zerox=zero-x zerowait=zero-wait zerotouch=zero-touch zerotrouble=zero-trouble selfx=self-x selfserving=self-serving selffulfilling=self-fulfilling selfassuring=self-assuring bizmodels=as-a-service anservices=an-services roles methodology=method
threelayers=three-layers bizlayer=business-layer svclayer=service-layer reslayer=resource-layer fourloops=four-loops userloop=user-loop bizloop=business-loop svcloop=service-loop resloop=resource-loop decoupled=decoupling simplified=simple-infra keycaps=six-capabilities
controlloop=closed-loop closedloop=closed-loop openloop=open-loop aade awareness analysis decision execution cognitive=cognitive-loop cooperative=slider intervention mapek=mape-k loopentity=loop-managed
ad=domain boundary=domain-boundary singledomain=domain-principles crossdomain=domain-principles endogenous=arch-principles atomic=atomic-composite composite=atomic-composite federated=federated-domain mixedlevels=arch-principles platformdomain=platform isolation=arch-requirements sevenprinciples=arch-principles
ra=ref-arch refpoint=reference-points ipoints=i-points i1=i-points i2=i-points i3=i-points fpoints=f-points kpoints=k-points kandi=ki-plane im=function-blocks clm=function-blocks siteintel=site-intelligence zsm tmf921
intent declarative=intent-properties agnostic=portable composable persistent measurable complete=intent-properties commonsense=margin-intent utility intentlayers=intent-layers terminalgoals=terminal-instrumental conflict=intent-conflict dsl=natural-language
imf owner=intent-owner handler=intent-handler oneone=one-one lifecycle=intent-lifecycle investigation setremovereport=set-remove-report probe best judge push=reporting raci scope=intent-scope registry
rdf triple iri turtle sparql tio=tio-family commonmodel=common-model extension=extension-model federation=model-federation expectation target=target-params report=reporting result=result-flag rdfuml=uml-vs-owl
levels l0 l1 l2 l3 l4 l5 handover=takeover-order maturity=level-tech dikw kei evaluation=eval-steps evalobject=eval-object scoring=base-extra
layeredai=full-stack-ai fullstackai=full-stack-ai sandboxruntime=sandbox federatedlearning=federated-learning transferlearning=automl automl knowledgegraph=knowledge modelloop=model-drift explainability rewardhacking=ai-accidents aisafety=safety-quadrants riskintent=behaviour-intent securitydesign=security-goal aiops
anf=an-framework fourelements=an-framework anmap=an-framework operationpractice=journey phase1=l4-roadmap phase2=l4-roadmap l4tech=l4-roadmap selfhealing=self-healing adapter=adapters evolution=journey`;
const map = Object.fromEntries(MAP.split(/\s+/).map(p => { const [a, b] = p.split('='); return [a, b || a]; }));
const topic = ['why','vision','layers','loops','domains','architecture','intent','intent-management','knowledge-model','levels-stage','ai-trust','journey-stage'];
const q = [], facts = [];
for (const s of STAGES) for (const c of s.concepts) {
  const id = map[c.id]; if (!id) throw new Error('no map ' + c.id);
  q.push([id, c.q, ...c.o]);
  const x = X[c.id]; if (!x) continue;
  q.push([id, ...x[3]], [id, ...x[4]]);
  facts.push([id, x[5], 1], [id, x[6], 0], [id, c.m, 0]);
}
const T = a => a.map(r => [topic[r[0]], ...r.slice(1)]);
writeFileSync('src/content/scenarios.js', '// Scenario questions, contrasts, orders and groups. [conceptId, question, right, wrong, wrong, wrong]\nexport const SCENARIOS = ' +
  JSON.stringify(q, null, 0).replaceAll('],[', '],\n[') + ';\n// [conceptId, statement, 1 true | 0 false]\nexport const STATEMENTS = ' + JSON.stringify(facts).replaceAll('],[', '],\n[') +
  ';\nexport const PAIRS = ' + JSON.stringify(T(PAIRS)) + ';\nexport const ORDERS = ' + JSON.stringify(T(ORDERS)) + ';\nexport const GROUPS = ' + JSON.stringify(T(GROUPS)) + ';\n');
console.log(q.length, facts.length);
