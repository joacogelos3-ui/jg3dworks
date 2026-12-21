"""Build language-independent related designs from vehicle, equipment and family.
For unusual new parts, add a slug to GROUPS or set model['matches'] to a
space-separated list of keys. Explicit matches replace automatic detection.
Use v: for vehicles and d: for devices. Never infer compatibility from a
negative statement in a description or from translated marketing keywords.
"""
import re
import unicodedata

GROUPS = {
 'v:gol1':'gol-g1-20 gol-g1-52-nano g1-w4 g1-old g1-pro g1-console-old g1-console-pro g1-dual-old gol-ash-ft gol-ash-oct ash-inj ash-w4 ash-ecu ash-nano ash-pro',
 'v:gol2':'gol-g2-injepro gol-g2-ft450 g2-radio',
 'v:gol3':'gol-g3-ft300 gol-g3-octtane gol-g3-ft470 g3-clip g3-usb g3-450 g3-inj g3-nano-v1 g3-ft-clips g34-wb02 g3-din',
 'v:gol4':'g4-w4 g4-nano g34-wb02',
 'v:chev91':'chevette-octtane chevette-injepro-ecu chevette-injepro-wb chev91-ft',
 'v:chev82':'chev82-nano chev-inj-vent chev-gear cv-ft-wide cv-old',
 'v:chev73':'ch-mini ch-nano',
 'chevette':'chevette-52 chevette-octtane chevette-injepro-ecu chevette-injepro-wb chevette-nano-air chev-ft-pro chev91-ft chev82-nano chev-inj-vent chev-gear cv-ft-wide ch-mini cv-old ch-nano cv-ft',
 'v:civiceg':'civic-eg civic-eg-1-din eg-ek-ft',
 'v:mk3':'mk3-pro mk3-nano golf-mk3-w4',
 'v:mk4':'mk4-nano mk4-52 mk45-nano golf-w4',
 'v:8v':'audi-8v audi-8v-nano',
 'v:e36':'e36-nano-clasica e36-nano-pro',
 'v:e30':'e30-nano e30-1din-52mm',
 'bmw':'e36-nano-clasica e36-nano-pro e46 e34-nano e30-nano e30-1din-52mm',
 'audi':'audi-b8 audi-8v audi-8v-nano audi-8l',
 'golf':'golf mk3-pro mk3-nano golf-mk3-w4 mk4-nano mk4-52 mk45-nano golf-w4 mk5-nano',
 'd:nano':'nano-columna audi-8l golf jeep civic-eg audi-8v-nano ft600-universal nano-articulado e36-nano-pro chevette-nano-air gol-g1-52-nano mk3-pro g1-pro g1-console-pro chev-ft-pro mx120 chev91-ft chev82-nano gol-ash-ft up-amarok cv-ft-wide ash-ecu ch-nano ash-pro e46 g4-nano mk5-nano audi-b8 e34-nano e30-nano mk3-nano ft550-pro nano-pro-solo mk4-nano mk45-nano polo-6r-nano civic-eg-1-din',
 'd:classic':'nano-columna jeep ft600-universal nano-articulado e36-nano-clasica g1-old g1-console-old mx120 g1-dual-old gol-ash-ft g3-nano-v1 cv-old ash-nano g34-wb02 ft-nano-arm ft-column-wb vw-round g2-radio ft600-wb nano-wb02',
 'd:52':'audi-8v chevette-52 gol-g1-52-nano g1-dual-old ep3-52 corsa52 mk4-52 e30-1din-52mm',
 'd:inj':'gol-g2-injepro chevette-injepro-ecu chevette-injepro-wb g3-usb chev-inj-vent escort-inj g3-inj ash-inj inj-fixed inj-arm',
 'd:wide':'injepro-wide t20k',
 'd:mini':'chevette-injepro-wb ch-mini t20k inj-fixed inj-arm inj-mini',
 'injepro':'injepro-wide t20k ch-mini inj-mini inj-fixed inj-arm chevette-injepro-ecu chevette-injepro-wb',
 'd:w4':'chevette-octtane w4-columna w4-articulado golf-mk3-w4 g1-w4 ash-w4 golf-w4 g4-w4 fixed-w4',
 'd:oct':'gol-g3-octtane gol-ash-oct chevette-octtane',
 'octtane':'w4-columna w4-articulado fixed-w4 gol-g3-octtane gol-ash-oct chevette-octtane',
 'd:ft470':'gol-g3-ft470 ft470-44 ft470-17',
 'd:ft450':'gol-g2-ft450 jeep gol-g1-20 ft600-universal chev-ft-pro jig-ft g3-450 chev91-ft g3-ft-clips cv-ft-wide ash-ecu cv-ft g3-din 300zx-din eg-ek-ft ft600-wb ft550-pro ft-bottom model-121',
 'd:ft300':'gol-g3-ft300 gol-g1-20 ft600-universal g3-clip gol-ash-ft chev-gear cv-ft ft200-visor',
 'd:ft500':'gol-g3-ft300 gol-g1-20 ft600-universal g3-clip gol-ash-ft chev-gear cv-ft ft-nano-arm 300zx-din',
 'd:ft600':'ft600-universal jig-ft cv-ft-wide ash-ecu ft600-wb ft-bottom',
 'd:superseal':'jig-ft amp-kit ss-15',
 'connectors':'amp-kit ss-15 mx120 sicma24 ft470-44 jig-ft',
 'ecumaster':'sicma24 usb-can adu7 emu-old',
 'motec':'motec-arm motec-column',
 'motorsport':'cage gopro38 motec-column motec-arm adu7 ft-switch race-visors usb-can emu-old ft470-17 ft200-visor',
 'cage':'cage gopro38 motec-column',
 'starlink':'star-roof star-directv',
 'marine':'marine-keys marine-cover model-122 model-123',
 'hvac':'jeep-gear acdelco ford-gear model-137 model-138 model-143',
 'repair':'picasso jeep-gear acdelco ford-gear model-137 model-138 model-143 rocam yz150 subaru-gc8 abarth-canards',
 'battery':'model-128 model-133 model-136 model-139 model-141 model-142',
 'makita':'model-136 model-140 model-141 model-142',
 'milwaukee':'model-128 model-133',
 'storage':'grinder model-126 model-127 model-129 model-132 model-135',
 'karcher':'model-125 model-130 model-131 model-134',
 'shop':'model-124 model-125 model-126 model-127 model-128 model-129 model-130 model-131 model-132 model-133 model-134 model-135 model-136 model-139 model-140 model-141 model-142 grinder star-roof star-directv',
 'vent':'abarth-canards subaru-gc8 audi-8v mk4-52 ep3-52 corsa52 chevette-52',
 'generic':'nano-columna nano-articulado nano-pro-solo nano-wb02 w4-columna w4-articulado fixed-w4 inj-arm inj-fixed inj-mini t20k injepro-wide ft-bottom model-121 ft600-universal ft550-pro ft600-wb ft-nano-arm ft200-visor ft-column-wb ft470-17',
 'single':'nano-columna nano-articulado nano-pro-solo nano-wb02 inj-mini ft-bottom model-121 ft470-17',
 'din':'civic-eg-1-din e30-1din-52mm g3-din 300zx-din g2-radio',
}
RULES = {
 'v:gol1':r'gol (?:g1|quadrado)', 'v:gol2':'gol g2', 'v:gol3':'gol g3', 'v:gol4':'gol g4',
 'v:civiceg':'civic eg', 'v:e30':'e30', 'v:e36':'e36', 'v:8v':'a3 8v',
 'v:mk3':'golf mk3', 'v:mk4':'golf mk4', 'bmw':'bmw','golf':'golf','audi':'audi',
 'chevette':'chevette','v:chev91':'chevette 1991 1994','v:chev82':'chevette 1982 1993',
 'd:nano':r'nano (?:pro|v2)|nanopro', 'd:52':r'52 ?mm',
 'd:inj':r't(?:3000|4000|5000|3k)', 'd:mini':r'wb mini|wideband mini',
 'd:w4':'w4','d:oct':'octtane t[123]', 'd:superseal':'superseal (?:26|34)',
 'd:ft450':r'ft ?(?:450|550)', 'd:ft470':'ft ?470','d:ft600':'ft ?600',
 'd:ft500':r'ft ?(?:400|500)', 'd:ft300':r'ft ?(?:300|350)',
 'generic':'universal', 'din':'[12] ?din', 'vent':r'vent pod|rejilla',
 **{key:key for key in ('starlink','milwaukee','makita','karcher','ecumaster','motec','injepro','octtane')},
}
def tags(m):
    if 'matches' in m:
        return set(m['matches'].split())
    found = {k for k,v in GROUPS.items() if m['slug'] in v.split()}
    if not found:
        raw = ' '.join([m['catalog'],m['short'][0],str(m['tag'])]).lower()
        text = re.sub('[^a-z0-9]+',' ',unicodedata.normalize('NFKD',raw).encode('ascii','ignore').decode())
        found = {k for k,r in RULES.items() if re.search(r'\b(?:'+r+r')\b',text)}
        if 'd:nano' not in found and re.search(r'nano (?:v1|clasica|antiga)|wb ?o?0?2 nano',text):
            found.add('d:classic')
    # Derive uncommon chassis codes for future matches, even on older designs.
    title = (m['short'][0]+' '+str(m['tag'])).lower()
    for code in re.findall(r'\b(?:e30|e34|e36|e46|ep3|300zx|gc8|mk[3457]|6r|8l|b8|xj|tj)\b',title):
        if code.startswith('mk') and 'golf' not in title: continue
        found.add('v:'+code)
    return found

def rank(a,b):
    common=a & b
    if {'d:nano','d:classic'} <= (a|b) and not common & {'d:nano','d:classic'}:
        return -1,''
    car=any(t.startswith('v:') for t in common)
    device=any(t.startswith('d:') for t in common)
    family=common-{'single','generic','shop','din','vent','repair','motorsport'}
    if car and device: return 120,'both'
    if car:
        # Prefer an accessory over an alternative ECU that needs a different cutout.
        ecu={'d:ft450','d:ft470','d:ft300','d:ft500','d:ft600','d:inj','d:oct'}
        if a & ecu and b & ecu: return 70,'vehicle'
        return 95,'vehicle'
    if device and 'generic' in b: return 85+5*('single' in b),'device'
    if device and 'connectors' in b: return 83,'device'
    if not device and common & {'bmw','golf','audi'}: return 40,'other'
    if family and not device: return 60,'family'
    if device: return 54,'device' if 'generic' in a or 'connectors' in a else 'other'
    if common & {'motorsport','repair','vent'}: return 35,'family'
    if 'shop' in common: return 20,'more'
    return 0,'more'

LABELS = {
 'both':('Mismo auto y equipo','Mesmo carro e equipamento','Same car and equipment'),
 'vehicle':('Mismo vehículo','Mesmo veículo','Same vehicle'),
 'device':('Equipo relacionado','Equipamento relacionado','Related equipment'),
 'family':('Diseño similar','Projeto semelhante','Similar design'),
 'other':('Otro vehículo','Outro veículo','Other vehicle'),
 'more':('Más del catálogo','Mais do catálogo','More designs'),
}
def plan(models,items):
    profiles={m['slug']:tags(m) for m in models}
    picks={}
    incoming=dict.fromkeys(profiles,0)
    choices={}
    for m in models:
        k=m['slug']
        options={}
        for b in models:
            key=b['slug']
            if k==key: continue
            score,label=rank(profiles[k],profiles[key])
            if score<0: continue
            if score==0 and items[b['catalog']]['t']!=items[m['catalog']]['t'] and key not in m.get('related',[]): continue
            if label=='device' and any(t.startswith('d:ft') or t=='d:inj' for t in profiles[k]&profiles[key]):
                score+=6
            score+=4*(key in m.get('related',[]))
            score+=2*('din' in profiles[k]&profiles[key])
            options[key]=(score,label,items[b['catalog']]['d'],key)
        choices[k]=options
        picks[k]=sorted(options,key=options.get,reverse=True)[:4]
        for key in picks[k]: incoming[key]+=1
    # Give isolated designs an incoming link from the closest relevant page.
    for target in sorted(incoming):
        if incoming[target]: continue
        swaps=[]
        for src,options in choices.items():
            if target not in options or options[target][0]<20: continue
            for old in picks[src]:
                if incoming[old]<2 or options[old][0]>=95: continue
                loss=options[old][0]-options[target][0]
                if loss<=42 and not ('d:52' in profiles[src] and 'd:52' in profiles[old] and 'd:52' not in profiles[target]): swaps.append((loss,-options[target][0],src,old))
        if swaps:
            _,_,src,old=min(swaps)
            picks[src].remove(old)
            picks[src].append(target)
            incoming[target]+=1
            incoming[old]-=1
    return {k:[(key,choices[k][key][1]) for key in sorted(v,key=choices[k].get,reverse=True)] for k,v in picks.items()}
