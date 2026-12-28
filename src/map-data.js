/* Shared geographic calibration for the parked view and map renderer. */
const HF_ROTATION = -Math.atan2(.51565,.02536);
const HF_SCALE = Math.hypot(.51565,.02536) / 2;
const CITIES = {
  nearby:{label:'当前位置附近',city:'附近',angle:0,scale:.32,favorites:[]},
  hf:{label:'合肥包河', city:'合肥市', angle:HF_ROTATION, scale:HF_SCALE,
      favorites:['合肥南站','合肥市滨湖医院','包河花园A区','滨湖会展中心','包河汽车城','塘西河公园']},
  sh:{label:'上海静安', city:'上海市', angle:0,scale:.195,
      favorites:['静安寺','静安嘉里中心','南京西路','人民广场','上海站','外滩','东方明珠电视塔']},
};
// Supplement the sparse business and road labels around the Baohe interchange.
// Based on the parked screen reference. Reproject into map space on initialization.
const local = (px,py)=>{
  const u=(px-1114)/HF_SCALE,v=(py-533)/HF_SCALE;
  const c=Math.cos(HF_ROTATION),s=Math.sin(HF_ROTATION);
  return [Math.round(u*c+v*s),Math.round(-u*s+v*c)];
};
const HF_LABELS = [
  [1316,90,3,'合肥科技农村商业|银行(义兴分理处)'],
  [1226,154,0,'义兴文化科技楼'], [1412,194,0,'东利新村'],
  [1333,242,0,'泰合大厦'], [1396,341,0,'华天大厦'],
  [1503,286,0,'方程豹'], [1160,367,0,'招商东望府'],
  [1334,386,0,'合肥包河|保时捷中心'], [1267,463,0,'合肥包河|仰望中心'],
  [1409,469,0,'上汽荣威|体验中心'], [1499,429,14,'安徽省汽车|应用研究会'],
  [1210,525,0,'理想汽车(合肥|包河零售中心)'], [1410,528,0,'广汽丰田'],
  [1170,584,0,'安徽风之星二手车|市场管理有限公司'],
  [1342,580,13,'安徽孚迪汽车|销售有限公司'], [1428,638,4,'停车场'],
  [1261,716,13,'瑞信尊选|二手车广场'], [1148,773,0,'长城汽车·哈弗皮|卡·销售服务店'],
  [1342,798,0,'长润大厦'], [1323,846,0,'众望小区'],
  [1162,862,0,'长白山路|人才公寓'],[1423,868,14,'玉东楼'],
  [649,304,0,'合肥公交集团|第一巴士公司'],
  [647,129,12,'小谷村'],[742,148,12,'刘采'],[865,344,12,'小郢'],[858,392,12,'顾冲'],
  [1001,697,12,'东李村'],[1311,604,12,'大塘店'],[1430,725,12,'院塘村'],[1058,885,12,'塘头吴'],
].map(([x,y,kind,caption])=>({xy:local(x,y),kind,caption,name:caption.replace('|','')}));
export {HF_ROTATION,HF_SCALE,CITIES,local,HF_LABELS};
