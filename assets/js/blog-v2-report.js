(()=>{
const rows = [{"key":"astra","name":"GPT-6.2 Astra","vendor":"openai","agent":"Codex","effort":"xhigh","note":null,"earlier":false,"solved":["ai_cps-22","bench2dex-46","omnidrones-drone_payload_hover","robocasa-LoadDishwasher","robocasa-NavigateKitchen","robocasa-OrganizeMugsByHandle","robocasa-PackIdenticalLunches","robocasa-ResetCabinetDoors","robocasa-SortingCleanup","robodojo-insert_tubes","robodojo-match_and_pick_from_conveyor","robodojo-plug_in_charger","robodojo-sweep_blocks","robolab-BlockStackingSpecifiedOrderTask","robolab-ClutterPlasticTask","robolab-FoodPacking2CansTask","robolab-FruitsOnPlate3Task","robolab-NonHammerToolsInRightBinTask","robolab-PutTwoMugsOnShelfTask","robolab-ReorientWhiteMugsTask","robolab-RubiksCubeLeftOfBowlTask","robolab-ToolOrganizationTask","robolab-WhiteMugInCenterOfTableTask","volleybots-drone_volleyball_solo_juggle","wheeledlab-rw-courtyard","wheeledlab-rw-hairpins"],"unscored":0,"tokens":13826919.488095239,"usd":201.79869047619047},{"key":"fable","name":"Claude Fable 5.2","vendor":"anthropic","agent":"Claude Code","effort":"xhigh","note":"1M context","earlier":false,"solved":["ai_cps-22","omnidrones-drone_inverted_pendulum_tracking","omnidrones-drone_payload_hover","robocasa-CloseDrawer","robocasa-LoadDishwasher","robocasa-NavigateKitchen","robocasa-OrganizeMugsByHandle","robocasa-ResetCabinetDoors","robodojo-deposit_coin","robodojo-insert_tubes","robodojo-match_and_pick_from_conveyor","robolab-BlockStackingSpecifiedOrderTask","robolab-ClutterPlasticTask","robolab-FruitsOnPlate3Task","robolab-PutTwoMugsOnShelfTask","robolab-ReorientWhiteMugsTask","robolab-RubiksCubeLeftOfBowlTask","volleybots-drone_volleyball_1v1","volleybots-drone_volleyball_solo_juggle","wheel_legged-wheel_legged_upright_recovery","wheeledlab-rw-courtyard","wheeledlab-rw-hairpins","wheeledlab-rw-reverse-bay","wheeledlab-rw-twin-beam"],"unscored":2,"tokens":39308987.27380952,"usd":123.9804761904762},{"key":"neon","name":"Gemini 4 Neon","vendor":"google","agent":"Antigravity","effort":"high","note":null,"earlier":false,"solved":["ai_cps-22","omnidrones-drone_payload_hover","reflexbench-cup_ball_catching","robocasa-CloseDrawer","robocasa-CoffeeSetupMug","robocasa-LoadDishwasher","robocasa-NavigateKitchen","robocasa-SortingCleanup","robodojo-match_and_pick_from_conveyor","robolab-BlockStackingSpecifiedOrderTask","robolab-FoodPacking2CansTask","robolab-FruitsOnPlate3Task","robolab-PutTwoMugsOnShelfTask","robolab-ReorientWhiteMugsTask","robolab-RubiksCubeLeftOfBowlTask","robolab-ToolOrganizationTask","volleybots-drone_volleyball_1v1","volleybots-drone_volleyball_solo_juggle","wheeledlab-rw-courtyard","wheeledlab-rw-hairpins","wheeledlab-rw-parallel-park","wheeledlab-rw-reverse-bay","wheeledlab-rw-twin-beam"],"unscored":0,"tokens":19489095.26190476,"usd":37.13130952380953},{"key":"carbon","name":"Gemini 4 Carbon","vendor":"google","agent":"Antigravity","effort":"high","note":null,"earlier":false,"solved":["ai_cps-22","omnidrones-drone_inverted_pendulum_tracking","omnidrones-drone_payload_hover","robocasa-CloseDrawer","robocasa-LoadDishwasher","robocasa-NavigateKitchen","robocasa-OrganizeMugsByHandle","robocasa-ResetCabinetDoors","robodojo-match_and_pick_from_conveyor","robolab-BlockStackingSpecifiedOrderTask","robolab-ClutterPlasticTask","robolab-FoodPacking2CansTask","robolab-ReorientWhiteMugsTask","robolab-RubiksCubeLeftOfBowlTask","robolab-WhiteMugInCenterOfTableTask","volleybots-drone_volleyball_1v1","wheeledlab-rw-courtyard","wheeledlab-rw-hairpins","wheeledlab-rw-parallel-park","wheeledlab-rw-reverse-bay","wheeledlab-rw-twin-beam"],"unscored":0,"tokens":17155335.61904762,"usd":19.14892857142857},{"key":"argon","name":"Gemini 4 Argon","vendor":"google","agent":"Antigravity","effort":"high","note":null,"earlier":false,"solved":["omnidrones-drone_payload_hover","omniisaacgymenvs-anymal_rough_terrain","reflexbench-cup_ball_catching","robocasa-CloseDrawer","robocasa-NavigateKitchen","robocasa-PackIdenticalLunches","robocasa-ResetCabinetDoors","robodojo-match_and_pick_from_conveyor","robolab-BlockStackingSpecifiedOrderTask","robolab-ClutterPlasticTask","robolab-FoodPacking2CansTask","robolab-FruitsOnPlate3Task","robolab-ReorientWhiteMugsTask","robolab-RubiksCubeLeftOfBowlTask","robolab-ToolOrganizationTask","volleybots-drone_volleyball_1v1","wheeledlab-rw-courtyard","wheeledlab-rw-hairpins"],"unscored":0,"tokens":16134808.702380951,"usd":17.603452380952383},{"key":"sol","name":"GPT-6.2 Sol","vendor":"openai","agent":"Codex","effort":"xhigh","note":null,"earlier":false,"solved":["go2_push-quadruped_push_recovery","omnidrones-drone_payload_hover","reflexbench-cup_ball_catching","robocasa-LoadDishwasher","robodojo-match_and_pick_from_conveyor","robodojo-plug_in_charger","robolab-BlockStackingSpecifiedOrderTask","robolab-FoodPacking2CansTask","robolab-FruitsOnPlate3Task","robolab-ReorientWhiteMugsTask","robolab-RubiksCubeLeftOfBowlTask","robolab-WhiteMugInCenterOfTableTask","volleybots-drone_volleyball_solo_juggle","wheeledlab-rw-courtyard","wheeledlab-rw-gate-dock","wheeledlab-rw-hairpins","wheeledlab-rw-parallel-park","wheeledlab-rw-twin-beam"],"unscored":0,"tokens":28971760.845238097,"usd":74.27761904761904},{"key":"old_opus","name":"Claude Opus 5.5","vendor":"anthropic","agent":"Claude Code","effort":"xhigh","note":"earlier run","earlier":true,"solved":["ai_cps-22","omnidrones-drone_inverted_pendulum_tracking","omnidrones-drone_payload_hover","reflexbench-cup_ball_catching","robocasa-OrganizeMugsByHandle","robodojo-match_and_pick_from_conveyor","robolab-FoodPacking2CansTask","robolab-FruitsOnPlate3Task","robolab-ToolOrganizationTask","robolab-WhiteMugInCenterOfTableTask","volleybots-drone_volleyball_1v1","wheeledlab-rw-courtyard","wheeledlab-rw-hairpins","wheeledlab-rw-parallel-park","wheeledlab-rw-reverse-bay","wheeledlab-rw-twin-beam"],"unscored":0,"tokens":37182370.8452381,"usd":93.36678571428573},{"name":"GPT-6 Astra","agent":"Codex","effort":"xhigh","solved":["ai_cps-24","robocasa-CloseDrawer","robocasa-CoffeeSetupMug","robocasa-NavigateKitchen","robolab-WhiteMugInCenterOfTableTask","robodojo-plug_in_charger","robodojo-match_and_pick_from_conveyor","robocasa-LoadDishwasher","robolab-FoodPacking2CansTask","robolab-RubiksCubeLeftOfBowlTask","robolab-FruitsOnPlate3Task","robolab-BlockStackingSpecifiedOrderTask","robolab-ClutterPlasticTask","wheeledlab-rw-courtyard","wheeledlab-rw-hairpins","volleybots-drone_volleyball_1v1"],"tokens":11198566.05952381,"usd":118.00949285714289},{"key":"dsflash","name":"DeepSeek V4.1 Flash 1017","vendor":"deepseek","agent":"Claude Code","effort":"xhigh","note":null,"earlier":false,"solved":["robolab-BlockStackingSpecifiedOrderTask","robolab-FruitsOnPlate3Task","robolab-RubiksCubeLeftOfBowlTask"],"unscored":0,"tokens":42239152.702380955,"usd":3.0430952380952383},{"key":"kimi","name":"Kimi K3.1 Pro","vendor":"moonshot","agent":"Claude Code","effort":"max","note":null,"earlier":false,"solved":["robodojo-match_and_pick_from_conveyor","robolab-FruitsOnPlate3Task"],"unscored":0,"tokens":29229303.57142857,"usd":6.379761904761905},{"name":"Kimi K3","agent":"Claude Code","effort":"xhigh","solved":["robocasa-CloseDrawer","wheeledlab-rw-courtyard"],"tokens":23765076.96491228,"usd":7.4296578947368435},{"name":"Gemini 3.8 Flash","agent":"Antigravity","effort":"high","solved":["robodojo-match_and_pick_from_conveyor"],"tokens":3602220.5,"usd":0.7938214673809524},{"key":"old_glm","name":"GLM-5.3 Flash","vendor":"zhipu","agent":"Claude Code","effort":"max","note":"earlier run","earlier":true,"solved":["robocasa-CloseDrawer"],"unscored":0,"tokens":16792194.44047619,"usd":1.1527380952380952},{"key":"hy4","name":"Hy4","vendor":"tencent","agent":"Claude Code","effort":"high","note":null,"earlier":false,"solved":["wheeledlab-rw-courtyard"],"unscored":0,"tokens":39580142.5952381,"usd":2.0141666666666667}];

const zh=document.documentElement.lang.startsWith("zh");
// Explicitly identify the three first-release reference points. The `earlier`
// field on Opus/GLM refers to the run record, not the first-release comparison.
const referenceNames = new Set(['GPT-6 Astra','Kimi K3','Gemini 3.8 Flash']);
// The article leaderboard mirrors all 14 configurations shown on the homepage:
// 11 from the current round plus three earlier comparison results.
const displayRows = rows;
const familyByName = {'GPT-6 Astra':'openai','Kimi K3':'moonshot','Gemini 3.8 Flash':'google'};
rows.forEach(m=>{ if(!m.vendor && familyByName[m.name]) m.vendor=familyByName[m.name]; });
function controls(id,labels,draw){
 const parent=document.getElementById(id);
 labels.forEach((label,i)=>{
  const button=document.createElement('button');
  button.textContent=label;
  button.onclick=()=>{
   [...parent.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   draw(i);
  };
  parent.append(button);
 });
 parent.firstElementChild.click();
}
const plot = document.getElementById('resource-plot');
const detail = document.getElementById('plot-detail');
const colors = {openai:'#3264c8',anthropic:'#c56b3e',google:'#16877d',moonshot:'#8261b4',deepseek:'#5366a8',tencent:'#bd276c',zhipu:'#a47b2b'};
const familyNames = zh ? {openai:'OpenAI',anthropic:'Anthropic',google:'Google',moonshot:'Moonshot',deepseek:'DeepSeek',tencent:'Tencent',zhipu:'Zhipu'} : {openai:'OpenAI',anthropic:'Anthropic',google:'Google',moonshot:'Moonshot',deepseek:'DeepSeek',tencent:'Tencent',zhipu:'Zhipu'};
function svgNode(tag, attributes, label) {
 const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
 for (const [key, value] of Object.entries(attributes)) node.setAttribute(key,value);
 if (label) node.textContent = label;
 return node;
}
function modelKey(m) {
 return m.key || m.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}
const familyDistributions = [
 {family:'openai',total:35,domains:{'Manipulation':18,'Mobile manipulation':8,'Locomotion':1,'Driving':5,'Aerial':3},embodiments:{'Fixed-base arms':13,'Dual-arm / dexterous hands':5,'Mobile manipulators':8,'Quadrupeds':1,'Wheeled vehicles':5,'Drones':3}},
 {family:'anthropic',total:29,domains:{'Manipulation':14,'Mobile manipulation':5,'Locomotion':1,'Driving':5,'Aerial':4},embodiments:{'Fixed-base arms':11,'Dual-arm / dexterous hands':3,'Mobile manipulators':5,'Wheel-legged / hybrid':1,'Wheeled vehicles':5,'Drones':4}},
 {family:'google',total:30,domains:{'Manipulation':12,'Mobile manipulation':8,'Locomotion':1,'Driving':5,'Aerial':4},embodiments:{'Fixed-base arms':11,'Dual-arm / dexterous hands':1,'Mobile manipulators':8,'Quadrupeds':1,'Wheeled vehicles':5,'Drones':4}},
 {family:'deepseek',total:3,domains:{'Manipulation':3},embodiments:{'Fixed-base arms':3}},
 {family:'moonshot',total:4,domains:{'Manipulation':2,'Mobile manipulation':1,'Driving':1},embodiments:{'Fixed-base arms':1,'Dual-arm / dexterous hands':1,'Mobile manipulators':1,'Wheeled vehicles':1}},
 {family:'zhipu',total:1,domains:{'Mobile manipulation':1},embodiments:{'Mobile manipulators':1}},
 {family:'tencent',total:1,domains:{'Driving':1},embodiments:{'Wheeled vehicles':1}},
];
const distributionCategories = {
 domain:[
  {en:'Manipulation',zh:'操作',color:'#4267b2'},
  {en:'Mobile manipulation',zh:'移动操作',color:'#2a8c7d'},
  {en:'Locomotion',zh:'足式运动',color:'#cf8a35'},
  {en:'Driving',zh:'驾驶',color:'#8066b1'},
  {en:'Aerial',zh:'空中任务',color:'#2b9eb3'},
 ],
 embodiment:[
  {en:'Fixed-base arms',zh:'固定基座机械臂',color:'#4267b2'},
  {en:'Dual-arm / dexterous hands',zh:'双臂／灵巧手',color:'#8066b1'},
  {en:'Mobile manipulators',zh:'移动操作机器人',color:'#2a8c7d'},
  {en:'Humanoids',zh:'人形机器人',color:'#cf8a35'},
  {en:'Quadrupeds',zh:'四足机器人',color:'#936a45'},
  {en:'Wheel-legged / hybrid',zh:'轮足／混合形态',color:'#64798c'},
  {en:'Wheeled vehicles',zh:'轮式车辆',color:'#c76055'},
  {en:'Drones',zh:'无人机',color:'#2b9eb3'},
 ]
};
function renderDistribution(kind, legendId, chartId, detailId) {
 const categories=distributionCategories[kind];
 const label=entry=>zh?entry.zh:entry.en;
 const legend=document.getElementById(legendId);
 legend.replaceChildren(...categories.map(entry=>{
  const item=document.createElement('span');item.className='distribution-key';
  const swatch=document.createElement('i');swatch.style.setProperty('--slice-color',entry.color);
  item.append(swatch,document.createTextNode(label(entry)));return item;
 }));
 const target=document.getElementById(chartId);
 const detail=document.getElementById(detailId);
 let selectedSector=null;
 target.replaceChildren(...familyDistributions.map(family=>{
  const card=document.createElement('article');card.className='distribution-card';
  const title=document.createElement('h4');title.textContent=familyNames[family.family]||family.family;
  const total=document.createElement('p');total.className='distribution-total';
  total.textContent=zh?`${family.total} 道不同任务`:`${family.total} unique tasks`;
  const svg=svgNode('svg',{viewBox:'0 0 120 120',role:'img','aria-label':`${familyNames[family.family]||family.family}: ${family.total} ${zh?'道不同任务':'unique tasks'}`});
  const counts=family[kind==='domain'?'domains':'embodiments'];
  let angle=-Math.PI/2;
  for(const entry of categories){
   const count=counts[entry.en]||0;
   if(!count)continue;
   const next=angle+Math.PI*2*count/family.total;
   const x1=60+50*Math.cos(angle),y1=60+50*Math.sin(angle),x2=60+50*Math.cos(next),y2=60+50*Math.sin(next);
   const large=next-angle>Math.PI?1:0;
   const sector=count===family.total
    ?svgNode('circle',{cx:60,cy:60,r:50,fill:entry.color,stroke:'#fff','stroke-width':1.2})
    :svgNode('path',{d:`M 60 60 L ${x1} ${y1} A 50 50 0 ${large} 1 ${x2} ${y2} Z`,fill:entry.color,stroke:'#fff','stroke-width':1.2});
   const percent=Math.round(100*count/family.total);
   const familyLabel=familyNames[family.family]||family.family;
   const detailText=zh?`${familyLabel} · ${label(entry)}：${count}/${family.total} 道（${percent}%）`:`${familyLabel} · ${label(entry)}: ${count}/${family.total} tasks (${percent}%)`;
   sector.setAttribute('tabindex','0');sector.setAttribute('role','button');sector.setAttribute('class','pie-sector');
   sector.setAttribute('aria-label',detailText);sector.setAttribute('aria-pressed','false');
   sector.append(svgNode('title',{},detailText));
   const selectSector=()=>{
    if(selectedSector){selectedSector.classList.remove('is-selected');selectedSector.setAttribute('aria-pressed','false');}
    selectedSector=sector;sector.classList.add('is-selected');sector.setAttribute('aria-pressed','true');detail.textContent=detailText;
   };
   sector.addEventListener('click',selectSector);
   sector.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selectSector();}});
   svg.append(sector);angle=next;
  }
  card.append(title,total,svg);return card;
 }));
}
renderDistribution('domain','domain-legend','domain-pies','domain-detail');
renderDistribution('embodiment','embodiment-legend','embodiment-pies','embodiment-detail');

controls('plot-metric',zh?['总 Token / 题','费用 / 题']:['Total tokens / task','Cost / task'],index=>{
 const key = index ? 'usd' : 'tokens';
 const format = value => index ? '$'+value.toFixed(value<1?2:0) : (value/1e6).toFixed(1)+'M';
 const values = displayRows.map(m=>Math.log10(m[key]));
 const low = Math.min(...values)-0.07;
 const high = Math.max(...values)+0.09;
 const x = value => 66+542*(Math.log10(value)-low)/(high-low);
 const y = rate => 272-rate/35*224;
 const svg = svgNode('svg',{viewBox:'0 0 638 328',role:'group','aria-label':zh?'成功率与推理资源散点图':'Success rate and inference resource scatter plot'});
 for (const tick of [0,10,20,30]) {
  svg.append(svgNode('line',{x1:66,x2:608,y1:y(tick),y2:y(tick)}),svgNode('text',{x:56,y:y(tick)+5,'text-anchor':'end'},tick+'%'));
 }
 const ticks = index ? [1,3,10,30,100,200] : [4e6,8e6,15e6,30e6,45e6];
 for (const tick of ticks) {
  if(x(tick)<66||x(tick)>608) continue;
  svg.append(svgNode('line',{x1:x(tick),x2:x(tick),y1:48,y2:272}),svgNode('text',{x:x(tick),y:298,'text-anchor':'middle'},format(tick)));
 }
 svg.append(svgNode('text',{x:66,y:26},zh?'任务成功率':'Task success rate'),
   svgNode('text',{x:337,y:323,'text-anchor':'middle'},index?(zh?'每题费用（对数刻度）':'Cost per task (log scale)'):(zh?'每题总 Token（对数刻度）':'Total tokens per task (log scale)')));
 const legend=document.getElementById('plot-legend');
 legend.replaceChildren();
 for(const [family,color] of Object.entries(colors)){
  if(!displayRows.some(m=>m.vendor===family)) continue;
  const item=document.createElement('span'); item.className='family-key';
  const dot=document.createElement('i'); dot.style.setProperty('--family-color',color);
  item.append(dot,document.createTextNode(familyNames[family])); legend.append(item);
 }

 detail.textContent=zh?'选择图中一点，查看模型、通过题数、成功率、Token、费用与 CLI。':'Select a point to see model, solved tasks, success rate, tokens, cost, and CLI.';
 displayRows.forEach(m=>{
  const rate=100*m.solved.length/84;
  const family=familyNames[m.vendor]||m.vendor|| (zh?'未分类':'Unclassified');
  const metricLabel=index ? (zh?'每题费用 $'+m.usd.toFixed(2):'$'+m.usd.toFixed(2)+' per task') : (zh?'每题总 Token '+format(m.tokens):format(m.tokens)+' total tokens per task');
  const label=[m.name,family,m.solved.length+'/84',rate.toFixed(1)+'%',metricLabel,m.agent||''].filter(Boolean).join(' · ');
  const fill=colors[m.vendor]||'#667085';
  const point=svgNode('circle',{cx:x(m[key]),cy:y(rate),r:7.5,fill:fill,stroke:'#ffffff','stroke-width':2,tabindex:0,role:'button','aria-label':label});
  point.append(svgNode('title',{},label));
  for(const event of ['pointerenter','focus','click']) point.addEventListener(event,()=>{detail.innerHTML=''; const strong=document.createElement('strong');strong.textContent=m.name; const meta=document.createElement('span');meta.textContent=`${family} · ${m.solved.length}/84 (${rate.toFixed(1)}%)`; const resource=document.createElement('span');resource.textContent=`${metricLabel} · $${m.usd.toFixed(2)} / task · ${m.agent||'CLI'}`;detail.append(strong,meta,resource);});
  svg.append(point);
 });
 plot.replaceChildren(svg);
});
controls('sort',zh?['按成功率','按 Token 用量','按费用']:['Success rate','Tokens per task','Cost per task'],index=>{
 const data=[...displayRows];
 if(index) data.sort((a,b)=>index===1?a.tokens-b.tokens:a.usd-b.usd);
 document.getElementById('rankings').replaceChildren(...data.map(m=>{
  const row=document.createElement('tr');
  const model = row.insertCell();
  const name = document.createElement('strong');
  name.textContent = m.name;
  const meta = document.createElement('small');
  meta.textContent = [m.agent, m.effort].filter(Boolean).join(' · ');
  model.append(name, meta);
  const score = row.insertCell();
  score.className = 'score';
  const rate = document.createElement('strong');
  rate.textContent = (100*m.solved.length/84).toFixed(1)+'%';
  const count = document.createElement('small');
  count.textContent = m.solved.length+'/84';
  const bar = document.createElement('progress');
  bar.max = 84;
  bar.value = m.solved.length;
  bar.setAttribute('aria-label', zh ? '完成题数' : 'Tasks solved');
  score.append(rate, count, bar);
  row.insertCell().textContent = (m.tokens/1e6).toFixed(1)+'M';
  row.insertCell().textContent = '$'+m.usd.toFixed(2);
  return row;
 }));
});
const topThreeTasks = [
 {key:'catching',label:zh?'接住下落的球':'Catch a falling ball',analysis:zh?'三条轨迹都接住了同一实例中的球，判分均通过。Astra 先预测下落球的拦截位置，再调整杯口姿态并持续修正；Fable 在完成拦截后较快进入水平保持姿态；Neon 先估算接球中心，随后利用陀螺仪反馈修正杯口角度。它们的共同点是接球后仍要稳定持球，差别在于如何组织拦截和后续保持。':'All three runs catch the ball in the same task instance and pass verification. Astra predicts the interception point, levels the cup, and keeps correcting its pose. Fable moves into a level hold soon after the catch. Neon estimates the catch center, then uses gyro feedback to trim the cup orientation. Catching is only the first step: each run must also keep the ball seated, but the trajectories organize interception and stabilization differently.'},
 {key:'blocks',label:zh?'按序堆积木':'Stack blocks in order',analysis:zh?'三者都按红、蓝、绿、黄的顺序完成同一座积木塔。Astra 做一次视角校准后，按较直接的抓取和放置顺序推进；Fable 先用小幅移动校准腕部相机，再在蓝块和红块对齐时做毫米级修正；Neon 也先校准坐标，但之后频繁分段调整位置。终点相同，轨迹显示的区别主要在定位和修正的粒度。':'All three build the same tower in red, blue, green, yellow order. After a brief camera calibration, Astra follows a relatively direct sequence of grasps and placements. Fable first tests the wrist-camera axes, then makes millimeter-scale corrections while aligning the blue block over the red one. Neon also calibrates coordinates, but uses many smaller positional adjustments afterward. They reach the same verified arrangement with different amounts of localization and correction.'},
 {key:'juggle',label:zh?'无人机颠球':'Drone juggling',analysis:zh?'三条轨迹都通过了判分：Astra 和 Fable 各记录 13 次有效触球，Neon 记录 12 次。Astra 用较少的控制调用推进连续击球；Fable 开始阶段多次单步调整，后面转为较长的保持动作；Neon 的动作备注按试探、定位、击球和保持等阶段组织。触球数和调用数只描述这三次运行，不能据此给模型整体效率排名。':'All three runs pass verification: Astra and Fable record 13 valid hits each, while Neon records 12. Astra advances through the rally with fewer control calls. Fable starts with many one-step corrections, then switches to longer holds. Neon’s action notes are organized into phases such as probing, positioning, striking, and holding. Hit and call counts describe these three runs only; they do not establish a general efficiency ranking.'},
];
const topThreeModels = [
 {key:'astra',label:'GPT‑6.2 Astra'},
 {key:'fable',label:'Claude Fable 5.2'},
 {key:'neon',label:'Gemini 4 Neon'}
];
const topThreeMedia = {
 catching:{astra:'/assets/recordings/v2/top-three/astra-catching.mp4',fable:'/assets/recordings/v2/top-three/fable-catching.mp4',neon:'/assets/recordings/v2/top-three/neon-catching.mp4'},
 blocks:{astra:'/assets/recordings/v2/top-three/astra-block-stack.mp4',fable:'/assets/recordings/v2/top-three/fable-block-stack.mp4',neon:'/assets/recordings/v2/top-three/neon-block-stack.mp4'},
 juggle:{astra:'/assets/recordings/v2/juggle-astra.mp4',fable:'/assets/recordings/v2/juggle.mp4',neon:'/assets/recordings/v2/juggle-neon.mp4'},
};
let activeTopTask=0,activeTopModel=0;
function drawTopThree(){
 const task=topThreeTasks[activeTopTask],model=topThreeModels[activeTopModel],src=topThreeMedia[task.key][model.key];
 document.getElementById('top-three-analysis').textContent=task.analysis;
 const panel=document.getElementById('top-three-player');panel.replaceChildren();
 const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='metadata';video.src=src;
 const cap=document.createElement('p');cap.textContent=model.label+' · '+task.label+(zh?' · 成功轨迹':' · successful run');panel.append(video,cap);
}
controls('top-three-task-controls',topThreeTasks.map(x=>x.label),i=>{activeTopTask=i;drawTopThree();});
controls('top-three-controls',topThreeModels.map(x=>x.label),i=>{activeTopModel=i;drawTopThree();});
const archive = document.getElementById('rw-archive');
const archivePath = archive.getAttribute('href');
function linkToArchivedSection() {
 const anchor = document.getElementById(location.hash.slice(1));
 archive.href = archivePath + (anchor?.tagName === 'SPAN' && anchor.parentElement === archive.parentElement.parentElement ? location.hash : '');
}
window.addEventListener('hashchange', linkToArchivedSection);
linkToArchivedSection();
})();
