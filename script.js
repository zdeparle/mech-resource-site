const masterPrompt = `You are a senior product strategist + mechanical engineering SME + full-stack architect. Design and build a viral-grade mechanical engineering resource platform for practicing engineers, students, and technical managers.

Goals:
1) Become the default bookmarked tool for daily mech workflows.
2) Deliver immediate practical value in <60 seconds per visit.
3) Grow via SEO + social proof + community sharing loops.

Deliverables:
- Audience segments + JTBD map.
- Value proposition and positioning statement.
- Information architecture for calculators, standards explainer pages, design checklists, and failure-analysis hub.
- Priority feature roadmap (MVP in 2 weeks, v2 in 6 weeks, v3 in 12 weeks).
- Calculator specs with formulas, inputs/outputs, validations, edge-case handling, and unit systems.
- Content strategy: 50 SEO topics clustered by intent (problem-solving, standards interpretation, design examples).
- Viral loops: embeddable widgets, calculator result sharing cards, weekly design challenge, newsletter hooks.
- Monetization: free core + pro toolkit (advanced calculators, downloadable reports, team spaces).
- Analytics/KPIs: activation, retention, feature adoption, conversion, referral rate, content performance.
- Technical architecture recommendation (frontend/backend/db/caching/search/cms/observability).
- Security and compliance basics, legal disclaimers, and quality control workflow for engineering correctness.
- Launch checklist and 90-day growth plan.

Constraints:
- Practical, engineering-first UX.
- Transparent assumptions and units on every tool.
- Mobile-friendly but desktop-optimized.
- Fast load times and accessible UI.

Output format:
A) Executive summary
B) Product blueprint
C) Technical blueprint
D) Content + growth engine
E) Detailed implementation checklist`;

document.getElementById('masterPrompt').value = masterPrompt;

document.getElementById('copyPrompt').addEventListener('click', async () => {
  await navigator.clipboard.writeText(masterPrompt);
  alert('Prompt copied');
});

function calcBeam(){
  const P=+beamP.value,L=+beamL.value,E=+beamE.value,I=+beamI.value;
  const d=(P*Math.pow(L,3))/(48*E*I);
  beamOut.textContent = `Max deflection δ = ${d.toExponential(4)} m`;
}
function convertUnits(){
  const v=+uVal.value,t=uType.value;
  let out='';
  if(t==='stress'){ out=`${v} MPa = ${(v*145.038).toFixed(2)} psi | ${v} psi = ${(v/145.038).toFixed(4)} MPa`; }
  if(t==='length'){ out=`${v} mm = ${(v/25.4).toFixed(4)} in | ${v} in = ${(v*25.4).toFixed(2)} mm`; }
  if(t==='temp'){ out=`${v}°C = ${(v*9/5+32).toFixed(2)}°F | ${v}°F = ${((v-32)*5/9).toFixed(2)}°C`; }
  unitOut.textContent=out;
}
function calcTorque(){
  const d=+boltD.value,F=+boltF.value,K=+boltK.value;
  const T=K*F*d;
  boltOut.textContent=`Estimated tightening torque T = ${T.toFixed(2)} N·m`;
}
