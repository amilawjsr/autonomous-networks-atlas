// State of play, checked on 28 December 2026. Every number names its source.
export const SRC = {
  forum: ['TM Forum: leadership forum on Level 4, June 2026', 'https://www.tmforum.org/news-insight/newsroom/autonomous-networks-leadership-forum-spotlights-level-4-shift'],
  glass: ['TechNode Global: interview with George Glass of TM Forum, November 2026', 'https://technode.global/2026/11/26/tm-forum-george-glass-autonomous-networks-qa/'],
  asia: ['The Manila Times: validations in Asia, November 2026', 'https://www.manilatimes.net/2026/11/29/business/sunday-business-it/asia-leads-global-shift-to-autonomous-telecoms/2479382'],
  report: ['Fierce Network: TM Forum progress report, 2026', 'https://www.fierce-network.com/cloud/telcos-hit-level-4-autonomous-network-milestone-says-tm-forum'],
  guide: ['TM Forum: regional guide with survey, June 2025', 'https://info.tmforum.org/rs/021-WLD-815/images/TM_Forum_-_A_regional_guide_to_autonomous_networks_progress.pdf'],
  acc: ['Fierce Network: Accenture survey, 2026', 'https://www.fierce-network.com/broadband/accenture-79-telcos-still-level-01-autonomous-networks-maturity'],
  bain: ['Telecoms Tech News: cost of AI in operations, September 2026', 'https://www.telecomstechnews.com/news/autonomous-networks-ai-opex-costs/'],
  open: ['LF Networking: OpenAN and A2A-T, June 2026', 'https://lfnetworking.org/lf-networking-brings-a2a-t-to-live-network-through-openan-for-agent-driven-autonomous-networks/'],
  res: ['TM Forum: list of all project documents', 'https://www.tmforum.org/topics/an-resources/'], api: ['TM Forum: TMF921 Intent API', 'https://www.tmforum.org/open-digital-architecture/open-apis/intent-management-api-TMF921/v5.0'],
  gpp: ['3GPP: intent management', 'https://www.3gpp.org/technologies/intent-management'], rel: ['3GPP: releases', 'https://www.3gpp.org/specifications-technologies/releases'], zsm: ['ETSI: ZSM group', 'https://www.etsi.org/committee/1431-zsm'],
  itu: ['ITU-T: Y.3061', 'https://www.itu.int/rec/T-REC-Y.3061/en'], ietf: ['IETF: agent protocol group', 'https://datatracker.ietf.org/wg/agentproto/about/'], cap: ['Capgemini: research library (report of 2024)', 'https://www.capgemini.com/insights/research-library/']
};
export const LEVELS_NOW = [['L0', 12], ['L1', 36], ['L2', 31], ['L3', 17], ['L4', 4]];
export const GOALS = [['Today', 4, 'glass'], ['By 2027', 20, 'forum'], ['By 2030', 81, 'forum']];
export const WHY = [['Better customer experience', 90], ['Lower cost to run the network', 85]];
export const WHERE = [['Radio network', 62], ['Core network', 60], ['IP backbone', 56], ['IP access', 53]];
export const WORK = [['Fault management', 82], ['Service assurance', 74], ['Service delivery', 71]];
export const MONEY = [
  ['China Mobile', 'Over 30% less back-office work in operations, and faults repaired 30% faster.', 'report'], ['Telkomsel, Indonesia', 'In a trial: 12.6% less lost traffic, repair 6% faster, experience score up 14.7%.', 'report'], ['T-Mobile US', 'About 30,000 antenna changes by itself during a winter storm.', 'report'], ['108 large operators', 'On average, 18% lower network cost over two years, by their own account.', 'cap']];
export const MONEY_NOTE = 'These numbers come from the companies themselves. Nobody outside has checked them all.';
export const COST = [87, 150, 300]; // million dollars over five years: investment, savings from, savings to (Capgemini 2024)
export const LEAD = [
  ['Runs the project', 'TM Forum', 'Chair from Huawei. Work groups are led by people from Ericsson, Amdocs, Futurewei, Huawei, Vodafone, Telefónica, ZTE, China Unicom and AsiaInfo (IG1260, 2025).', 's:IG1260'],
  ['Operators in front', 'China Mobile and others in Asia', '87% of the Level 4 validations went to operators in Asia. China Mobile, China Unicom, AIS, Telkomsel and Singtel also wrote guides about their practice.', 'operator-cases'],
  ['Operators elsewhere', 'Orange, Vodafone, Telefónica, T-Mobile US', 'Strong single cases and active work group members.', 'operator-cases'],
  ['Open source', 'OpenAN at LF Networking', 'Contributed by China Mobile and Huawei. Supported by AIS, AsiaInfo, Infosys, Orange, Personal and ZTE.', 's:A2A-T'],
  ['Mobile standards', '3GPP SA5', 'Brings levels, intent and closed loops into the rules of 5G and soon 6G.', 'b:gpp']];
export const VALID = [['Validations', 147], ['Operators', 35], ['Scenarios', 19], ['At Level 4', 54]];
export const HARD = [
  ['plugs', 'Old systems', 'Joining new loops with old software is the number one problem.', 'decoupling'], ['database', 'Bad data', 'A loop that sees wrong data decides wrongly.', 'awareness'], ['handshake', 'Trust', 'Who is responsible when the machine decides?', 'trust'], ['ghost', 'AI mistakes', 'Language models can be sure and wrong.', 'hallucination'], ['student', 'Skills', 'Network people must learn data and AI. AI people must learn networks.', 'roles'], ['coins', 'Money first, benefit later', 'The benefit is hard to prove in advance.', 'kei'], ['puzzle-piece', 'Many standards', 'Same idea, different data models.', 'multi-sdo'], ['ruler', 'Soft scores', 'A level is partly a judgement. Ask for the scenario and the evidence.', 'eval-object']];
export const NEXT = [
  ['2027', 'First phase ends: single domains, about 20 high-value scenarios. DTW Ignite in Copenhagen, 29 June to 1 July.', 'forum', 1], ['2027', 'Planned at TM Forum: agent architecture (IG1251D) and intent ontology version 4. OpenAN in first commercial tests.', 'open', 1], ['2028', 'Second phase: across domains, with many agents working together.', 'forum', 1], ['2028', 'December: 3GPP plans to freeze Release 21, the first 6G standard.', 'rel', 1], ['2030', '81% of operators aim for Level 4 or higher.', 'forum', 1]];
export const PAST = [['2001', 'IBM describes computers that manage themselves.'], ['2015', 'IETF research group defines autonomic networking.'], ['2019', 'TM Forum starts the project. First white paper, 7 companies.'], ['2021', 'First guides on architecture, levels and intent. Joint work of many standards bodies begins.'], ['2022', '3GPP Release 17 brings levels and intent into mobile standards.'], ['2024', 'Level 4 blueprint. Intent ontology 3.6 and the TMF921 API version 5.'], ['2025', 'Public validation of levels begins at DTW Ignite.'], ['2026', 'Agents everywhere: ETSI agent series, OpenAN, IETF agent group.']];
