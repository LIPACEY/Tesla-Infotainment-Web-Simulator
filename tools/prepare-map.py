"""Build the two local vector extracts. These extracts require no network or map API.
Usage: python tools/prepare-map.py DIRECTORY_WITH_PBF [hf|sh]
Requires Python 3, osmium, shapely. Coordinates are local metric offsets,
with east to the right and south down, rounded to 0.5 m.
"""
import base64
import collections
import gzip
import json
import math
from pathlib import Path
import sys
import osmium
from shapely import LineString, Polygon, box, from_wkb

OUT = Path(__file__).resolve().parents[1] / "public" / "assets" / "map"
AREAS = {
    'hf': ('anhui', 117.34254, 31.80278, 8400),
    'sh': ('shanghai', 121.44600, 31.22410, 14300)
}
CLASSES = ['motorway', 'trunk', 'primary', 'secondary', 'tertiary',
           'unclassified', 'residential', 'living_street', 'service',
           'pedestrian', 'footway', 'cycleway', 'path']
RANKS = {c: i for i, c in enumerate(CLASSES)}
LAND = {'grass': 1, 'meadow': 1, 'garden': 1, 'park': 1, 'forest': 1,
        'wood': 1, 'grassland': 1, 'recreation_ground': 1, 'cemetery': 1,
        'water': 2, 'reservoir': 2, 'riverbank': 2, 'basin': 2,
        'retail': 3, 'commercial': 3, 'residential': 4, 'industrial': 4}
PLACES = {'hospital': 1, 'clinic': 1, 'university': 2, 'school': 2, 'college': 2,
          'bank': 3, 'parking': 4, 'fuel': 15, 'charging_station': 5, 'mall': 6,
          'hotel': 7, 'attraction': 8, 'museum': 8, 'park': 9,
          'station': 10, 'suburb': 11, 'town': 11, 'village': 12, 'neighbourhood': 12,
          'quarter': 12, 'car': 13, 'theatre': 14, 'townhall': 14, 'library': 14}

class Extract(osmium.SimpleHandler):
    def __init__(self,key):
        super().__init__()
        self.key=key
        self.region,self.lon,self.lat,self.radius=AREAS[key]
        self.mlon=111319.5*math.cos(math.radians(self.lat))
        # Retain the surrounding arterial network as map context when the
        # route view makes room for the directions panel on the left.
        self.extent=self.radius*2+800
        self.clip=box(-self.extent,-self.extent,self.extent,self.extent)
        self.names=['']
        self.nameid={'':0}
        self.roads=[]
        self.land=[]
        self.water=[]
        self.places=[]
        self.seen=set()
        self.wkb=osmium.geom.WKBFactory()

    def name(self, label):
        if label not in self.nameid:
            self.nameid[label]=len(self.names)
            self.names.append(label)
        return self.nameid[label]

    def xy(self,lon,lat):
        return ((lon-self.lon)*self.mlon, (self.lat-lat)*110900.)

    def label(self,t,x,y):
        name=t.get('name:zh') or t.get('name')
        if not name or len(name)>24 or not any('\u4e00'<=c<='\u9fff' for c in name):
            return
        dist=max(abs(x),abs(y))
        if dist>self.radius: return
        kind=next((PLACES[t.get(k)] for k in ['amenity','shop','tourism','leisure','railway','place']
                   if t.get(k) in PLACES),0)
        if dist>4900 and kind not in (1,2,6,8,9,10,11,12):return
        if not kind and not (t.get('landuse') or t.get('building') or t.get('office')):return
        k=(name,round(x/160),round(y/160))
        if k in self.seen:return
        self.seen.add(k)
        self.places.append([round(x*2),round(y*2),kind,self.name(name)])

    def node(self,n):
        if n.tags.get('name'):
            self.label(n.tags,*self.xy(n.location.lon,n.location.lat))

    def way(self,w):
        t=w.tags
        road=t.get('highway','')
        category=RANKS.get(road.removesuffix('_link'),-1)
        land=next((LAND[t.get(k)] for k in ['natural','leisure','landuse','waterway']
                   if t.get(k) in LAND),0)
        if t.get('building') and not land: land=5
        stream=t.get('waterway') in ['stream','river','canal','drain','ditch']
        if len(w.nodes)<2 or (category<0 and not land and not stream and 'name' not in t):return
        first=w.nodes[0]
        if not first.location.valid(): return
        x,y=self.xy(first.lon,first.lat)
        d=max(abs(x),abs(y))
        if d>self.extent+3500 and not stream and land!=2:return
        if d>self.radius+400 and not stream and land not in (1,2) and not (0<=category<=4):return
        if d>4000 and (category>=8 or land==5) and 'name' not in t:return
        pts=[self.xy(p.lon,p.lat) for p in w.nodes if p.location.valid()]
        if len(pts)<2:return
        if category>=0 and t.get('area')!='yes':
            if d>6600 and category>=7 or d>3500 and category>=8 or d>1700 and category>=9:return
            label=t.get('name:zh') or t.get('name') or ''
            one=t.get('oneway') or ('yes' if road=='motorway' or t.get('junction')=='roundabout' else 'no')
            if one=='-1': pts.reverse()
            flags=int(one in ('yes','1','true','-1')) | (2 if road.endswith('_link') else 0)
            if t.get('bridge','no')!='no':flags|=4
            if t.get('tunnel','no')!='no':flags|=8
            if t.get('access') in ('private','no') or t.get('motor_vehicle')=='no':flags|=16
            for line in self.lines(pts):
                self.roads.append([category,self.name(label),flags,*line])
            return
        if d<self.radius+400 and t.get('name'):
            self.label(t,sum(p[0] for p in pts)/len(pts),sum(p[1] for p in pts)/len(pts))
        if stream:
            for line in self.lines(pts):
                self.water.append([{'river':16,'canal':10,'stream':6}.get(t.get('waterway'),3),*line])
        if not land or len(pts)<4 or pts[0]!=pts[-1]: return
        self.poly(land,pts,d)

    def lines(self,pts):
        line=LineString(pts)
        if not self.clip.covers(line):
            line=line.intersection(self.clip)
        for item in getattr(line,'geoms',[line]):
            if item.is_empty or item.geom_type!='LineString':continue
            yield [round(v*2) for pt in item.coords for v in pt]

    def poly(self,kind,pts,d):
        if kind==5 and d>2500:return
        if kind in (3,4) and d>4100:return
        p=Polygon(pts)
        if p.is_empty or not self.clip.intersects(p):return
        if p.area < (60 if d<2300 else 1250):return
        if not p.is_valid:p=p.buffer(0)
        p=p.simplify(1.2 if d<2400 else 4 if d<self.radius else 12).intersection(self.clip)
        for shape in getattr(p,'geoms',[p]):
            if shape.geom_type!='Polygon' or shape.is_empty:continue
            self.land.append([kind,*[round(v*2) for pt in list(shape.exterior.coords)[:-1] for v in pt]])

    def area(self,a):
        if a.from_way() or a.tags.get('natural')!='water':return
        try:
            poly=from_wkb(self.wkb.create_multipolygon(a))
        except (RuntimeError,ValueError):return
        for geom in poly.geoms:
            pts=[self.xy(*p) for p in geom.exterior.coords]
            if len(pts)>3:self.poly(2,pts,0)

    def export(self,root):
        pbf=root/(self.region+'.osm.pbf')
        self.apply_file(str(pbf),locations=True)
        content={'origin':[self.lon,self.lat],'extent':self.extent,'radius':self.radius,'names':self.names,
                 'roads':self.roads,'land':self.land,'water':self.water,'places':self.places}
        raw=json.dumps(content,ensure_ascii=False,separators=(',',':')).encode()
        encoded=base64.b64encode(gzip.compress(raw,compresslevel=9,mtime=0)).decode()
        OUT.mkdir(parents=True,exist_ok=True)
        target=OUT/(self.key+'.js')
        # A script envelope lets the offline page open over file:// with no XHR.
        target.write_text('// © OpenStreetMap contributors · ODbL 1.0 · see SOURCES.md\n'
                          f'window.Model3MapData("{self.key}","{encoded}");\n',encoding='utf-8')
        print(self.key, {k:len(v) for k,v in content.items() if type(v)==list},len(raw),len(encoded),flush=True)

if __name__=='__main__':
    for key in sys.argv[2:] or AREAS:
        Extract(key).export(Path(sys.argv[1]))
