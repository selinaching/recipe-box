(function(){
'use strict';

var DEFAULT_FOOD_TREE = [
  {name:'猪肉', emoji:'🥓', bg:'#F7D8D2', items:['五花肉','猪里脊','排骨','猪绞肉','猪蹄','培根火腿']},
  {name:'鸡肉', emoji:'🍗', bg:'#F8E3C8', items:['鸡胸肉','鸡腿肉','鸡翅','全鸡','鸡绞肉']},
  {name:'牛肉', emoji:'🥩', bg:'#F2D0CC', items:['牛里脊','牛腩','牛排','牛绞肉']},
  {name:'海鲜水产', emoji:'🦐', bg:'#D6EAEA', items:['虾','鱼','贝类','蟹','鱿鱼']},
  {name:'蔬菜', emoji:'🥬', bg:'#DFEEDA', items:['菠菜','生菜','番茄','西兰花','土豆','南瓜','蘑菇','青椒','胡萝卜','白菜','黄瓜','茄子','洋葱']},
  {name:'蛋奶豆制品', emoji:'🥚', bg:'#F8EBC9', items:['鸡蛋','豆腐','牛奶','芝士','酸奶','淡奶油']},
  {name:'米面主食', emoji:'🍚', bg:'#EFE4D2', items:['米饭','面条','意面','面粉','燕麦','面包']},
  {name:'其他', emoji:'🍽️', bg:'#E7E1D8', items:['水果','坚果','调味料']}
];
var DEFAULT_METHODS = ['电饭锅','炒','煎炸','蒸','煮炖','烤','凉拌','免开火','空气炸锅','微波炉','饺子馅'];
/* v37 内置 24 种饺子馅种子数据：打开即在，一次注入后可自由删除 */
var BUILTIN_JIAOZI24 = {"recipes":[{"title":"猪肉白菜馅","methods":["饺子馅"],"ingredients":["猪肉馅300g","白菜250g","葱姜水60ml","生抽2勺","蚝油1勺","盐半勺","香油1勺"],"steps":["肉馅分3次打入葱姜水搅上劲","白菜剁碎加盐杀水后挤干，再和肉馅拌匀","馅发黏、白菜干爽不出水"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"猪肉韭菜馅","methods":["饺子馅"],"ingredients":["猪肉馅300g","韭菜200g","生抽2勺","蚝油1勺","盐半勺","香油1勺","白胡椒少许"],"steps":["韭菜切碎先拌香油锁水","肉馅调好底味，最后把韭菜拌进去","韭菜翠绿、肉馅有黏性不出汤"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"猪肉芹菜馅","methods":["饺子馅"],"ingredients":["猪肉馅300g","芹菜200g","葱姜水50ml","生抽2勺","蚝油1勺","盐半勺","香油1勺"],"steps":["芹菜焯10秒切碎挤水","肉馅打入葱姜水，最后加芹菜碎拌匀","芹菜香明显、馅料湿润不流汤"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"三鲜虾仁馅","methods":["饺子馅"],"ingredients":["虾仁150g","猪肉馅200g","鸡蛋2个","韭菜100g","生抽1勺","盐半勺","香油1勺"],"steps":["虾仁切大粒，鸡蛋炒碎放凉，韭菜拌香油后再和肉馅一起拌","虾仁有颗粒、鸡蛋不热、韭菜不出水"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"虾仁玉米馅","methods":["饺子馅"],"ingredients":["虾仁200g","猪肉馅200g","玉米粒100g","胡萝卜50g","生抽1勺","蚝油1勺","盐少许"],"steps":["虾仁一半剁碎一半切粒，玉米沥干水，和肉馅顺一个方向搅匀","馅鲜甜、玉米颗粒明显不水塌"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"鲅鱼韭菜馅","methods":["饺子馅"],"ingredients":["鲅鱼肉300g","韭菜150g","葱姜水80ml","盐半勺","白胡椒少许","香油1勺"],"steps":["鱼肉去刺剁泥，分次打入葱姜水搅上劲，韭菜拌香油后最后加入","鱼馅细腻发黏、韭菜清香不抢味"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"牛肉洋葱馅","methods":["饺子馅"],"ingredients":["牛肉馅300g","洋葱150g","葱姜水50ml","生抽2勺","蚝油1勺","黑胡椒半勺"],"steps":["牛肉馅分次打入葱姜水到发黏","洋葱切碎挤掉多余汁水，再拌进牛肉馅","牛肉湿润有黏性、洋葱香不出水"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"牛肉芹菜馅","methods":["饺子馅"],"ingredients":["牛肉馅300g","芹菜200g","葱姜水70ml","生抽2勺","盐半勺","香油1勺"],"steps":["牛肉先调味打水到发黏","芹菜焯10秒切碎挤干，最后一起拌","芹菜脆香、牛肉不干不散"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"羊肉胡萝卜馅","methods":["饺子馅"],"ingredients":["羊肉馅300g","胡萝卜200g","葱姜水70ml","生抽2勺","孜然粉少许","香油1勺"],"steps":["胡萝卜擦丝后剁碎","羊肉打入葱姜水到发黏，最后加胡萝卜和少许孜然拌匀","羊肉不膻、胡萝卜清甜、馅抱团"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"鸡肉香菇馅","methods":["饺子馅"],"ingredients":["鸡肉馅300g","鲜香菇150g","胡萝卜50g","生抽1勺","蚝油1勺","香油1勺"],"steps":["香菇切丁先炒软放凉","鸡肉馅调好底味，再加入香菇丁拌匀","香菇有颗粒、鸡肉馅不干散"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"猪肉香菇馅","methods":["饺子馅"],"ingredients":["猪肉馅300g","香菇150g","葱姜水50ml","生抽2勺","蚝油1勺","盐半勺"],"steps":["香菇切丁炒出香味","肉馅打水上劲，放凉后再拌入香菇","肉馅发黏、香菇丁清楚、酱香明显"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"香菇青菜馅","methods":["饺子馅"],"ingredients":["青菜300g","香菇150g","鸡蛋2个","粉丝50g","盐半勺","香油1勺"],"steps":["青菜焯水挤干切碎，香菇炒香，鸡蛋炒碎放凉后三者混合","素馅干爽、青菜不出水、鸡蛋碎明显"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"韭菜鸡蛋馅","methods":["饺子馅"],"ingredients":["韭菜250g","鸡蛋3个","粉丝50g","盐半勺","香油1勺","白胡椒少许"],"steps":["鸡蛋炒碎放凉，粉丝泡软切碎，韭菜拌香油后再混合调味","韭菜翠绿、鸡蛋不热、馅料干爽"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"西葫芦鸡蛋馅","methods":["饺子馅"],"ingredients":["西葫芦300g","鸡蛋3个","虾皮1勺","盐半勺","香油1勺","白胡椒少许"],"steps":["西葫芦擦丝加盐杀水挤干，和鸡蛋碎、虾皮一起拌","西葫芦不出水、鸡蛋碎明显、馅料松散"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"胡萝卜粉丝馅","methods":["饺子馅"],"ingredients":["胡萝卜250g","鸡蛋3个","木耳50g","粉丝50g","生抽1勺","香油1勺"],"steps":["胡萝卜擦丝炒软，粉丝泡软切碎，鸡蛋木耳一起拌入","粉丝吸汁、胡萝卜软香、素馅不散"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"莲藕猪肉馅","methods":["饺子馅"],"ingredients":["猪肉馅300g","莲藕200g","葱姜水50ml","生抽2勺","盐半勺","香油1勺"],"steps":["莲藕切小丁","肉馅打水调味，最后加入莲藕丁拌匀","莲藕脆口、肉馅发黏、颗粒明显"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"酸菜猪肉馅","methods":["饺子馅"],"ingredients":["猪肉馅300g","酸菜250g","葱姜水50ml","生抽1勺","白胡椒少许","香油1勺"],"steps":["酸菜冲洗挤干切碎","肉馅调底味，酸菜最后拌入","酸菜干爽、酸香明显、馅料不稀"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"茴香猪肉馅","methods":["饺子馅"],"ingredients":["猪肉馅300g","茴香200g","生抽2勺","蚝油1勺","盐半勺","香油1勺"],"steps":["茴香切碎先拌香油","肉馅先调味上劲，最后混合","茴香味清楚、馅料抱团不出汤"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"豆角猪肉馅","methods":["饺子馅"],"ingredients":["猪肉馅300g","豆角250g","生抽2勺","蚝油1勺","盐半勺","香油1勺"],"steps":["豆角焯熟切碎，放凉后和调好味的猪肉馅拌匀","豆角熟香、肉馅抱团、包起来不散"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"玉米猪肉馅","methods":["饺子馅"],"ingredients":["猪肉馅300g","玉米粒150g","胡萝卜50g","生抽2勺","蚝油1勺","香油1勺"],"steps":["玉米粒沥干，胡萝卜切碎，肉馅调味后加入拌匀","玉米甜香、颗粒清爽、馅料不水"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"黄瓜鸡蛋馅","methods":["饺子馅"],"ingredients":["黄瓜300g","鸡蛋3个","粉丝50g","盐半勺","香油1勺","白胡椒少许"],"steps":["黄瓜擦丝加盐杀水挤干，鸡蛋炒碎放凉，再加粉丝拌匀","黄瓜清爽、水分少、鸡蛋碎分明"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"番茄鸡蛋馅","methods":["饺子馅"],"ingredients":["番茄2个","鸡蛋3个","粉丝60g","盐半勺","糖少许","香油1勺"],"steps":["番茄去皮切丁炒干水汽，鸡蛋炒碎，粉丝吸住汁水后混合","番茄有味不流水、粉丝吸汁"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"菠菜豆腐馅","methods":["饺子馅"],"ingredients":["菠菜250g","老豆腐200g","鸡蛋2个","粉丝50g","盐半勺","香油1勺"],"steps":["菠菜焯水挤干切碎，豆腐压碎炒干水汽，和鸡蛋粉丝混合","菠菜不出水、豆腐松散、馅料清爽"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]},{"title":"虾皮鸡蛋馅","methods":["饺子馅"],"ingredients":["鸡蛋4个","虾皮2勺","粉丝60g","葱花适量","盐少许","香油1勺"],"steps":["鸡蛋炒碎放凉，虾皮小火炒香，粉丝切碎后一起拌匀","虾皮香、鸡蛋碎干爽、粉丝吸味"],"note":"饺子馅 · 出自微信公众号「花花养康」24种饺子馅合集。","sourceUrl":"https://mp.weixin.qq.com/s/W_AQlGVgV26TL_u-vnVOcQ","sourcePlatform":"微信公众号","tags":["饺子馅"]}]};

var SAMPLES = [
  {
    title:'番茄炒蛋', minutes:8, baseServings:2, favorite:true,
    foods:['蔬菜/番茄','蛋奶豆制品/鸡蛋'], methods:['炒'], tags:['快手','下饭'],
    ingredients:[{n:'番茄',q:2,u:'个',t:'main'},{n:'鸡蛋',q:3,u:'个',t:'main'},{n:'小葱',q:1,u:'根',t:'se'},{n:'白糖',q:1,u:'茶匙',t:'se'},{n:'食用油',q:1,u:'汤匙',t:'se'},{n:'盐',q:null,u:'',t:'se'}],
    steps:['番茄顶部划十字，开水烫 30 秒后去皮切块；鸡蛋打散加一小勺水。','热锅倒油，蛋液下锅稍凝固就快速划散，盛出备用。','锅里再放少许油，下番茄块中火炒出汁，加白糖和少许盐。','倒回鸡蛋翻匀，撒葱花出锅。'],
    note:'番茄去皮口感更软；蛋液里加一点水，炒出来会更嫩。'
  },
  {
    title:'蒜蓉炒生菜', minutes:6, baseServings:2, favorite:false,
    foods:['蔬菜/生菜'], methods:['炒'], tags:['快手','素食'],
    ingredients:[{n:'生菜',q:1,u:'颗',t:'main'},{n:'蒜',q:3,u:'瓣',t:'se'},{n:'蚝油',q:1,u:'汤匙',t:'se'},{n:'食用油',q:1,u:'汤匙',t:'se'},{n:'盐',q:null,u:'',t:'se'}],
    steps:['生菜掰开洗净，甩干水分；蒜切末。','热锅下油和蒜末，小火爆香。','转大火下生菜，快速翻炒 30 秒至刚塌软。','沿锅边淋蚝油，翻匀立刻关火。'],
    note:'全程大火快炒，出锅前才调味，不然会出水。'
  },
  {
    title:'菠菜蛋花汤', minutes:10, baseServings:2, favorite:false,
    foods:['蔬菜/菠菜','蛋奶豆制品/鸡蛋'], methods:['煮炖'], tags:['清淡','暖胃'],
    ingredients:[{n:'菠菜',q:150,u:'g',t:'main'},{n:'鸡蛋',q:1,u:'个',t:'main'},{n:'姜',q:2,u:'片',t:'se'},{n:'香油',q:1,u:'茶匙',t:'se'},{n:'盐',q:null,u:'',t:'se'}],
    steps:['菠菜洗净切段，开水焯 20 秒去草酸后捞出。','锅中加水与姜片烧开，下菠菜煮 1 分钟。','蛋液打散，边搅边细细淋入，形成蛋花。','加盐调味，关火淋香油。'],
    note:'淋蛋液时火调小、水流别太急，蛋花才漂亮。'
  },
  {
    title:'电饭锅排骨焖饭', minutes:45, baseServings:3, favorite:false,
    foods:['猪肉/排骨','米面主食/米饭','蔬菜/胡萝卜'], methods:['电饭锅'], tags:['一锅出','懒人'],
    ingredients:[{n:'排骨',q:400,u:'g',t:'main'},{n:'大米',q:2,u:'杯',t:'main'},{n:'胡萝卜',q:1,u:'根',t:'main'},{n:'生抽',q:2,u:'汤匙',t:'se'},{n:'老抽',q:1,u:'茶匙',t:'se'},{n:'姜',q:3,u:'片',t:'se'},{n:'冰糖',q:1,u:'茶匙',t:'se'}],
    steps:['排骨冷水下锅焯去血沫，沥干；胡萝卜切丁。','排骨加生抽、老抽、冰糖、姜片抓匀，腌 10 分钟。','大米洗净放入电饭锅，加正常煮饭量的水，铺上排骨和胡萝卜丁。','按下煮饭键，跳闸后再焖 10 分钟，拌匀即可。'],
    note:'水比平时少一点点，因为排骨会出汁。'
  },
  {
    title:'红烧五花肉', minutes:60, baseServings:3, favorite:false,
    foods:['猪肉/五花肉'], methods:['煮炖'], tags:['下饭','硬菜'],
    ingredients:[{n:'五花肉',q:500,u:'g',t:'main'},{n:'冰糖',q:20,u:'g',t:'se'},{n:'生抽',q:2,u:'汤匙',t:'se'},{n:'老抽',q:1,u:'汤匙',t:'se'},{n:'料酒',q:2,u:'汤匙',t:'se'},{n:'姜',q:4,u:'片',t:'se'},{n:'八角',q:1,u:'个',t:'se'}],
    steps:['五花肉切 3 cm 方块，冷水下锅加姜片料酒焯 3 分钟，洗净沥干。','锅里少油下冰糖，小火炒到枣红色，立刻下肉块翻炒上色。','加生抽、老抽、料酒、八角，倒热水没过肉面。','大火烧开转小火盖盖炖 40 分钟，开盖收汁到浓稠挂勺。'],
    note:'炒糖色别过头，发苦就没救了；中途一定加热水。'
  },
  {
    title:'酥炸猪里脊', minutes:25, baseServings:2, favorite:false,
    foods:['猪肉/猪里脊'], methods:['煎炸'], tags:['宴客','香脆'],
    ingredients:[{n:'猪里脊',q:300,u:'g',t:'main'},{n:'鸡蛋',q:1,u:'个',t:'main'},{n:'淀粉',q:3,u:'汤匙',t:'se'},{n:'面包糠',q:60,u:'g',t:'se'},{n:'料酒',q:1,u:'汤匙',t:'se'},{n:'盐',q:null,u:'',t:'se'},{n:'食用油',q:null,u:'',t:'se'}],
    steps:['里脊切 1 cm 厚片，用刀背拍松，加料酒和盐腌 15 分钟。','按淀粉、蛋液、面包糠的顺序依次裹匀。','油烧到六成热（筷子周围冒小泡），下肉片中火炸 2 分钟定型。','捞出升温复炸 30 秒至金黄，沥油后切条。'],
    note:'复炸一次才脆；一次别下太多，油温会掉。'
  },
  {
    title:'电饭锅盐焗鸡', minutes:50, baseServings:4, favorite:false,
    foods:['鸡肉/全鸡'], methods:['电饭锅'], tags:['一锅出','宴客'],
    ingredients:[{n:'三黄鸡',q:1,u:'只',t:'main'},{n:'盐焗鸡粉',q:1,u:'包',t:'se'},{n:'姜',q:5,u:'片',t:'se'},{n:'小葱',q:3,u:'根',t:'se'},{n:'食用油',q:1,u:'汤匙',t:'se'}],
    steps:['整鸡处理干净擦干，内外抹匀盐焗鸡粉和少许油，腌 20 分钟。','电饭锅底铺满姜片和葱段，把鸡整只放进去。','按煮饭键，跳闸后保温再焖 15 分钟。','取出稍放凉，撕块或斩件，淋锅里的鸡汁。'],
    note:'锅底一定要铺满葱姜，防粘还增香。'
  },
  {
    title:'香煎鸡胸肉', minutes:18, baseServings:2, favorite:false,
    foods:['鸡肉/鸡胸肉'], methods:['煎炸'], tags:['高蛋白','备餐'],
    ingredients:[{n:'鸡胸肉',q:2,u:'块',t:'main'},{n:'橄榄油',q:1,u:'汤匙',t:'se'},{n:'黑胡椒',q:null,u:'',t:'se'},{n:'盐',q:null,u:'',t:'se'},{n:'柠檬',q:0.5,u:'个',t:'se'},{n:'蒜',q:2,u:'瓣',t:'se'}],
    steps:['鸡胸横刀片成两片，用刀背拍松，两面抹盐和黑胡椒。','平底锅倒油，中火下蒜瓣和鸡胸，每面煎 3 分钟不要频繁翻动。','关火盖盖焖 3 分钟，用余温把中心焖熟。','取出静置 3 分钟再切，挤柠檬汁。'],
    note:'拍松和静置是嫩的关键，煎完别马上切。'
  },
  {
    title:'蒜香黄油虾', minutes:15, baseServings:2, favorite:false,
    foods:['海鲜水产/虾'], methods:['煎炸'], tags:['快手','高蛋白'],
    ingredients:[{n:'大虾',q:300,u:'g',t:'main'},{n:'黄油',q:20,u:'g',t:'se'},{n:'蒜',q:4,u:'瓣',t:'se'},{n:'柠檬',q:0.5,u:'个',t:'se'},{n:'黑胡椒',q:null,u:'',t:'se'},{n:'盐',q:null,u:'',t:'se'}],
    steps:['虾去壳开背去虾线，用厨房纸吸干水分，撒盐和黑胡椒。','平底锅融化黄油，小火爆香蒜末至微金黄。','转中火下虾，两面各煎约 1 分钟至变色卷曲。','挤柠檬汁，翻匀后立刻关火装盘。'],
    note:'虾一定要擦干，否则会出水变成煮虾。'
  },
  {
    title:'奶油蘑菇意面', minutes:20, baseServings:2, favorite:false,
    foods:['米面主食/意面','蔬菜/蘑菇','蛋奶豆制品/淡奶油'], methods:['煮炖'], tags:['西式','一人食'],
    ingredients:[{n:'意面',q:180,u:'g',t:'main'},{n:'口蘑',q:150,u:'g',t:'main'},{n:'淡奶油',q:120,u:'ml',t:'main'},{n:'蒜',q:2,u:'瓣',t:'se'},{n:'帕玛森芝士',q:20,u:'g',t:'main'},{n:'橄榄油',q:1,u:'汤匙',t:'se'},{n:'盐',q:null,u:'',t:'se'}],
    steps:['烧一大锅水，加盐，按包装时间把意面煮到略偏硬，留半碗面汤。','口蘑切片，蒜切末；锅中橄榄油炒香蒜末，下蘑菇炒到出水收干。','倒淡奶油小火煮 2 分钟，加芝士碎和少许面汤调成浓稠酱汁。','意面下锅翻匀，盐和黑胡椒调味，收汁后盛盘。'],
    note:'面汤里的淀粉能让酱汁挂在面上，别倒掉。'
  },
  {
    title:'南瓜浓汤', minutes:25, baseServings:3, favorite:false,
    foods:['蔬菜/南瓜','蔬菜/洋葱','蛋奶豆制品/牛奶'], methods:['煮炖'], tags:['暖胃','素食'],
    ingredients:[{n:'南瓜',q:400,u:'g',t:'main'},{n:'洋葱',q:0.5,u:'个',t:'main'},{n:'牛奶',q:200,u:'ml',t:'main'},{n:'黄油',q:15,u:'g',t:'se'},{n:'盐',q:null,u:'',t:'se'},{n:'黑胡椒',q:null,u:'',t:'se'}],
    steps:['南瓜去皮切块，洋葱切丝。','锅中融化黄油，洋葱炒软后下南瓜翻炒 2 分钟。','加水没过食材，盖盖煮 15 分钟至南瓜软烂。','用手持料理棒打细，倒牛奶小火加热，盐和胡椒调味。'],
    note:'想要更顺滑可以过一遍筛；太稠就补一点热水。'
  },
  {
    title:'隔夜燕麦杯', minutes:5, baseServings:1, favorite:false,
    foods:['米面主食/燕麦','蛋奶豆制品/酸奶'], methods:['免开火'], tags:['备餐','早餐'],
    ingredients:[{n:'燕麦片',q:50,u:'g',t:'main'},{n:'牛奶',q:120,u:'ml',t:'main'},{n:'酸奶',q:80,u:'g',t:'main'},{n:'奇亚籽',q:1,u:'茶匙',t:'main'},{n:'蓝莓',q:30,u:'g',t:'main'},{n:'蜂蜜',q:1,u:'茶匙',t:'se'}],
    steps:['燕麦片、奇亚籽和牛奶在密封罐里搅匀。','冷藏静置一夜（至少 4 小时）。','吃之前铺上酸奶，放蓝莓，淋蜂蜜。'],
    note:'水果临吃再放，隔夜会出水影响口感。'
  }
];

/* ================= 主题系统（v26） =================
   默认视觉 = 浅天蓝背景 / 奶油白卡片 / 明黄按钮 / 暖炭黑文字。
   vars 中未列出的变量继承 styles.css :root。字体统一用系统字体，不加载外部字体。 */
var TKEY = 'recipe-box-theme-v1';
var THEMES = [
  { id:'default', name:'明亮 · 暖白', emoji:'☀️', note:'暖白配奶油白，柔和清爽', vars:{
      '--bg':'#F7F2E9','--surface':'#FFFBEF','--surface2':'#F0EADC','--text':'#30302C','--muted':'#74756D',
      '--line':'#E4DAC9','--brand':'#FFE278','--brand-soft':'#FFF3C4','--ok':'#91B87A','--danger':'#EE7461',
      '--brand-ink':'#30302C','--on-brand':'#30302C','--shadow':'0 2px 6px rgba(48,48,44,.06)',
      '--btn-shadow':'0 2px 0 rgba(130,100,20,.12)' } },
  { id:'night', name:'夜间 · 静蓝', emoji:'🌙', note:'暗色背景，夜里看着舒服', vars:{
      '--bg':'#202A33','--surface':'#2A343D','--surface2':'#333F49','--text':'#F2F5F7','--muted':'#A9B5BE',
      '--line':'#3D4A54','--brand':'#FFE278','--brand-soft':'#4A4430','--ok':'#91B87A','--danger':'#EE7461',
      '--brand-ink':'#FFE278','--on-brand':'#30302C','--shadow':'0 2px 6px rgba(0,0,0,.3)',
      '--btn-shadow':'0 2px 0 rgba(0,0,0,.25)' } }
];
var theme = { id:'default' };
function loadTheme(){
  try{
    var raw = localStorage.getItem(TKEY);
    if(raw){ var d = JSON.parse(raw); if(d && d.id) return { id:d.id }; }
  }catch(e){}
  return { id:'default' };
}
function saveTheme(){ try{ localStorage.setItem(TKEY, JSON.stringify(theme)); }catch(e){} }
function themeById(id){ for(var i=0;i<THEMES.length;i++) if(THEMES[i].id===id) return THEMES[i]; return null; }
function applyTheme(){
  var t = themeById(theme.id) || THEMES[0];
  var root = document.documentElement;
  /* 先清掉上一套主题写入的内联变量，再套用新主题，保证未列出的变量回落到 :root */
  if(root.__themeVars){ for(var k in root.__themeVars){ if(Object.prototype.hasOwnProperty.call(root.__themeVars,k)) root.style.removeProperty(k); } }
  root.__themeVars = {};
  Object.keys(t.vars).forEach(function(k){ root.style.setProperty(k, t.vars[k]); root.__themeVars[k]=1; });
  /* 主题 class：供少量无法用变量覆盖的组件样式使用（如滑块轨道） */
  root.setAttribute('data-theme', t.id);
  var mt = document.querySelector('meta[name="theme-color"]');
  if(mt) mt.setAttribute('content', t.vars['--bg'] || '#FAF7F2');
}

var KEY = 'recipe-box-v1';
/* v12 好吃餐厅：默认标签词表与评分维度，用户可在「管理」里任意增减改名 */
var DEFAULT_PLACE_TAGS = ['日料','火锅','西餐','咖啡甜品','中式','烧烤','约会','朋友聚餐','一人食','安静','有包间','适合请客'];
var DEFAULT_PLACE_DIMS = ['口味','环境','服务','性价比'];
var PLACE_PH = ['🍽️','🍜','🍲','🍰','☕','🍻','🥢','🐟','🍕','🥗'];
var state, ui, toastTimer;
var CKEY = 'recipe-box-cloud-v1', CFN = 'recipe-box-data.json', GH_API = 'https://api.github.com';
var cloud, booted = false, cloudTimer = null, cloudBusy = false, cloudPending = null;
var SEASONING = ['盐','海盐','食用盐','白糖','糖','冰糖','红糖','蜂蜜','枫糖',
  '生抽','老抽','酱油','料酒','蚝油','醋','香醋','番茄酱','豆瓣酱','沙拉酱','黄豆酱',
  '黑胡椒','胡椒','白胡椒','五香粉','辣椒粉','花椒','八角','咖喱','鸡精','味精','盐焗鸡粉',
  '香油','芝麻油','食用油','橄榄油','黄油','猪油','辣椒油',
  '淀粉','生粉','面包糠','芝麻','白芝麻',
  '小葱','葱','葱花','香葱','大葱','姜','姜片','姜丝','蒜','蒜末','蒜蓉','蒜瓣',
  '香菜','干辣椒','小米辣','柠檬','柠檬汁'];
var MAIN_OVERRIDE = ['洋葱','面粉','奶粉','蒜苗','蒜薹','韭葱','葱头'];
var COUNT_UNITS = ['个','根','瓣','片','颗','只','块','条','袋','把','茶匙','汤匙','杯','包'];

function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,7); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function clone(o){ return JSON.parse(JSON.stringify(o)); }
function fmt(n){
  if(n===null||n===undefined||n==='') return '';
  var v = Math.round(Number(n)*100)/100;
  return isFinite(v) ? String(v) : '';
}
function pad(n){ return n<10 ? '0'+n : ''+n; }
function fmtStamp(iso){
  if(!iso) return '';
  var d = new Date(iso);
  if(isNaN(d.getTime())) return '';
  return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes());
}
function dateKey(d){ return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
function todayKey(){ return dateKey(new Date()); }
function fmtDay(key){ return Number(key.slice(5,7))+'月'+Number(key.slice(8,10))+'日'; }
function weekdayCN(key){
  var d = new Date(Number(key.slice(0,4)), Number(key.slice(5,7))-1, Number(key.slice(8,10)));
  return ['周日','周一','周二','周三','周四','周五','周六'][d.getDay()];
}
function shiftMonth(mk, delta){
  var d = new Date(Number(mk.slice(0,4)), Number(mk.slice(5,7))-1+delta, 1);
  return d.getFullYear()+'-'+pad(d.getMonth()+1);
}
function daysInMonth(y,m){ return new Date(y, m+1, 0).getDate(); }
function firstWeekday(y,m){ return (new Date(y,m,1).getDay()+6)%7; }

function calcFactor(h,w,age){
  var bmr = 10*Number(w) + 6.25*Number(h) - 5*Number(age) - 161;
  var tdee = bmr * 1.375;
  var f = Math.round((tdee/1900)*100)/100;
  return Math.min(1.2, Math.max(0.7, f));
}
function suggestFactor(){
  var p = state && state.profile ? state.profile : {height:163,weight:45};
  return calcFactor(Number(p.height)||163, Number(p.weight)||45, 30);
}
function profileFactor(){
  var f = state && state.profile ? Number(state.profile.factor) : 0.85;
  return (isFinite(f) && f>0) ? f : 0.85;
}
function guessSeasoning(n){
  n = String(n||'').trim();
  if(!n) return false;
  if(SEASONING.indexOf(n)>-1) return true;
  if(MAIN_OVERRIDE.indexOf(n)>-1) return false;
  return /(姜|蒜|葱花|香葱|小葱|大葱|香菜|八角|花椒|干辣椒|小米辣|胡椒|酱油|蚝油|料酒|香油|橄榄油|食用油|冰糖|蜂蜜|淀粉|生粉|面包糠|鸡精|味精|盐$|糖$|醋$|油$|酱$|粉$)/.test(n);
}
function ingType(ing){
  if(!ing) return 'main';
  if(ing.t==='se' || ing.t==='main') return ing.t;
  return guessSeasoning(ing.n || ing.name) ? 'se' : 'main';
}
function splitIngs(r){
  var main = [], se = [];
  (r.ingredients||[]).forEach(function(x,i){
    var o = { x:x, i:i };
    (ingType(x)==='se' ? se : main).push(o);
  });
  return {main:main, se:se};
}

/* ============ 营养标签知识库（v15，定性、不含任何数值） ============
   依据小红书「高营养食材」笔记的 6 类营养素，只做「有 / 无」的定性判断。
   keys 用于食材名包含匹配（已含常见别名）；不记录、不显示任何含量数值。 */
var NUTRIENT_GROUPS = [
  { key:'fiber', label:'膳食纤维', emoji:'🌾', tip:'燕麦、红薯、玉米、菌菇',
    keys:['燕麦','奇亚籽','红薯','地瓜','紫薯','玉米','苹果','梨','全麦','糙米','黑米','杂粮','藜麦','荞麦',
          '黄豆','黑豆','红豆','绿豆','毛豆','豌豆','西兰花','西蓝花','花椰菜','菜花','胡萝卜','南瓜',
          '香菇','口蘑','蘑菇','金针菇','木耳','秋葵','芹菜','海带','魔芋','牛油果','火龙果','蓝莓'] },
  { key:'vitd', label:'维生素D', emoji:'☀️', tip:'鸡蛋黄、三文鱼、香菇',
    keys:['鸡蛋','蛋黄','三文鱼','鲑鱼','沙丁鱼','秋刀鱼','鲭鱼','金枪鱼','香菇','干香菇','带鱼','鲈鱼','鳕鱼','巴沙鱼','鱼肝油'] },
  { key:'vitc', label:'维生素C', emoji:'🍊', tip:'彩椒、猕猴桃、草莓、番茄',
    keys:['橙','橘','柑橘','柚子','草莓','猕猴桃','奇异果','彩椒','甜椒','红椒','青椒','柿子椒','鲜枣','冬枣',
          '红枣','番茄','西红柿','西兰花','西蓝花','柠檬','生菜','油菜','芥蓝','苦瓜','小白菜','娃娃菜'] },
  { key:'calcium', label:'钙', emoji:'🦴', tip:'牛奶、豆腐、芝麻酱、深绿叶菜',
    keys:['牛奶','酸奶','奶酪','芝士','乳酪','豆腐','豆干','豆皮','豆浆','虾皮','芝麻酱','黑芝麻','芝麻',
          '西蓝花','西兰花','小油菜','油菜','芥蓝','荠菜','苋菜','小鱼干','紫菜','海带'] },
  { key:'protein', label:'蛋白质', emoji:'💪', tip:'鸡蛋、鸡胸肉、鱼虾、豆腐',
    keys:['鸡蛋','蛋白','蛋黄','鸡胸','鸡腿','鸡翅','鸡肉','牛肉','牛里脊','牛腩','猪里脊','排骨','瘦肉',
          '虾','鱼','三文鱼','豆腐','豆干','豆浆','牛奶','酸奶','芝士','奶酪'] },
  { key:'iron', label:'铁', emoji:'🩸', tip:'菠菜、猪肝、黑木耳、牛肉',
    keys:['菠菜','猪肝','鸭血','鸡血','猪血','动物肝','黑木耳','木耳','黄豆','黑豆','牛肉','牛里脊',
          '猪里脊','瘦肉','蛤蜊','花蛤','贝类','芝麻酱','黑芝麻','红豆','樱桃','桂圆'] }
];
function normFood(s){ return String(s==null?'':s).replace(/\s+/g,'').toLowerCase(); }
/* 食材名 -> 命中的营养标签 { key:[食材名,...] }。默认只传主料，调味料量小不计入。 */
function ingredientsNutrients(ings){
  var hits = {};
  (ings||[]).forEach(function(x){
    var raw = (x && typeof x==='object') ? (x.n||x.name) : x;
    var n = normFood(raw);
    if(!n) return;
    NUTRIENT_GROUPS.forEach(function(g){
      for(var i=0;i<g.keys.length;i++){
        if(n.indexOf(g.keys[i])>-1){
          if(!hits[g.key]) hits[g.key]=[];
          if(hits[g.key].indexOf(raw)<0) hits[g.key].push(raw);
          break;
        }
      }
    });
  });
  return hits;
}
function mainIngredients(r){ return splitIngs(r||{}).main.map(function(o){ return o.x; }); }
/* 场景1：一道菜的营养亮点标签 */
function recipeNutritionTags(r){
  var hits = ingredientsNutrients(mainIngredients(r));
  return NUTRIENT_GROUPS.filter(function(g){ return (hits[g.key]||[]).length; })
    .map(function(g){ return {key:g.key,label:g.label,emoji:g.emoji,foods:hits[g.key]}; });
}

/* ============ v19 营养知识库（每100g含量，带数值，每类 11-12 项，按含量降序） ============
   权威来源：
   - 蛋白质 / 钙：用户提供的两张图 + 《中国食物成分表》（第6版）（央视一套科普、百度健康医学科普）。
   - 维生素C：《中国食物成分表标准版》（第6版）/《中国营养科学全书》（第2版），南方医院营养科整理。
   - 膳食纤维：百度健康医学科普（浙江省肿瘤医院专家审阅）。
   - 铁：百度健康医学科普（北京大学人民医院专家审阅）。
   - 维生素D：百度健康医学科普 + 复禾健康（IU÷40 换算为 µg）。
   - 锌：百度健康医学科普（浙江省立同德医院 / 阳山县卫生院专家审阅）。
   - 镁：百度健康医学科普。
   - 钾：百度健康医学科普（复旦大学附属中山医院王健审阅，参考《中国食物成分表》）。
   - 维生素A：百度健康医学科普（视黄醇当量 µg RAE；植物源为 β-胡萝卜素）。
   - 维生素E：民福康 / 复禾健康 / 博禾医生 专家文章。
   每项 food: {n:名称, e:emoji, v:每100g含量}，一律按 v 从高到低排列。数值用于科普对比，不作为摄入建议。 */
var NUTRIENT_KB = [
  { key:'protein', label:'蛋白质', unit:'g', sub:'每100g食物含量 · 从高到低',
    note:'肌肉、皮肤和免疫力的基础。鱼虾肉蛋奶豆都是优质来源；动植物搭配吃，氨基酸更互补。',
    src:'用户营养图 + 《中国食物成分表》第6版',
    foods:[
      {n:'黑豆(干)', e:'🫘', v:36}, {n:'黄豆(干)', e:'🫘', v:35}, {n:'鸡胸肉', e:'🍗', v:24},
      {n:'猪里脊', e:'🥓', v:20.2}, {n:'牛肉', e:'🥩', v:20}, {n:'虾仁', e:'🍤', v:19},
      {n:'豆腐干', e:'⬜', v:16}, {n:'鸭肉(去皮)', e:'🦆', v:15.5}, {n:'鸡蛋', e:'🥚', v:13},
      {n:'燕麦', e:'🌾', v:10}, {n:'豆腐', e:'⬜', v:8}, {n:'纯牛奶', e:'🥛', v:3}
    ]},
  { key:'calcium', label:'钙', unit:'mg', sub:'每100g食物含量 · 从高到低',
    note:'骨骼牙齿的主要成分。奶类、豆制品和绿叶菜是日常主力；虾皮芝麻酱含量高但盐/油也多，别靠它们猛补。',
    src:'用户营养图 + 《中国食物成分表》第6版（央视一套科普）',
    foods:[
      {n:'芝麻酱', e:'🥜', v:1057}, {n:'虾皮', e:'🦐', v:991}, {n:'奶酪', e:'🧀', v:799},
      {n:'芝麻', e:'🌰', v:780}, {n:'海带(干)', e:'🌊', v:348}, {n:'荠菜', e:'🌿', v:294},
      {n:'紫菜', e:'🌿', v:264}, {n:'油菜薹', e:'🥬', v:156}, {n:'豆腐', e:'⬜', v:138},
      {n:'牛奶', e:'🥛', v:120}, {n:'西蓝花', e:'🥦', v:47}, {n:'豆浆', e:'🥤', v:5}
    ]},
  { key:'vitc', label:'维生素C', unit:'mg', sub:'每100g食物含量 · 从高到低',
    note:'帮助抗氧化、促进铁吸收。新鲜果蔬是主力，怕久煮，能生吃的别煮太久。',
    src:'《中国食物成分表》第6版 /《中国营养科学全书》第2版（南方医院营养科整理）',
    foods:[
      {n:'鲜枣', e:'🌰', v:243}, {n:'彩椒', e:'🫑', v:128}, {n:'猕猴桃', e:'🥝', v:62},
      {n:'苦瓜', e:'🥒', v:56}, {n:'西蓝花', e:'🥦', v:51}, {n:'草莓', e:'🍓', v:47},
      {n:'木瓜', e:'🍈', v:43}, {n:'橙子', e:'🍊', v:33}, {n:'柚子', e:'🍊', v:23},
      {n:'柠檬', e:'🍋', v:22}, {n:'番茄', e:'🍅', v:14}, {n:'苹果', e:'🍎', v:4}
    ]},
  { key:'fiber', label:'膳食纤维', unit:'g', sub:'每100g食物含量 · 从高到低',
    note:'促进肠道蠕动、增加饱腹感。全谷物、豆类和蔬果里较多；突然加太多会胀气，记得多喝水。',
    src:'百度健康医学科普（浙江省肿瘤医院专家审阅）',
    foods:[
      {n:'奇亚籽', e:'🌱', v:34.4}, {n:'杏仁', e:'🌰', v:12.5}, {n:'燕麦', e:'🌾', v:10.6},
      {n:'牛油果', e:'🥑', v:6.7}, {n:'豌豆', e:'🫛', v:5.0}, {n:'毛豆', e:'🫛', v:4.5},
      {n:'红薯(带皮)', e:'🍠', v:3.0}, {n:'西蓝花', e:'🥦', v:3.0}, {n:'苹果', e:'🍎', v:2.4},
      {n:'土豆(带皮)', e:'🥔', v:2.2}, {n:'番茄', e:'🍅', v:1.2}, {n:'米饭', e:'🍚', v:0.3}
    ]},
  { key:'iron', label:'铁', unit:'mg', sub:'每100g食物含量 · 从高到低',
    note:'造血必需。红肉、动物血和肝脏里的血红素铁更好吸收；植物铁可搭配维C提升吸收率。',
    src:'百度健康医学科普（北京大学人民医院专家审阅）',
    foods:[
      {n:'黑木耳(干)', e:'🍄', v:97.4}, {n:'蛤蜊', e:'🐚', v:28}, {n:'猪肝', e:'🫀', v:22.6},
      {n:'芝麻', e:'🌰', v:14.6}, {n:'南瓜籽', e:'🎃', v:8.8}, {n:'黄豆', e:'🫘', v:8.2},
      {n:'牡蛎', e:'🦪', v:6.8}, {n:'扁豆', e:'🫘', v:6.2}, {n:'苋菜', e:'🥬', v:5.4},
      {n:'羊肉', e:'🍖', v:3.1}, {n:'菠菜', e:'🥬', v:2.9}, {n:'牛肉', e:'🥩', v:2.6}
    ]},
  { key:'vitd', label:'维生素D', unit:'µg', sub:'每100g食物含量 · 从高到低',
    note:'帮助钙吸收，晒太阳也能合成。天然食物里含量普遍不高，多脂鱼和菌菇相对突出（数值由 IU 换算）。',
    src:'百度健康医学科普 + 复禾健康（IU÷40 换算）',
    foods:[
      {n:'日晒香菇', e:'🍄', v:20}, {n:'三文鱼', e:'🍣', v:13.2}, {n:'干香菇', e:'🍄', v:8.7},
      {n:'金枪鱼', e:'🐟', v:7.0}, {n:'鲭鱼', e:'🐟', v:6.0}, {n:'沙丁鱼', e:'🐠', v:5.0},
      {n:'鸡蛋', e:'🥚', v:2.0}, {n:'牡蛎', e:'🦪', v:2.0}, {n:'猪肝', e:'🫀', v:1.25},
      {n:'虾', e:'🦐', v:0.5}, {n:'牛奶', e:'🥛', v:0.1}
    ]},
  { key:'zinc', label:'锌', unit:'mg', sub:'每100g食物含量 · 从高到低',
    note:'关系到免疫、伤口愈合和味觉。生蚝一骑绝尘，但日常更靠红肉、贝类和坚果稳定供给。',
    src:'百度健康医学科普（浙江省立同德医院等专家审阅）',
    foods:[
      {n:'生蚝', e:'🦪', v:47.3}, {n:'南瓜籽', e:'🎃', v:8}, {n:'山核桃', e:'🌰', v:7},
      {n:'芝麻', e:'🌰', v:6}, {n:'猪肝', e:'🫀', v:5.8}, {n:'牛肉', e:'🥩', v:5},
      {n:'羊肉', e:'🍖', v:4}, {n:'腰果', e:'🌰', v:3.5}, {n:'杏仁', e:'🌰', v:3},
      {n:'燕麦', e:'🌾', v:2.5}, {n:'瘦猪肉', e:'🥓', v:2.5}, {n:'蛤蜊', e:'🐚', v:2.5}
    ]},
  { key:'magnesium', label:'镁', unit:'mg', sub:'每100g食物含量 · 从高到低',
    note:'参与肌肉放松和能量代谢。坚果种子、全谷杂豆和深绿叶菜是主要来源。',
    src:'百度健康医学科普（三甲医院专家审阅）',
    foods:[
      {n:'南瓜籽', e:'🎃', v:590}, {n:'葵花籽仁', e:'🌻', v:325}, {n:'杏仁', e:'🌰', v:270},
      {n:'腰果', e:'🌰', v:260}, {n:'黑巧克力(70%)', e:'🍫', v:230}, {n:'花生', e:'🥜', v:170},
      {n:'黄豆', e:'🫘', v:150}, {n:'黑豆', e:'🫘', v:140}, {n:'糙米', e:'🌾', v:120},
      {n:'菠菜', e:'🥬', v:100}, {n:'牛油果', e:'🥑', v:40}
    ]},
  { key:'potassium', label:'钾', unit:'mg', sub:'每100g食物含量 · 从高到低',
    note:'维持神经肌肉和心脏节律。豆类菌菇含量最高，香蕉其实不算顶尖；肾功能不全者需限钾。',
    src:'百度健康医学科普（复旦大学附属中山医院审阅，参考《中国食物成分表》）',
    foods:[
      {n:'桂圆(干)', e:'🍇', v:1348}, {n:'芸豆(干)', e:'🫘', v:1215}, {n:'扁豆(干)', e:'🫘', v:1070},
      {n:'开心果', e:'🥜', v:970}, {n:'南瓜籽', e:'🎃', v:919}, {n:'赤小豆', e:'🫘', v:860},
      {n:'鹰嘴豆(干)', e:'🫘', v:830}, {n:'绿豆', e:'🫘', v:787}, {n:'牛油果', e:'🥑', v:599},
      {n:'香蕉', e:'🍌', v:256}
    ]},
  { key:'vita', label:'维生素A', unit:'µg', sub:'每100g含量 · 视黄醇当量(RAE) · 从高到低',
    note:'护眼、维持黏膜和免疫。动物肝脏极高，每周少量即可；植物来源按 β-胡萝卜素换算，不会中毒。',
    src:'百度健康医学科普（动物源 RAE / 植物源 β-胡萝卜素，约按 12:1 折算）',
    foods:[
      {n:'羊肝', e:'🫀', v:20972}, {n:'牛肝', e:'🥩', v:20220}, {n:'鸡肝', e:'🐔', v:10414},
      {n:'鹅肝', e:'🦢', v:6100}, {n:'猪肝', e:'🫀', v:4972}, {n:'鸭肝', e:'🦆', v:4675},
      {n:'红薯(红心)', e:'🍠', v:625}, {n:'胡萝卜', e:'🥕', v:344}, {n:'菠菜', e:'🥬', v:243},
      {n:'南瓜', e:'🎃', v:74}, {n:'牛奶', e:'🥛', v:40}
    ]},
  { key:'vite', label:'维生素E', unit:'mg', sub:'每100g食物含量 · 从高到低',
    note:'脂溶性抗氧化剂，保护细胞膜。植物油和坚果是主力；和含脂肪的食物一起吃吸收更好。',
    src:'民福康 / 复禾健康 / 博禾医生 专家文章',
    foods:[
      {n:'葵花籽油', e:'🫒', v:50}, {n:'杏仁', e:'🌰', v:26}, {n:'榛子', e:'🌰', v:15},
      {n:'玉米油', e:'🌽', v:13}, {n:'核桃', e:'🌰', v:6}, {n:'葵花籽', e:'🌻', v:5},
      {n:'花生', e:'🥜', v:4}, {n:'菠菜', e:'🥬', v:2}, {n:'燕麦', e:'🌾', v:1.5},
      {n:'鸡蛋', e:'🥚', v:1}, {n:'苹果', e:'🍎', v:0.3}
    ]},
  { key:'carb', label:'碳水化合物', unit:'g', sub:'每100g含量 · 从高到低',
    note:'健身的主要能量来源。增肌练后适量补碳水帮助恢复；减脂优先选全谷物、薯类等复合碳水，少碰精制糖。数值按干重计，熟米饭会低很多。',
    src:'百度健康医学科普（北京大学人民医院审阅）/ 博禾医生',
    foods:[
      {n:'粉丝(干)', e:'🍜', v:83}, {n:'大米(干)', e:'🍚', v:77}, {n:'面粉(干)', e:'🌾', v:75},
      {n:'曲奇饼干', e:'🍪', v:70}, {n:'红枣(干)', e:'🌰', v:67}, {n:'无花果(干)', e:'🍇', v:64},
      {n:'燕麦(干)', e:'🌾', v:60}, {n:'红豆(干)', e:'🫘', v:60}, {n:'榴莲', e:'🥭', v:28},
      {n:'香蕉', e:'🍌', v:22}, {n:'红薯', e:'🍠', v:20}, {n:'土豆', e:'🥔', v:17}
    ]},
  { key:'fat', label:'脂肪', unit:'g', sub:'每100g含量 · 从高到低',
    note:'增肌减脂都要适量。坚果、深海鱼里的不饱和脂肪更友好；动物油脂和油炸食品饱和脂肪高，注意控制。',
    src:'百度健康医学科普（华中科技大学同济医学院协和医院审阅）/ 民福康',
    foods:[
      {n:'植物油', e:'🫒', v:99}, {n:'猪油', e:'🥓', v:90}, {n:'黄油', e:'🧈', v:81},
      {n:'肥猪肉', e:'🥩', v:80}, {n:'夏威夷果', e:'🌰', v:76}, {n:'核桃', e:'🌰', v:50},
      {n:'炸鸡', e:'🍗', v:40}, {n:'腰果', e:'🌰', v:40}, {n:'五花肉', e:'🥓', v:35},
      {n:'鸡皮', e:'🍗', v:30}, {n:'鸭皮', e:'🦆', v:25}, {n:'油条', e:'🥖', v:20}
    ]},
  { key:'kcal', label:'热量', unit:'kcal', sub:'每100g热量 · 从高到低',
    note:'增肌要看总量，减脂更要留意密度。坚果、奶酪营养密度高适合加餐；油炸和甜点热量高但营养少，别当正餐主力。',
    src:'百度健康医学科普（三甲医院专家审阅）',
    foods:[
      {n:'植物油', e:'🫒', v:900}, {n:'夏威夷果', e:'🌰', v:750}, {n:'黄油', e:'🧈', v:600},
      {n:'薯片', e:'🥔', v:580}, {n:'黑巧克力', e:'🍫', v:570}, {n:'五花肉', e:'🥓', v:520},
      {n:'全脂奶粉', e:'🥛', v:500}, {n:'香肠', e:'🌭', v:480}, {n:'硬质奶酪', e:'🧀', v:450},
      {n:'葡萄干', e:'🍇', v:350}, {n:'熟米饭', e:'🍚', v:116}, {n:'苹果', e:'🍎', v:52}
    ]}
];
function scaleForIng(ing, ratio, f){
  if(ing.q===null||ing.q===undefined||ing.q==='') return null;
  var k = ingType(ing)==='se' ? (0.9 + 0.1*f) : f;
  var v = Number(ing.q) * ratio * k;
  var u = ing.u||'';
  if(COUNT_UNITS.indexOf(u)>-1) return Math.max(0.5, Math.round(v*2)/2);
  if(v>=10) return Math.round(v);
  return Math.round(v*100)/100;
}
function qtyText(ing, ratio, f){
  if(ing.q===null||ing.q===undefined||ing.q==='') return '适量';
  var v = fmt(scaleForIng(ing, ratio, f));
  return (v? v+' ' : '') + (ing.u||'');
}
function friendlySum(a,b){ var s = Number(a)+b; return s>=10 ? Math.round(s) : Math.round(s*100)/100; }

function catState(){
  if(!state.categories || !Array.isArray(state.categories.foods) || !Array.isArray(state.categories.methods)){
    state.categories = { foods: clone(DEFAULT_FOOD_TREE), methods: clone(DEFAULT_METHODS) };
  }
  return state.categories;
}
function foodTree(){ return catState().foods; }
function methods(){ return catState().methods; }
function foodGroup(name){
  var t = foodTree();
  for(var i=0;i<t.length;i++) if(t[i].name===name) return t[i];
  return t[t.length-1] || {name:'其他', emoji:'🍽️', bg:'#E7E1D8', items:[]};
}
function iconFor(r){ return foodGroup(((r.foods||[])[0]||'').split('/')[0]); }
function leaf(f){ var p = String(f||'').split('/'); return p[p.length-1]; }
function methodText(r){ return (r.methods||[]).join(' / ') || '未分类'; }

function defaultState(){
  var now = Date.now();
  return {
    recipes: SAMPLES.map(function(r,i){ var c = clone(r); c.id = 'sample-'+i; c.createdAt = now-i*1000; return c; }),
    checklist: [],
    log: {},
    profile: {height:163, weight:45, factor:calcFactor(163,45,30)},
    categories: { foods: clone(DEFAULT_FOOD_TREE), methods: clone(DEFAULT_METHODS) },
    places: [],
    placeConfig: { tags: clone(DEFAULT_PLACE_TAGS), dims: clone(DEFAULT_PLACE_DIMS) }
  };
}
function load(){
  try{
    var raw = localStorage.getItem(KEY);
    if(raw){
      var d = JSON.parse(raw);
      if(d && Array.isArray(d.recipes)){ d.checklist = Array.isArray(d.checklist)?d.checklist:[]; return d; }
    }
  }catch(e){}
  return defaultState();
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); markDirty(); return true; }catch(e){ toast('保存失败，浏览器存储可能已满'); return false; } }
function recipeById(id){ for(var i=0;i<state.recipes.length;i++) if(state.recipes[i].id===id) return state.recipes[i]; return null; }
function toast(msg, opt){
  var t = document.getElementById('toast');
  t.className = 'toast';
  t.textContent = '';
  t.appendChild(document.createTextNode(msg));
  if(opt && opt.label){
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'toast-act';
    b.setAttribute('data-act', opt.act || 'cook-undo');
    if(opt.id) b.setAttribute('data-id', opt.id);
    b.textContent = opt.label;
    t.appendChild(b);
    t.classList.add('with-act');
  }
  t.classList.add('show');
  clearTimeout(toastTimer);
  var dur = (opt && opt.duration) ? opt.duration : ((opt && opt.label) ? 5000 : 2000);
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, dur);
}
/* 云同步慢操作期间保持提示不消失，直到调用 toastDismiss */
function toastWait(msg){
  var t = document.getElementById('toast');
  t.className='toast'; t.textContent='';
  var spin = document.createElement('span');
  spin.className = 'spin-icon';
  spin.textContent = '◌';
  t.appendChild(spin);
  t.appendChild(document.createTextNode(' '+msg));
  t.classList.add('show');
  clearTimeout(toastTimer);   /* 不设自动消失，由后续 toast / toastDismiss 结束 */
}
function toastDismiss(){
  var t = document.getElementById('toast');
  clearTimeout(toastTimer);
  t.classList.remove('show');
}

function inferFoods(r){
  var out = [];
  (r.ingredients||[]).forEach(function(ing){
    var n = ing.n || '';
    if(!n || ingType(ing)==='se') return;
    foodTree().forEach(function(g){
      g.items.forEach(function(it){
        if((n.indexOf(it)>-1 || it.indexOf(n)>-1) && out.length < 4){
          var v = g.name+'/'+it;
          if(out.indexOf(v)<0) out.push(v);
        }
      });
    });
  });
  return out;
}
/* 关键词表：[默认做法名, 文本命中词]。推断时按「用户当前做法列表」动态匹配，
   所以把「炒」改名成「快炒」后，导入的炒菜仍会归到「快炒」，不会写回已删掉的旧名。*/
var METHOD_KEYS = [
  ['电饭锅','电饭锅'],['空气炸锅','空气炸锅'],['微波炉','微波'],
  ['煎炸','炸'],['煎炸','煎'],['蒸','蒸'],['烤','烤'],['凉拌','凉拌'],
  ['煮炖','炖'],['煮炖','煮'],['炒','炒']
];
function inferMethods(r){
  var text = [r.title, (r.steps||[]).join(' '), r.note||'', (r.tags||[]).join(' ')].join(' ');
  var valid = methods(), out = [];
  METHOD_KEYS.forEach(function(p){
    var want = p[0], kw = p[1];
    if(text.indexOf(kw)<0 || out.length>=3) return;
    var hit = '';
    for(var i=0;i<valid.length;i++){
      var m = valid[i];
      if(m===want){ hit=m; break; }
      if(!hit && (m.indexOf(kw)>-1 || m.indexOf(want)>-1)) hit=m;
    }
    if(hit && out.indexOf(hit)<0) out.push(hit);
  });
  return out;
}
function migrate(){
  var changed = false;
  if(!state.categories || !Array.isArray(state.categories.foods) || !Array.isArray(state.categories.methods)){
    state.categories = { foods: clone(DEFAULT_FOOD_TREE), methods: clone(DEFAULT_METHODS) };
    changed = true;
  }
  /* v36 新增「饺子馅」制作方式：老用户升级时补上；若用户已改名/删掉含「馅」的分类则不再强加 */
  if(state.categories.methods.indexOf('饺子馅') < 0 &&
     !state.categories.methods.some(function(m){ return String(m).indexOf('馅') > -1; })){
    state.categories.methods.push('饺子馅');
    changed = true;
  }
  /* v37 内置 24 种饺子馅：一次性注入，按菜名去重；删除后不复活 */
  if(!state.seededJiaozi24){
    var haveJ = {};
    state.recipes.forEach(function(r){ haveJ[normTitle(r.title)] = true; });
    var nowJ = Date.now();
    (BUILTIN_JIAOZI24.recipes||[]).forEach(function(d, i){
      if(haveJ[normTitle(d.title)]) return;
      var rr = recipeFromAI(d);
      if(rr){ rr.createdAt = nowJ + i; state.recipes.push(rr); haveJ[normTitle(rr.title)] = true; }
    });
    state.seededJiaozi24 = true;
    changed = true;
  }
  var byTitle = {};
  SAMPLES.forEach(function(s){ byTitle[s.title] = s; });
  var oldSample = state.recipes.some(function(r){ return /^sample-\d+$/.test(r.id) && !Array.isArray(r.foods); });
  if(oldSample){
    var favs = {};
    state.recipes.forEach(function(r){ if(/^sample-\d+$/.test(r.id) && r.favorite) favs[r.title] = 1; });
    var mine = state.recipes.filter(function(r){ return !/^sample-\d+$/.test(r.id); });
    var now = Date.now();
    var fresh = SAMPLES.map(function(s,i){ var c = clone(s); c.id='sample-'+i; c.createdAt=now-i*1000; c.favorite=!!favs[s.title]; return c; });
    state.recipes = mine.concat(fresh);
    changed = true;
  }
  state.recipes.forEach(function(r){
    if(typeof r.cookCount!=='number'){ r.cookCount=0; changed=true; }
    if(typeof r.lastCooked!=='string'){ r.lastCooked=''; changed=true; }
    if(!Array.isArray(r.cookLog)){
      var legacy=[], ln=Number(r.cookCount)||0, ld=String(r.lastCooked||'');
      for(var li=0; li<ln; li++) legacy.push({d:ld, src:'legacy'});
      r.cookLog = legacy; changed = true;
    }
    if(!Array.isArray(r.images)){ r.images=[]; changed=true; }
    if(typeof r.cover!=='string'){ r.cover=''; changed=true; } /* v34 缩略图：默认图标或自传照片 */
    if(typeof r.sourceUrl!=='string'){ r.sourceUrl=''; changed=true; }
    if(typeof r.sourcePlatform!=='string'){ r.sourcePlatform=''; changed=true; }
    if(typeof r.sourceText!=='string'){ r.sourceText=''; changed=true; }
    if(!Array.isArray(r.foods)){ r.foods = byTitle[r.title] ? clone(byTitle[r.title].foods) : inferFoods(r); changed = true; }
    if(!Array.isArray(r.methods)){ r.methods = byTitle[r.title] ? clone(byTitle[r.title].methods) : inferMethods(r); changed = true; }
    var ref = byTitle[r.title];
    (r.ingredients||[]).forEach(function(ing){
      if(ing.t==='se' || ing.t==='main') return;
      var same = ref ? (ref.ingredients||[]).filter(function(x){ return x.n===ing.n; })[0] : null;
      ing.t = same ? same.t : ingType(ing);
      changed = true;
    });
  });
  state.checklist.forEach(function(x){
    if(x.t!=='se' && x.t!=='main'){ x.t = ingType(x); changed = true; }
  });
  if(!state.log || typeof state.log!=='object'){ state.log = {}; changed = true; }
  if(!state.profile || typeof state.profile!=='object'){
    state.profile = {height:163, weight:45, factor:calcFactor(163,45,30)};
    changed = true;
  }
  if(state.profile.factor===undefined){ state.profile.factor = suggestFactor(); changed = true; }
  if(!Array.isArray(state.places)){ state.places = []; changed = true; }
  if(!state.placeConfig || typeof state.placeConfig!=='object' ||
     !Array.isArray(state.placeConfig.tags) || !Array.isArray(state.placeConfig.dims)){
    state.placeConfig = { tags: clone(DEFAULT_PLACE_TAGS), dims: clone(DEFAULT_PLACE_DIMS) };
    changed = true;
  }
  state.places.forEach(function(p){
    if(!Array.isArray(p.tags)){ p.tags=[]; changed=true; }
    if(!p.scores || typeof p.scores!=='object'){ p.scores={}; changed=true; }
    if(!Array.isArray(p.images)){ p.images=[]; changed=true; }
    if(typeof p.review!=='string'){ p.review=''; changed=true; }
    if(p.status!=='want' && p.status!=='been'){ p.status='been'; changed=true; }
    if(p.coverMode!=='first' && p.coverMode!=='pick' && p.coverMode!=='random'){ p.coverMode='first'; changed=true; }
    if(typeof p.coverId!=='string'){ p.coverId=''; changed=true; }
    if(typeof p.ph!=='string'){ p.ph='🍽️'; changed=true; }
    (p.images||[]).forEach(function(im){ if(!im.id){ im.id=uid(); changed=true; } });
  });
  if(changed) save();
}

ui = { tab:'recipes', q:'', food:'全部', sub:'全部', method:'全部', onlyFav:false, detail:null,
       calMonth:todayKey().slice(0,7), calDay:todayKey(), listMode:'merged',
       catTab:'food', imp:null, lb:null, cookHist:false,
       recSub:'cal', placeQ:'', placeStatus:'all', placeTag:'全部', placeSort:'score',
       placeForm:null, placeDetail:null, pcfgTab:'tag', placeRandom:{}, share:null,
       nutriWeek:todayKey(), kbKey:'protein', kbView:'nutrient', spiceOpen:null, washOpen:null,
       meNoteOpen:{},
       tabHistory:['recipes'] };
cloud = loadCloud();
theme = loadTheme();
applyTheme();
state = load();
migrate();
catState();
save();

function topbarHTML(){
  var h1, sub;
  if(ui.tab==='recipes'){
    h1='食谱盒子'; sub='';
  }else if(ui.tab==='list'){
    var total, left;
    if(ui.listMode==='merged'){
      var mg = mergedList();
      total = mg.length; left = mg.filter(function(g){ return !g.done; }).length;
    }else{
      total = state.checklist.length; left = state.checklist.filter(function(x){return !x.done;}).length;
    }
    h1='购物清单'; sub= total ? (left+' 样待买 · 共 '+total+' 样') : '还没有要买的东西';
  }else if(ui.tab==='record'){
    if(ui.recSub==='places'){
      h1='好吃餐厅'; sub='共 '+state.places.length+' 家 · 按评分和标签挑';
    }else{
      h1='饮食记录'; sub='';
    }
  }else if(ui.tab==='knowledge'){
    if(ui.kbView==='spice'){
      h1='调味料图鉴'; sub='5 类调味料 · 分类与常见用法';
    }else if(ui.kbView==='wash'){
      h1='清洗蔬果'; sub='6 类食材 · 照着步骤洗干净';
    }else{
      h1='营养知识'; sub='常见营养素的每100g含量速查';
    }
  }else{
    h1='我的'; sub='份量标准与数据备份';
  }
  /* v33 新增食谱入口从右下悬浮 + 挪到标题栏右侧 */
  var addAct = ui.tab==='recipes'
    ? '<button type="button" class="act top-add" data-act="add" aria-label="新增食谱">＋</button>'
    : '';
  return '<div class="row"><div><h1>'+h1+'</h1><div class="sub">'+sub+'</div></div>'+addAct+'</div>';
}

function matchQuery(r,q){
  if(!q) return true;
  var hay = [r.title, (r.tags||[]).join(' '), (r.foods||[]).join(' '), (r.methods||[]).join(' '),
             (r.note||''), (r.ingredients||[]).map(function(i){return i.n;}).join(' ')].join(' ').toLowerCase();
  return hay.indexOf(q.toLowerCase())>-1;
}
function foodMatches(r){
  if(ui.food==='全部') return true;
  return (r.foods||[]).some(function(f){
    if(ui.sub!=='全部') return f === ui.food+'/'+ui.sub;
    return f === ui.food || f.indexOf(ui.food+'/')===0;
  });
}
function filteredRecipes(){
  return state.recipes.filter(function(r){
    if(ui.onlyFav && !r.favorite) return false;
    if(!foodMatches(r)) return false;
    if(ui.method!=='全部' && (r.methods||[]).indexOf(ui.method)<0) return false;
    return matchQuery(r, ui.q);
  }).sort(function(a,b){ return (b.createdAt||0)-(a.createdAt||0); });
}
function tagLabels(r){ return (r.methods||[]).concat((r.foods||[]).map(leaf)).concat(r.tags||[]); }
function cardHTML(r){
  var c = iconFor(r);
  var thumbInner = r.cover
    ? '<img class="thumb-img" src="'+esc(r.cover)+'" alt="">'
    : c.emoji;
  var tags = tagLabels(r).slice(0,3).map(function(t){ return '<span class="tag">'+esc(t)+'</span>'; }).join('');
  if(r.cookCount>0) tags += '<span class="tag cooked">做过 '+Number(r.cookCount)+' 次</span>';
  return '<div class="swipe-wrap" data-swipe-id="'+esc(r.id)+'">'+
    '<button type="button" class="swipe-del" data-act="swipe-del" data-id="'+esc(r.id)+'" aria-label="删除这道食谱">删除</button>'+
    '<article class="card" data-act="open" data-id="'+esc(r.id)+'">'+
      '<div class="thumb'+(r.cover?' has-img':'')+'" style="background:'+c.bg+'">'+thumbInner+'</div>'+
      '<div class="card-body"><h3>'+esc(r.title)+'</h3>'+
      '<div class="meta">'+esc(r.minutes||'—')+' 分钟 · '+esc(r.baseServings||2)+' 人份 · '+esc(methodText(r))+'</div>'+
      '<div class="tags">'+tags+'</div></div>'+
      '<button class="fav '+(r.favorite?'on':'')+'" data-act="fav" data-id="'+esc(r.id)+'" aria-label="收藏">'+(r.favorite?'♥':'♡')+'</button>'+
    '</article>'+
  '</div>';
}
function recipeListHTML(){
  var arr = filteredRecipes();
  if(!arr.length){
    var txt = state.recipes.length ? '换个食材、做法或关键词试试' : '还没有食谱，先加一道想做的菜吧';
    return '<div class="empty"><div class="big">🍽️</div><h3>这里空空的</h3><p>'+txt+'</p>'+
      (state.recipes.length?'':'<button type="button" data-act="add">新增食谱</button>')+'</div>';
  }
  return arr.map(cardHTML).join('');
}
function usedSubs(big){
  var seen = {}, out = [];
  state.recipes.forEach(function(r){
    (r.foods||[]).forEach(function(f){
      var p = f.split('/');
      if(p[0]===big && p[1] && !seen[p[1]]){ seen[p[1]]=1; out.push(p[1]); }
    });
  });
  return out;
}
function chipRow(list, current, act, key){
  return list.map(function(v){
    return '<button type="button" class="chip '+(current===v?'on':'')+'" data-act="'+act+'" '+key+'="'+esc(v)+'">'+esc(v)+'</button>';
  }).join('');
}
function recipesHTML(){
  var f1 = ['全部'].concat(foodTree().map(function(g){return g.name;}));
  var f2 = ui.food==='全部' ? [] : ['全部细分'].concat(usedSubs(ui.food));
  var m1 = ['全部'].concat(methods());
  var html = '';
  html += '<input class="search" id="search" type="search" placeholder="搜菜名、食材或分类" value="'+esc(ui.q)+'" autocomplete="off">';
  html += '<div class="filter-block"><div class="filter-label">按食材</div>'+
          '<div class="chips compact">'+chipRow(f1, ui.food, 'food1', 'data-v')+'</div>';
  if(f2.length>1){
    html += '<div class="chips compact sub">'+f2.map(function(vv){
      var cur = ui.sub==='全部' ? '全部细分' : ui.sub;
      return '<button type="button" class="chip '+(cur===vv?'on':'')+'" data-act="food2" data-v="'+esc(vv)+'">'+esc(vv)+'</button>';
    }).join('')+'</div>';
  }
  html += '</div>';
  html += '<div class="filter-block"><div class="filter-label">按制作方式</div>'+
          '<div class="chips compact">'+chipRow(m1, ui.method, 'method', 'data-v')+
          '<button type="button" class="chip '+(ui.onlyFav?'on':'')+'" data-act="favchip">♥ 收藏</button></div></div>';
  html += '<div class="count" id="cnt"></div><div id="recipeList">'+recipeListHTML()+'</div>';
  return html;
}
function updateRecipeList(){
  var box = document.getElementById('recipeList');
  /* v32 搜索打字时列表重绘不重跑淡入，避免卡片从透明露出底层闪红 */
  if(box){ box.classList.add('no-fade'); box.innerHTML = recipeListHTML(); }
  var cnt = document.getElementById('cnt');
  if(cnt) cnt.textContent = '找到 '+filteredRecipes().length+' 道菜';
}
function itemKey(x){ return x.name+'|'+(x.u||''); }
function mergedList(){
  var map = {}, order = [];
  state.checklist.forEach(function(x){
    var k = itemKey(x);
    if(!map[k]){
      map[k] = {key:k, name:x.name, u:x.u||'', q:null, t:ingType(x),
                sources:[], total:0, doneCount:0};
      order.push(k);
    }
    var g = map[k];
    g.total++;
    if(g.t==='se' && ingType(x)!=='se') g.t='main';
    if(x.done) g.doneCount++;
    var s = x.recipeTitle||'手动添加';
    if(g.sources.indexOf(s)<0) g.sources.push(s);
    if(x.q!==null && x.q!==undefined && x.q!==''){
      var q = Number(x.q);
      if(isFinite(q)) g.q = g.q===null ? q : friendlySum(g.q, q);
    }
  });
  return order.map(function(k){
    var g = map[k];
    g.done = g.doneCount===g.total;
    return g;
  });
}
function listRowHTML(x){
  var qt = x.q===null||x.q===undefined||x.q==='' ? '' : fmt(x.q)+' '+(x.u||'');
  return '<div class="check-row '+(x.done?'done':'')+'">'+
    '<button type="button" class="check-box" data-act="list-toggle" data-id="'+esc(x.id)+'">✓</button>'+
    '<button type="button" class="check-main" style="text-align:left" data-act="list-toggle" data-id="'+esc(x.id)+'">'+esc(x.name)+'</button>'+
    '<span class="check-side">'+esc(qt)+'</span>'+
    '<button type="button" class="del" data-act="list-del" data-id="'+esc(x.id)+'" aria-label="删除">×</button>'+
  '</div>';
}
function byRecipeHTML(){
  var groups = {}, order = [];
  state.checklist.forEach(function(x){
    var g = x.recipeTitle||'手动添加';
    if(!groups[g]){ groups[g]=[]; order.push(g); }
    groups[g].push(x);
  });
  return order.map(function(g){
    var mains = groups[g].filter(function(x){ return ingType(x)!=='se'; });
    var seas = groups[g].filter(function(x){ return ingType(x)==='se'; });
    var inner = mains.map(listRowHTML).join('');
    if(seas.length) inner += '<div class="group-sub">调味料 · 家里常备的可以跳过</div>' + seas.map(listRowHTML).join('');
    return '<div class="group-h">'+esc(g)+'</div><div class="panel">'+inner+'</div>';
  }).join('');
}
function mergedRowHTML(g){
  var hasQty = g.q!==null;
  var qt = hasQty ? fmt(g.q)+' '+(g.u||'') : '适量';
  var src = g.sources.length>1 ? '来自 '+g.sources.length+' 处 · '+g.sources.join(' / ') : '来自 '+g.sources[0];
  return '<div class="check-row merge-row '+(g.done?'done':'')+'">'+
    '<button type="button" class="check-box" data-act="list-toggle-group" data-v="'+esc(g.key)+'">✓</button>'+
    '<button type="button" class="check-main" data-act="list-toggle-group" data-v="'+esc(g.key)+'">'+
      '<b>'+esc(g.name)+'</b><small>'+esc(src)+'</small></button>'+
    '<span class="check-side'+(hasQty?'':' approx')+'">'+esc(qt)+'</span>'+
    '<button type="button" class="del" data-act="list-del-group" data-v="'+esc(g.key)+'" aria-label="删除">×</button>'+
  '</div>';
}
function mergedViewHTML(){
  var all = mergedList();
  var mains = all.filter(function(g){ return g.t!=='se'; });
  var seas = all.filter(function(g){ return g.t==='se'; });
  var inner = mains.map(mergedRowHTML).join('');
  if(seas.length) inner += '<div class="group-sub">调味料 · 家里常备的可以跳过</div>' + seas.map(mergedRowHTML).join('');
  var merged = all.length < state.checklist.length;
  return '<div class="group-h">共 '+all.length+' 样'+(merged ? ' · 同名已合并' : '')+'</div>'+
    '<div class="panel">'+inner+'</div>';
}
function listHTML(){
  var add = '<div class="field-row" style="margin-bottom:10px">'+
    '<input class="field" id="newItem" placeholder="还想买点什么？" autocomplete="off">'+
    '<button type="button" class="btn primary" style="flex:0 0 70px" data-act="list-add">添加</button></div>';
  var mode = '<div class="list-mode">'+
    '<button type="button" data-act="list-mode" data-v="merged" class="'+(ui.listMode==='merged'?'on':'')+'">按食材合并</button>'+
    '<button type="button" data-act="list-mode" data-v="recipe" class="'+(ui.listMode==='recipe'?'on':'')+'">按菜谱查看</button></div>';
  if(!state.checklist.length){
    return add + mode + '<div class="empty"><div class="big">🧺</div><h3>清单是空的</h3>'+
      '<button type="button" data-act="tab" data-tab="recipes">去挑一道菜</button></div>';
  }
  var hint = '';
  var body = ui.listMode==='merged' ? mergedViewHTML() : byRecipeHTML();
  var total, left;
  if(ui.listMode==='merged'){
    var mg = mergedList();
    total = mg.length; left = mg.filter(function(g){ return !g.done; }).length;
  }else{
    total = state.checklist.length; left = state.checklist.filter(function(x){return !x.done;}).length;
  }
  var doneRaw = state.checklist.filter(function(x){ return x.done; }).length;
  return add + mode + hint + body +
    '<div class="list-actions"><button type="button" class="btn" data-act="clear-done">清除已买 ('+doneRaw+')</button>'+
    '<button type="button" class="btn ghost-danger" data-act="clear-all">清空清单</button></div>';
}

function logDay(date){ return state.log[date] || {recipes:[], notes:[]}; }
function ensureLog(date){
  if(!state.log[date]) state.log[date] = {recipes:[], notes:[]};
  if(!Array.isArray(state.log[date].recipes)) state.log[date].recipes = [];
  if(!Array.isArray(state.log[date].notes)) state.log[date].notes = [];
  return state.log[date];
}
function calendarHTML(){
  var mk = ui.calMonth;
  var y = Number(mk.slice(0,4)), m = Number(mk.slice(5,7))-1;
  var first = firstWeekday(y,m), total = daysInMonth(y,m);
  var cells = Math.ceil((first+total)/7)*7;
  var today = todayKey();
  var html = '<div class="cal-head"><button type="button" data-act="cal-prev" aria-label="上个月">‹</button>'+
    '<b>'+y+' 年 '+(m+1)+' 月</b><button type="button" data-act="cal-next" aria-label="下个月">›</button>'+
    '<button type="button" class="today" data-act="cal-today">今天</button></div>';
  html += '<div class="cal-week">'+['一','二','三','四','五','六','日'].map(function(w){ return '<span>'+w+'</span>'; }).join('')+'</div>';
  html += '<div class="cal-grid">';
  for(var i=0;i<cells;i++){
    var dn = i-first+1;
    if(dn<1 || dn>total){ html += '<div class="cal-cell blank"></div>'; continue; }
    var key = y+'-'+pad(m+1)+'-'+pad(dn);
    var day = state.log[key];
    var hasR = day && (day.recipes||[]).length;
    var hasN = day && (day.notes||[]).length;
    html += '<button type="button" class="cal-cell'+(key===ui.calDay?' on':'')+(key===today?' is-today':'')+'" data-act="cal-day" data-v="'+key+'">'+
      '<span class="dn">'+dn+'</span><span class="marks">'+(hasR?'<i class="dot"></i>':'')+(hasN?'<i class="bar"></i>':'')+'</span></button>';
  }
  html += '</div>';
  html += '<div class="cal-legend"><span><i class="dot"></i>选了菜谱</span>'+
          '<span><i class="bar"></i>有随手记</span></div>';
  return html;
}
function dayDetailHTML(){
  var date = ui.calDay;
  var day = logDay(date);
  var html = '<div class="section-title">'+esc(fmtDay(date)+' · '+weekdayCN(date))+'</div>';
  if(!(day.recipes||[]).length && !(day.notes||[]).length){
    html += '<div class="empty slim"><div class="big">📅</div><p>这天还没有记录噢～</p></div>';
  }
  if((day.recipes||[]).length){
    html += '<div class="panel">'+day.recipes.map(function(it){
      var r = recipeById(it.recipeId);
      /* v34: 菜名可点开对应食谱详情；已删除的菜名保留纯文本 */
      var titleHtml = r
        ? '<button type="button" class="log-title" data-act="open" data-id="'+esc(r.id)+'">'+esc(r.title)+'<span class="log-open">›</span></button>'
        : '<b>'+esc(it.title)+'</b><small>菜谱已删除</small>';
      return '<div class="log-row">'+
        '<div class="log-main">'+titleHtml+
        '<div class="log-sub">'+esc(r?methodText(r):'')+'</div></div>'+
        '<div class="stepper tiny"><button type="button" data-act="log-serv-minus" data-v="'+esc(it.key)+'">−</button>'+
        '<span>'+it.servings+' 人份</span><button type="button" data-act="log-serv-plus" data-v="'+esc(it.key)+'">+</button></div>'+
        '<button type="button" class="del" data-act="log-recipe-del" data-v="'+esc(it.key)+'" aria-label="移除">×</button>'+
      '</div>';
    }).join('')+'</div>';
  }
  html += '<button type="button" class="btn primary" style="width:100%;margin-top:12px" data-act="cal-add-recipe">+ 从食谱库选菜</button>';
  if((day.notes||[]).length){
    html += '<div class="section-title">随手记</div><div class="panel">'+day.notes.map(function(n){
      return '<div class="check-row"><span class="check-main">'+esc(n.text)+'</span>'+
        '<button type="button" class="del" data-act="log-note-del" data-v="'+esc(n.id)+'" aria-label="删除">×</button></div>';
    }).join('')+'</div>';
  }
  html += '<div class="field-row" style="margin-top:12px"><input class="field" id="logNote" placeholder="随手记：还吃了什么" autocomplete="off">'+
    '<button type="button" class="btn primary" style="flex:0 0 70px" data-act="log-note-add">记下</button></div>';
  return html;
}
function recordHTML(){
  var seg = '<div class="rec-sub">'+
    '<button type="button" data-act="rec-sub" data-v="cal" class="'+(ui.recSub==='cal'?'on':'')+'">饮食日历</button>'+
    '<button type="button" data-act="rec-sub" data-v="places" class="'+(ui.recSub==='places'?'on':'')+'">好吃餐厅 <b>'+state.places.length+'</b></button>'+
  '</div>';
  return seg + (ui.recSub==='places' ? placesHTML() : calendarHTML() + dayDetailHTML());
}
/* ================= v16 营养知识页 ================= */
/* ============ v21 调味料知识（手绘 SVG + 分类用途） ============
   手绘图标统一 viewBox 80x80，线条/描边由 CSS .spice-art 控制，自动适配深色。
   每项 spice: {id, name, cat, art, use, tip}。 */
var SPICE_GROUPS = [
  { key:'salty', label:'咸味', note:'决定菜的底味。放盐的时机比用量更影响口感。' },
  { key:'sweet', label:'甜酸', note:'平衡咸味、提亮风味。糖能吊鲜，醋能解腻。' },
  { key:'aromatic', label:'香辛料', note:'去腥增香的主角。姜蒜葱是日常三件套，干料少量即可。' },
  { key:'umami', label:'提香增鲜', note:'最后一步的点睛之笔，用量宁少勿多。' },
  { key:'oil', label:'油脂', note:'传热与香气的载体。控量是关键，不同油烟点不同。' }
];
function spiceArtSvg(inner){ return '<svg viewBox="0 0 80 80" class="spice-art" aria-hidden="true">'+inner+'</svg>'; }
var SPICE_ART = {
  salt: spiceArtSvg('<path d="M26 38 Q25 36 26 33 L28 28 Q29 26 32 26 L48 26 Q51 26 52 28 L54 33 Q55 36 54 38 L53 64 Q53 68 49 68 L31 68 Q27 68 27 64 Z" fill="#F2EFE7"/><path d="M28 26 L27 18 Q27 15 31 15 L49 15 Q53 15 53 18 L52 26 Z" fill="#C9B99A"/><path d="M27 20 L53 20" fill="none"/><path d="M34 48 L40 44 L46 48 L40 52 Z" fill="#D9CBB0"/><circle cx="62" cy="18" r="2.2" fill="#fff"/><circle cx="68" cy="25" r="1.7" fill="#fff"/><circle cx="60" cy="28" r="1.5" fill="#fff"/>'),
  soy: spiceArtSvg('<path d="M30 30 Q29 28 31 26 L33 22 Q34 20 37 20 L46 20 Q49 20 50 23 L51 27 Q53 29 52 32 L53 66 Q53 70 49 70 L33 70 Q29 70 29 66 Z" fill="#8B5A3C"/><path d="M34 20 L34 14 Q34 12 37 12 L45 12 Q48 12 48 14 L48 20 Z" fill="#5E3B26"/><rect x="32" y="42" width="16" height="18" rx="2" fill="#F2E6CC"/><path d="M35 48 L45 48 M35 53 L45 53" fill="none"/>'),
  oyster: spiceArtSvg('<path d="M28 34 Q27 31 30 29 L50 29 Q53 31 52 34 L54 64 Q54 68 50 68 L30 68 Q26 68 26 64 Z" fill="#6E4A34"/><path d="M38 29 L37 20 Q37 17 40 17 L42 17 Q45 17 45 20 L44 29 Z" fill="#4A3020"/><rect x="31" y="44" width="18" height="14" rx="3" fill="#EADFC4"/><path d="M34 50 L46 50" fill="none"/>'),
  douban: spiceArtSvg('<path d="M25 32 Q24 29 28 28 L52 28 Q56 29 55 32 L54 65 Q54 69 50 69 L30 69 Q26 69 26 65 Z" fill="#A8452C"/><path d="M24 30 Q24 26 28 25 L52 25 Q56 26 56 30 L56 33 Q56 35 53 35 L27 35 Q24 35 24 33 Z" fill="#7A3020"/><rect x="31" y="44" width="18" height="14" rx="2" fill="#F0E0C4"/><path d="M35 51 L45 51" fill="none"/>'),
  sugar: spiceArtSvg('<path d="M24 36 Q24 32 29 31 L51 31 Q56 32 56 36 L55 64 Q55 68 51 68 L29 68 Q25 68 25 64 Z" fill="#FBF9F4"/><path d="M24 34 Q24 30 28 29 L52 29 Q56 30 56 34 L56 36 Q56 38 53 38 L27 38 Q24 38 24 36 Z" fill="#E8D9C0"/><rect x="33" y="46" width="14" height="12" rx="2" fill="#DCE8E0"/><circle cx="64" cy="26" r="2" fill="#fff"/><circle cx="70" cy="32" r="1.6" fill="#fff"/>'),
  honey: spiceArtSvg('<path d="M25 34 Q24 31 28 30 L52 30 Q56 31 55 34 L54 64 Q54 68 50 68 L30 68 Q26 68 26 64 Z" fill="#E8A93C"/><path d="M24 32 Q24 28 28 27 L52 27 Q56 28 56 32 L56 35 Q56 37 53 37 L27 37 Q24 37 24 35 Z" fill="#B8792A"/><ellipse cx="40" cy="50" rx="9" ry="7" fill="#FBF0D8"/><path d="M62 40 Q66 46 62 50 Q58 46 62 40 Z" fill="#E8A93C"/>'),
  vinegar: spiceArtSvg('<path d="M31 32 Q30 29 32 27 L34 23 Q35 21 38 21 L45 21 Q48 21 49 24 L51 28 Q52 30 51 33 L52 65 Q52 69 48 69 L34 69 Q30 69 30 65 Z" fill="#6B4A2F"/><rect x="35" y="14" width="12" height="8" rx="2" fill="#3E2B1C"/><rect x="33" y="44" width="15" height="14" rx="2" fill="#EFE3C8"/><path d="M36 51 L45 51" fill="none"/>'),
  ginger: spiceArtSvg('<path d="M22 44 Q18 38 25 35 Q30 30 37 34 Q44 30 49 36 Q57 35 56 43 Q60 50 52 54 Q48 60 41 55 Q34 60 30 54 Q22 54 22 44 Z" fill="#D9B26A"/><path d="M30 40 Q34 44 32 50 M42 38 Q46 43 44 50" fill="none"/>'),
  garlic: spiceArtSvg('<path d="M40 22 Q34 26 30 34 Q26 44 30 54 Q35 62 40 62 Q45 62 50 54 Q54 44 50 34 Q46 26 40 22 Z" fill="#F2EDE2"/><path d="M40 26 Q36 38 40 58 M40 26 Q44 38 40 58 M32 32 Q40 40 34 54 M48 32 Q40 40 46 54" fill="none"/><path d="M38 22 L40 16 L42 22 Z" fill="#C9C0AA"/>'),
  scallion: spiceArtSvg('<path d="M36 44 Q34 54 35 66 Q40 68 45 66 Q46 54 44 44 Z" fill="#F6F2E6"/><path d="M38 44 Q34 30 30 16 Q36 22 40 36 Q42 24 48 14 Q46 30 43 44 Z" fill="#7FA65B"/><path d="M40 42 Q37 28 33 20 M41 42 Q44 28 46 20" fill="none"/>'),
  chili: spiceArtSvg('<path d="M30 24 Q28 20 32 19 Q38 20 40 26 Q44 36 52 44 Q58 50 54 56 Q48 60 42 54 Q32 46 28 34 Q26 28 30 24 Z" fill="#D8452F"/><path d="M28 22 Q24 18 26 15 Q30 16 32 20 Z" fill="#5E8B3C"/><path d="M34 28 Q38 36 44 42" fill="none"/>'),
  peppercorn: spiceArtSvg('<circle cx="32" cy="46" r="9" fill="#9B6B3A"/><circle cx="48" cy="42" r="8" fill="#A87542"/><circle cx="42" cy="57" r="8" fill="#8F6234"/><path d="M28 44 L36 48 M45 40 L51 44" fill="none"/><path d="M32 46 Q40 34 48 42" fill="none"/>'),
  staranise: spiceArtSvg('<path d="M40 40 L37 20 L42 20 Z M40 40 L52 24 L55 28 Z M40 40 L60 36 L60 41 Z M40 40 L55 51 L51 55 Z M40 40 L43 60 L38 60 Z M40 40 L28 55 L25 51 Z M40 40 L20 42 L20 37 Z M40 40 L26 27 L30 23 Z" fill="#8A5A34"/><circle cx="40" cy="40" r="4" fill="#6E4526"/>'),
  blackpepper: spiceArtSvg('<path d="M30 34 Q29 31 32 29 L48 29 Q51 31 50 34 L51 65 Q51 69 47 69 L33 69 Q29 69 29 65 Z" fill="#5A4636"/><path d="M31 29 L31 20 Q31 17 34 17 L46 17 Q49 17 49 20 L49 29 Z" fill="#8C7358"/><circle cx="40" cy="15" r="3" fill="#4A3A2C"/><circle cx="60" cy="58" r="1.8" fill="#3E3025"/><circle cx="66" cy="64" r="1.5" fill="#3E3025"/>'),
  cookingwine: spiceArtSvg('<path d="M30 28 Q29 25 32 23 L34 19 Q35 17 38 17 L45 17 Q48 17 49 20 L51 24 Q52 26 51 29 L52 66 Q52 70 48 70 L34 70 Q30 70 30 66 Z" fill="#B8894A"/><rect x="35" y="11" width="13" height="8" rx="2" fill="#6E4A24"/><rect x="32" y="42" width="17" height="16" rx="2" fill="#F5EBD2"/><path d="M36 48 L45 48 M36 53 L45 53" fill="none"/>'),
  sesameoil: spiceArtSvg('<path d="M31 32 Q30 29 32 27 L34 24 Q35 22 38 22 L45 22 Q48 22 49 25 L50 28 Q52 30 51 33 L52 65 Q52 69 48 69 L34 69 Q30 69 30 65 Z" fill="#C08A3E"/><rect x="35" y="15" width="13" height="8" rx="2" fill="#7A5322"/><rect x="33" y="44" width="16" height="14" rx="2" fill="#F2E8CE"/><circle cx="62" cy="52" r="2" fill="#C08A3E"/>'),
  oil: spiceArtSvg('<path d="M28 36 Q27 33 30 31 L50 31 Q53 33 52 36 L53 65 Q53 69 49 69 L31 69 Q27 69 27 65 Z" fill="#E5C158"/><path d="M30 34 L20 30 Q18 29 19 27 Q20 25 23 26 L31 30 Z" fill="#D4A93E"/><rect x="36" y="26" width="10" height="6" rx="2" fill="#B8892A"/><path d="M62 50 Q65 55 62 58 Q59 55 62 50 Z" fill="#E5C158"/>'),
  butter: spiceArtSvg('<path d="M22 44 L48 38 Q52 37 53 41 L56 58 Q57 62 53 63 L27 68 Q23 69 22 65 L19 48 Q18 45 22 44 Z" fill="#F2D77A"/><path d="M22 44 L48 38 Q52 37 53 41 L26 47 Z" fill="#F8E6A0"/><path d="M53 41 L56 58 Q57 62 53 63 L26 68 L27 47 Z" fill="#EBD06A"/><path d="M22 44 L20 55 L30 57 L32 46 Z" fill="#EFE9DC"/>'),
  chicken: spiceArtSvg('<path d="M30 20 L31 16 L34 20 L37 16 L40 20 L43 16 L46 20 L49 16 L50 20 Z" fill="#E0A93A"/><path d="M30 20 L50 20 L53 66 Q54 70 50 70 L30 70 Q26 70 27 66 Z" fill="#F2C94C"/><rect x="31" y="42" width="18" height="16" rx="2" fill="#FFF7E0"/><circle cx="40" cy="50" r="4" fill="#E0A93A"/>'),
  ketchup: spiceArtSvg('<rect x="36" y="13" width="9" height="7" rx="1" fill="#A83224"/><path d="M35 20 L45 20 L45 24 L49 28 Q51 30 50 33 L52 66 Q52 70 48 70 L32 70 Q28 70 28 66 L30 33 Q29 30 31 28 L35 24 Z" fill="#D8432F"/><rect x="31" y="44" width="18" height="15" rx="2" fill="#FBEFE0"/><circle cx="40" cy="51" r="4" fill="#D8432F"/>'),
  whitevinegar: spiceArtSvg('<rect x="35" y="12" width="10" height="8" rx="2" fill="#C9C3B0"/><path d="M31 20 L49 20 Q52 20 51 24 L52 66 Q52 70 48 70 L32 70 Q28 70 28 66 L29 24 Q28 20 31 20 Z" fill="#F5F2E8"/><path d="M30 46 Q40 44 50 46 L52 66 Q52 70 48 70 L32 70 Q28 70 28 66 Z" fill="#E9E1C9"/><rect x="32" y="50" width="16" height="12" rx="2" fill="#FFFFFF"/>'),
  cumin: spiceArtSvg('<ellipse cx="40" cy="35" rx="3" ry="6" transform="rotate(10 40 35)" fill="#A07C4B"/><ellipse cx="30" cy="48" rx="3" ry="6" transform="rotate(-25 30 48)" fill="#8B6A3F"/><ellipse cx="50" cy="49" rx="3" ry="6" transform="rotate(-15 50 49)" fill="#9B7848"/><ellipse cx="39" cy="47" rx="3" ry="6" transform="rotate(15 39 47)" fill="#7E5F38"/><ellipse cx="34" cy="59" rx="3" ry="6" transform="rotate(30 34 59)" fill="#946F42"/><ellipse cx="47" cy="60" rx="3" ry="6" transform="rotate(-30 47 60)" fill="#8B6A3F"/>'),
  sesampaste: spiceArtSvg('<path d="M26 28 Q25 23 29 23 L51 23 Q55 23 54 28 L54 32 Q54 34 51 34 L29 34 Q26 34 26 32 Z" fill="#B8A47E"/><path d="M28 34 Q27 32 29 31 L51 31 Q53 32 52 34 L53 66 Q53 70 49 70 L31 70 Q27 70 27 66 Z" fill="#E8D9BC"/><rect x="31" y="42" width="18" height="17" rx="2" fill="#FBF5E6"/><ellipse cx="40" cy="50" rx="6" ry="5" fill="#C9AD7C"/>')
};
var SPICES = [
  {id:'salt', name:'食盐', cat:'salty', art:'salt', use:'最基础的咸味来源，几乎每道菜都要用。', tip:'出锅前再放盐，少量也够味；炖肉早放盐更入味。'},
  {id:'soy', name:'酱油', cat:'salty', art:'soy', use:'咸鲜兼备，给菜上色、增香、提味。', tip:'生抽调味、老抽上色；点蘸和凉拌用生抽更清爽。'},
  {id:'oyster', name:'蚝油', cat:'salty', art:'oyster', use:'浓稠鲜甜，炒菜、拌馅、淋汁都好用。', tip:'出锅前放，别长时间高温；本身有咸味，盐要相应减少。'},
  {id:'douban', name:'豆瓣酱', cat:'salty', art:'douban', use:'咸香带辣，川菜灵魂，炒酱、烧菜、蘸水都行。', tip:'先下锅炒出红油再放主料；清蒸、白灼类菜别放太多抢味。'},
  {id:'sugar', name:'白糖', cat:'sweet', art:'sugar', use:'提鲜、平衡酸味、给菜肴上光泽。', tip:'炒糖色能给红烧菜上色，火候过头会发苦。'},
  {id:'honey', name:'蜂蜜', cat:'sweet', art:'honey', use:'温和的甜味，常用于凉拌、饮品和点心。', tip:'别用开水冲，会破坏风味；1 岁以下婴儿禁食。'},
  {id:'vinegar', name:'香醋', cat:'sweet', art:'vinegar', use:'酸味开胃、解腻，凉拌和蘸料常客。', tip:'出锅前沿锅边淋一点，香气更足；陈醋适合重口味。'},
  {id:'ginger', name:'姜', cat:'aromatic', art:'ginger', use:'去腥散寒，鱼肉类、汤品几乎离不开。', tip:'切片拍扁更出味；皮凉性，做菜可留皮、煲汤去腥去皮。'},
  {id:'garlic', name:'蒜', cat:'aromatic', art:'garlic', use:'蒜香浓郁，爆香、凉拌、腌料都常用。', tip:'切碎后静置几分钟再下锅，蒜味更足；小火防焦苦。'},
  {id:'scallion', name:'小葱', cat:'aromatic', art:'scallion', use:'增香提色，葱白爆锅、葱花点缀。', tip:'葱白耐炒、葱叶易熟，分开下锅效果最好。'},
  {id:'chili', name:'辣椒', cat:'aromatic', art:'chili', use:'提供辣味和香气，鲜椒、干椒各有风味。', tip:'去籽减辣；干辣椒小火炒香再下料，别炒糊。'},
  {id:'peppercorn', name:'花椒', cat:'aromatic', art:'peppercorn', use:'麻香独特，川菜和卤味的关键香料。', tip:'小火煸香后捞出花椒粒，只留麻香不吃粒。'},
  {id:'staranise', name:'八角', cat:'aromatic', art:'staranise', use:'甜香型香料，炖肉、卤味、红烧的常客。', tip:'一两块就够，放多会盖味；整颗使用，方便挑出。'},
  {id:'blackpepper', name:'黑胡椒', cat:'aromatic', art:'blackpepper', use:'辛香微辣，配牛排、鸡肉、汤和沙拉。', tip:'现磨香气最足；关火后撒，避免久煮辛味变苦。'},
  {id:'cookingwine', name:'料酒', cat:'umami', art:'cookingwine', use:'去腥增香，腌肉和炒肉时加一点。', tip:'沿锅边淋入让酒精挥发；用量别太多，否则发酸。'},
  {id:'sesameoil', name:'香油', cat:'umami', art:'sesameoil', use:'芝麻香浓，凉拌、汤品、蘸料的点睛之笔。', tip:'不耐高温，出锅后淋几滴即可。'},
  {id:'oil', name:'食用油', cat:'oil', art:'oil', use:'传热媒介，煎炒炸烤都靠它。', tip:'不同油烟点不同：爆炒用高烟点油，凉拌用橄榄油。'},
  {id:'butter', name:'黄油', cat:'oil', art:'butter', use:'奶香浓郁，煎牛排、烘焙、做酱汁常用。', tip:'小火防焦；想增香可最后加一小块「蒙油」。'},
  {id:'chicken', name:'鸡精', cat:'umami', art:'chicken', use:'复合鲜味，炒菜、煲汤、拌馅提鲜都常用。', tip:'本身含盐，用了鸡精要相应少放盐；出锅前放更鲜。'},
  {id:'ketchup', name:'番茄酱', cat:'sweet', art:'ketchup', use:'酸甜番茄味，蘸薯条、做糖醋菜、拌沙拉常用。', tip:'做糖醋菜时先下锅炒一下更香；开盖后冷藏保存。'},
  {id:'whitevinegar', name:'白醋', cat:'sweet', art:'whitevinegar', use:'酸味清爽不抢色，凉拌、腌菜、去腥都好用。', tip:'腌白萝卜、拍黄瓜用它不易变色；和香醋别混用，风味不同。'},
  {id:'cumin', name:'孜然', cat:'aromatic', art:'cumin', use:'香气浓烈，烤羊肉、烧烤、炒土豆的标志性香料。', tip:'粒状小火炒香再下料，或磨成粉出锅前撒；别炒糊会发苦。'},
  {id:'sesampaste', name:'芝麻酱', cat:'umami', art:'sesampaste', use:'醇厚芝麻香，拌面、火锅蘸料、凉拌菜的灵魂。', tip:'先用温水澥开再调，直接加冷水会结块；易分层，吃前搅匀。'}
];
/* v30 清洗蔬果知识卡片：按类别给出可操作的清洗步骤 */
var WASH_GUIDE = [
  { id:'leaf', e:'🥬', name:'叶菜类', ex:'生菜 · 菠菜 · 小白菜 · 油麦菜',
    steps:['先摘掉黄叶、根部泥沙，逐片分开。','叶片泡在清水里 5–10 分钟，让泥沙沉底。','换水后再逐片用流动水冲洗叶背。','洗完沥干再切，避免切后久泡流失营养。'],
    tip:'先洗后切，别切完再泡。' },
  { id:'fruit', e:'🍎', name:'瓜果类', ex:'苹果 · 梨 · 黄瓜 · 番茄',
    steps:['整颗用流动水搓洗表皮 20 秒以上。','果蒂、凹陷处用指尖或软刷重点洗。','带皮吃的优先选择可生食级，或削皮。','洗后再去皮/切，避免刀把表面脏带进果肉。'],
    tip:'打蜡的水果搓洗或削皮即可，不必用洗洁精。' },
  { id:'berry', e:'🍓', name:'浆果类', ex:'草莓 · 蓝莓 · 葡萄 · 樱桃',
    steps:['草莓不要先摘蒂，整颗冲洗后再去蒂，防止污水进果。','蓝莓、葡萄轻柔搓洗，别把果肉捏破。','可用淡淀粉水轻泡片刻再冲净，随后立即沥干。','洗好的浆果尽快吃，不宜久放。'],
    tip:'浆果娇嫩，现洗现吃最好。' },
  { id:'root', e:'🥕', name:'根茎类', ex:'胡萝卜 · 土豆 · 红薯 · 山药',
    steps:['先用流水冲掉表面泥土。','用软毛刷刷洗表皮沟壑处。','土豆发芽、发绿的部分要挖掉或整颗丢弃。','需要去皮的洗净后再削，削皮刀别把泥带进果肉。'],
    tip:'土豆发绿、发芽含龙葵素，务必去除。' },
  { id:'flower', e:'🥦', name:'花菜类', ex:'西兰花 · 菜花 · 抱子甘蓝',
    steps:['切成小朵，便于洗到缝隙。','淡盐水泡 5–10 分钟，帮助虫卵浮出。','流动水冲洗花冠，缝隙处多冲几下。','焯水 1–2 分钟后再烹调更放心。'],
    tip:'缝隙容易藏虫，掰小朵是关键。' },
  { id:'other', e:'🍄', name:'菌菇 · 其他', ex:'香菇 · 金针菇 · 玉米 · 辣椒',
    steps:['菌菇用湿布擦或快速冲洗，别长时间泡水。','金针菇切掉根部再冲洗、沥干。','玉米剥去外皮和须，流水冲洗穗面。','辣椒、茄子蒂部凹陷处重点搓洗。'],
    tip:'菌菇吸水会变软、易坏，快洗快沥干。' }
];
function kbCurrent(){
  var k = ui.kbKey;
  for(var i=0;i<NUTRIENT_KB.length;i++) if(NUTRIENT_KB[i].key===k) return NUTRIENT_KB[i];
  return NUTRIENT_KB[0];
}
function knowledgeHTML(){
  var seg = '<div class="rec-sub kb-view-sub">'+
    '<button type="button" data-act="kb-view" data-v="nutrient" class="'+(ui.kbView==='nutrient'?'on':'')+'">营养成分</button>'+
    '<button type="button" data-act="kb-view" data-v="spice" class="'+(ui.kbView==='spice'?'on':'')+'">调味料图鉴</button>'+
    '<button type="button" data-act="kb-view" data-v="wash" class="'+(ui.kbView==='wash'?'on':'')+'">清洗蔬果</button>'+
  '</div>';
  if(ui.kbView==='spice') return seg + seasoningHTML();
  if(ui.kbView==='wash') return seg + washHTML();
  var cur = kbCurrent();
  var chips = NUTRIENT_KB.map(function(g){
    return '<button type="button" class="chip '+(g.key===cur.key?'on':'')+'" data-act="kb-tab" data-v="'+g.key+'">'+esc(g.label)+'</button>';
  }).join('');
  var max = 0;
  cur.foods.forEach(function(f){ if(f.v>max) max=f.v; });
  var rows = cur.foods.map(function(f){
    var pct = max ? Math.max(7, Math.round(f.v/max*100)) : 0; /* 给最小值一个可见宽度 */
    return '<div class="kb-row">'+
      '<div class="kb-name"><span class="kb-emoji">'+f.e+'</span><span>'+esc(f.n)+'</span></div>'+
      '<div class="kb-track"><div class="kb-bar" style="width:'+pct+'%"></div></div>'+
      '<div class="kb-val">'+esc(fmt(f.v))+'<small>'+esc(cur.unit)+'</small></div>'+
    '</div>';
  }).join('');
  var first = cur.foods.slice().sort(function(a,b){ return a.v-b.v; })[0];
  var last = cur.foods.slice().sort(function(a,b){ return b.v-a.v; })[0];
  return seg + '<div class="chips kb-chips">'+chips+'</div>'+
    '<div class="kb-card">'+
      '<div class="kb-head"><div class="kb-title">'+esc(cur.label)+'</div>'+
      '<div class="kb-sub">'+esc(cur.sub)+'</div></div>'+
      '<div class="kb-note">'+esc(cur.note)+'</div>'+
      '<div class="kb-bars">'+rows+'</div>'+
      '<div class="kb-foot">最高 <b>'+esc(last.n)+' '+esc(fmt(last.v))+esc(cur.unit)+'</b> · 最低 <b>'+esc(first.n)+' '+esc(fmt(first.v))+esc(cur.unit)+'</b></div>'+
    '</div>';
}
function seasoningHTML(){
  var groups = SPICE_GROUPS.map(function(g){
    var items = SPICES.filter(function(s){ return s.cat===g.key; });
    var cards = items.map(function(s){
      var open = ui.spiceOpen===s.id;
      return '<div class="spice-card'+(open?' open':'')+'" data-act="spice-toggle" data-v="'+s.id+'">'+
        '<div class="spice-pic">'+(SPICE_ART[s.art]||'')+'</div>'+
        '<div class="spice-info"><b>'+esc(s.name)+'</b><span>'+esc(s.use)+'</span>'+
          (open ? '<em>'+esc(s.tip)+'</em>' : '')+
        '</div>'+
        '<span class="spice-more">'+(open?'收起':'用法')+'</span>'+
      '</div>';
    }).join('');
    return '<div class="spice-group">'+
      '<div class="spice-gtitle"><b>'+esc(g.label)+'</b><span>'+esc(g.note)+'</span></div>'+
      '<div class="spice-grid">'+cards+'</div>'+
    '</div>';
  }).join('');
  return groups+
    '<div class="kb-src-spice">手绘图标为示意图 · 用途为常见做法，具体用法因菜而异</div>';
}
/* v30 清洗蔬果：卡片式，点卡片展开/收起步骤 */
function washHTML(){
  var cards = WASH_GUIDE.map(function(w){
    var open = ui.washOpen===w.id;
    var steps = open ? '<ol class="wash-steps">'+w.steps.map(function(s){ return '<li>'+esc(s)+'</li>'; }).join('')+'</ol>'+
      (w.tip?'<div class="wash-tip">✓ '+esc(w.tip)+'</div>':'') : '';
    return '<div class="wash-card'+(open?' open':'')+'" data-act="wash-toggle" data-v="'+w.id+'">'+
      '<div class="wash-head"><span class="wash-ico">'+w.e+'</span>'+
        '<span class="wash-meta"><b>'+esc(w.name)+'</b><small>'+esc(w.ex)+'</small></span>'+
        '<span class="wash-more">'+(open?'收起':'步骤')+'</span></div>'+
      steps+'</div>';
  }).join('');
  return '<div class="wash-grid">'+cards+'</div>';
}
/* ================= 好吃餐厅（v12） ================= */
function placeCfg(){
  if(!state.placeConfig || typeof state.placeConfig!=='object') state.placeConfig = {};
  var c = state.placeConfig;
  if(!Array.isArray(c.tags) || !c.tags.length) c.tags = clone(DEFAULT_PLACE_TAGS);
  if(!Array.isArray(c.dims) || !c.dims.length) c.dims = clone(DEFAULT_PLACE_DIMS);
  return c;
}
function placeTags(){ return placeCfg().tags; }
function placeDims(){ return placeCfg().dims; }
function placeById(id){
  for(var i=0;i<state.places.length;i++) if(state.places[i].id===id) return state.places[i];
  return null;
}
/* 综合分 = 各维度平均分（只算评过的维度），保留 1 位小数 */
function placeScore(p){
  var sum=0, n=0;
  placeDims().forEach(function(d){ var v=Number((p.scores||{})[d])||0; if(v>0){ sum+=v; n++; } });
  return n ? Math.round(sum/n*10)/10 : 0;
}
function placeStarHTML(v){
  v = Math.max(0, Math.min(5, Math.round(Number(v)||0)));
  return '<span class="stars"><span class="on">'+'★★★★★'.slice(0,v)+'</span><span class="off">'+'☆☆☆☆☆'.slice(0,5-v)+'</span></span>';
}
function placeMatch(p,q){
  if(!q) return true;
  var hay=[p.name,(p.tags||[]).join(' '),p.review||'',p.area||'',p.price||''].join(' ').toLowerCase();
  return hay.indexOf(q.toLowerCase())>-1;
}
function filteredPlaces(){
  var arr = state.places.filter(function(p){
    if(!placeMatch(p, ui.placeQ)) return false;
    if(ui.placeStatus!=='all' && (p.status||'been')!==ui.placeStatus) return false;
    if(ui.placeTag!=='全部' && (p.tags||[]).indexOf(ui.placeTag)<0) return false;
    return true;
  });
  if(ui.placeSort==='score') arr.sort(function(a,b){ return placeScore(b)-placeScore(a) || (b.updatedAt||0)-(a.updatedAt||0); });
  else if(ui.placeSort==='recent') arr.sort(function(a,b){ return (b.updatedAt||0)-(a.updatedAt||0); });
  else arr.sort(function(a,b){ return String(a.name||'').localeCompare(String(b.name||''),'zh'); });
  return arr;
}
/* 封面：first=第一张 / pick=指定一张 / random=随机一张（同一次渲染内稳定） */
function placeCover(p){
  var imgs = p.images||[];
  if(!imgs.length) return null;
  var mode = p.coverMode || 'first';
  if(mode==='pick'){
    for(var i=0;i<imgs.length;i++) if(imgs[i].id===p.coverId) return imgs[i].data;
    return imgs[0].data;
  }
  if(mode==='random'){
    if(!ui.placeRandom) ui.placeRandom = {};
    var k = ui.placeRandom[p.id];
    if(typeof k!=='number' || k>=imgs.length) k = ui.placeRandom[p.id] = Math.floor(Math.random()*imgs.length);
    return imgs[k].data;
  }
  return imgs[0].data;
}
function placeCardHTML(p){
  var imgs = p.images||[];
  var cover = placeCover(p);
  var thumbInner = cover
    ? '<img class="place-thumb" src="'+esc(cover)+'" alt="">'
    : '<span class="place-thumb ph">'+esc(p.ph||'🍽️')+'</span>';
  var reroll = (p.coverMode==='random' && imgs.length>1)
    ? '<button type="button" class="place-reroll" data-act="place-reroll" data-id="'+esc(p.id)+'" aria-label="换一张封面">🎲</button>'
    : '';
  var thumb = '<span class="place-thumb-wrap">'+thumbInner+reroll+'</span>';
  var sc = placeScore(p);
  var tg = (p.tags||[]).slice(0,3).map(function(t){ return '<span class="tag">'+esc(t)+'</span>'; }).join('');
  return '<div class="card place-card" data-act="place-open" data-id="'+esc(p.id)+'">'+ thumb +
    '<div class="place-body">'+
      '<div class="place-name">'+esc(p.name)+(p.status==='want'?'<span class="pbadge want">想去</span>':'')+'</div>'+
      '<div class="place-score">'+(sc ? '<b>★ '+sc+'</b>'+placeStarHTML(sc) : '<span class="pmuted">未评分</span>')+'</div>'+
      '<div class="place-tags">'+tg+(p.area?'<span class="place-area">📍'+esc(p.area)+'</span>':'')+'</div>'+
      (p.review?'<div class="place-review">'+esc(p.review)+'</div>':'')+
    '</div></div>';
}
function placeListHTML(){
  var arr = filteredPlaces();
  if(!arr.length){
    var why = state.places.length ? '当前筛选下没有餐厅' : '还没收藏餐厅';
    return '<div class="empty slim"><div class="big">🍽️</div><h3>'+why+'</h3></div>';
  }
  return arr.map(placeCardHTML).join('');
}
function placesHTML(){
  var status = [['all','全部'],['been','吃过'],['want','想去']].map(function(x){
    return '<button type="button" class="chip '+(ui.placeStatus===x[0]?'on':'')+'" data-act="place-status-f" data-v="'+x[0]+'">'+x[1]+'</button>';
  }).join('');
  var tags = ['全部'].concat(placeTags()).map(function(t){
    return '<button type="button" class="chip '+(ui.placeTag===t?'on':'')+'" data-act="place-tag-f" data-v="'+esc(t)+'">'+esc(t)+'</button>';
  }).join('');
  var sorts = [['score','评分最高'],['recent','最近更新'],['name','按名字']].map(function(x){
    return '<option value="'+x[0]+'"'+(ui.placeSort===x[0]?' selected':'')+'>'+x[1]+'</option>';
  }).join('');
  return '<div class="place-tools">'+
      '<button type="button" class="btn primary" data-act="place-add">＋ 添加餐厅</button>'+
      '<button type="button" class="btn" data-act="place-config">管理标签 / 维度</button>'+
    '</div>'+
    '<input class="search" id="placeSearch" type="search" placeholder="搜店名、标签、评语、商圈" value="'+esc(ui.placeQ)+'" autocomplete="off">'+
    '<div class="chips compact">'+status+'</div>'+
    '<div class="chips compact">'+tags+'</div>'+
    '<div class="place-sort"><span id="placeCount">'+filteredPlaces().length+' 家</span>'+
      '<select class="field" id="placeSortSel">'+sorts+'</select></div>'+
    '<div id="placeList">'+placeListHTML()+'</div>';
}
function updatePlaceList(){
  var box = document.getElementById('placeList');
  if(box) box.innerHTML = placeListHTML();
  var c = document.getElementById('placeCount');
  if(c) c.textContent = filteredPlaces().length+' 家';
}

/* ---- 餐厅详情 ---- */
function placeDetailSheetHTML(){
  var p = placeById(ui.placeDetail);
  if(!p) return '';
  var sc = placeScore(p);
  var imgs = (p.images||[]).map(function(im,i){
    var isC = (p.coverMode==='pick' && p.coverId===im.id);
    return '<button type="button" class="src-img'+(isC?' is-cover':'')+'" data-act="place-img-open" data-id="'+esc(p.id)+'" data-i="'+i+'">'+
      '<img src="'+esc(im.data)+'" alt="图片 '+(i+1)+'">'+
      (isC?'<span class="cover-badge">主图</span>':'')+'</button>';
  }).join('');
  var rates = placeDims().map(function(d){
    var v = Number((p.scores||{})[d])||0;
    return '<div class="rate-row"><span class="rate-name">'+esc(d)+'</span>'+placeStarHTML(v)+
      '<span class="rate-num">'+(v?v+' 星':'未评')+'</span></div>';
  }).join('');
  var tg = (p.tags||[]).map(function(t){ return '<span class="tag">'+esc(t)+'</span>'; }).join('');
  var meta = [];
  if(p.area) meta.push('📍 '+esc(p.area));
  if(p.price) meta.push('人均 '+esc(p.price));
  if(p.status==='want') meta.push('还没去 · 想去');
  var link = p.link ? '<a class="src-link" href="'+esc(p.link)+'" target="_blank" rel="noopener noreferrer">打开地图 / 点评 ↗</a>' : '';
  return '<div class="sheet-top">'+
      '<button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
      '<span class="t">餐厅详情</span>'+
      '<button type="button" data-act="place-edit" data-id="'+esc(p.id)+'">编辑</button></div>'+
    '<div class="sheet-body">'+
      '<div class="place-hero"><div class="place-hero-name">'+esc(p.name)+
        (p.status==='want'?'<span class="pbadge want">想去</span>':'')+'</div>'+
        '<div class="place-hero-score">'+(sc?'<b>★ '+sc+'</b>'+placeStarHTML(sc):'<span class="pmuted">还没有评分</span>')+'</div>'+
        (meta.length?'<div class="place-meta">'+meta.join(' · ')+'</div>':'')+'</div>'+
      (tg?'<div class="section-title">标签</div><div class="place-tag-box">'+tg+'</div>':'')+
      '<div class="section-title">分项评分</div><div class="panel place-rate-box">'+rates+'</div>'+
      (p.review?'<div class="section-title">我的评语</div><div class="panel"><div class="place-review-full">'+esc(p.review)+'</div></div>':'')+
      (imgs?'<div class="section-title">照片</div><div class="img-grid">'+imgs+'</div>':'')+
      (link?'<div class="section-title">链接</div><div class="panel src-panel">'+link+'</div>':'')+
      '<button type="button" class="btn ghost-danger" style="width:100%;margin-top:22px" data-act="place-del" data-id="'+esc(p.id)+'">删除这家餐厅</button>'+
    '</div>';
}
function openPlaceDetail(id){ ui.placeDetail = id; openSheet(placeDetailSheetHTML()); }

/* ---- 新增 / 编辑表单（草稿驱动，重开 sheet 不丢数据） ---- */
function newPlaceDraft(p){
  if(p) return clone(p);
  return { id:'', name:'', status:'been', area:'', price:'', link:'', tags:[], scores:{}, images:[], review:'',
           coverMode:'first', coverId:'', ph:'🍽️' };
}
function openPlaceForm(id){
  ui.placeForm = newPlaceDraft(id ? placeById(id) : null);
  openSheet(placeFormHTML());
}
function syncPlaceForm(){
  var f = ui.placeForm; if(!f) return;
  function val(id){ var e=document.getElementById(id); return e ? e.value : ''; }
  f.name=val('pf-name'); f.area=val('pf-area'); f.price=val('pf-price');
  f.link=val('pf-link'); f.review=val('pf-review');
}
function placeFormHTML(){
  var f = ui.placeForm || newPlaceDraft(null);
  var tagChips = placeTags().map(function(t){
    return '<button type="button" class="pick-chip '+((f.tags||[]).indexOf(t)>-1?'on':'')+'" data-act="place-tag-toggle" data-v="'+esc(t)+'">'+esc(t)+'</button>';
  }).join('');
  var rates = placeDims().map(function(d){
    var cur = Number((f.scores||{})[d])||0;
    var stars = '';
    for(var n=1;n<=5;n++) stars += '<button type="button" class="rate-b '+(n<=cur?'on':'')+'" data-act="place-star" data-dim="'+esc(d)+'" data-v="'+n+'">★</button>';
    return '<div class="rate-row"><span class="rate-name">'+esc(d)+'</span><span class="rate-stars">'+stars+'</span>'+
      '<span class="rate-num">'+(cur?cur+' 星':'未评')+'</span></div>';
  }).join('');
  var cm = f.coverMode || 'first';
  var imgs = (f.images||[]).map(function(im,i){
    var isC = (cm==='pick' && f.coverId===im.id);
    return '<div class="pf-img'+(isC?' is-cover':'')+'"><img src="'+esc(im.data)+'" alt="">'+
      '<button type="button" class="pf-del" data-act="place-img-del" data-i="'+i+'" aria-label="删除图片">×</button>'+
      '<button type="button" class="pf-cover" data-act="place-cover-pick" data-i="'+i+'">'+(isC?'✓ 主图':'设为主图')+'</button></div>';
  }).join('');
  var modes = [['first','用第一张'],['pick','指定一张'],['random','🎲 随机换']].map(function(x){
    return '<button type="button" class="pick-chip '+(cm===x[0]?'on':'')+'" data-act="place-cover-mode" data-v="'+x[0]+'">'+x[1]+'</button>';
  }).join('');
  var phOpts = PLACE_PH.map(function(e){
    return '<button type="button" class="ph-opt '+((f.ph||'🍽️')===e?'on':'')+'" data-act="place-ph" data-v="'+esc(e)+'">'+esc(e)+'</button>';
  }).join('');
  return '<div class="sheet-top">'+
      '<button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
      '<span class="t">'+(f.id?'编辑餐厅':'添加餐厅')+'</span>'+
      '<button type="button" data-act="place-save" data-id="'+esc(f.id)+'">保存</button></div>'+
    '<div class="sheet-body">'+
      '<div class="form-group"><label>店名 *</label><input class="field" id="pf-name" placeholder="比如：巷子里的那家小馆" value="'+esc(f.name)+'"></div>'+
      '<div class="form-group"><label>状态</label><div class="pick-chips">'+
        '<button type="button" class="pick-chip '+(f.status==='been'?'on':'')+'" data-act="place-form-status" data-v="been">吃过</button>'+
        '<button type="button" class="pick-chip '+(f.status==='want'?'on':'')+'" data-act="place-form-status" data-v="want">想去 / 待打卡</button>'+
      '</div></div>'+
      '<div class="form-group field-row"><div><label>商圈 / 位置</label><input class="field" id="pf-area" placeholder="比如：静安寺" value="'+esc(f.area)+'"></div>'+
        '<div><label>人均</label><input class="field" id="pf-price" placeholder="比如：120" value="'+esc(f.price)+'"></div></div>'+
      '<div class="form-group"><label>标签（可多选）</label><div class="pick-chips">'+tagChips+'</div>'+
        '<div class="field-row" style="margin-top:8px"><input class="field" id="pf-newtag" placeholder="新标签，比如：适合请客" autocomplete="off">'+
        '<button type="button" class="btn" style="flex:0 0 72px" data-act="place-tag-new">添加</button></div></div>'+
      '<div class="form-group"><label>分项评分 <span style="font-weight:400">· 点同一颗可清零</span></label>'+
        '<div class="panel place-rate-box">'+rates+'</div>'+
        '<button type="button" class="mini-add" data-act="place-config">＋ 增减 / 改名评分维度</button></div>'+
      '<div class="form-group"><label>封面图</label><div class="pick-chips">'+modes+'</div>'+
        '<div class="pf-imgs">'+imgs+'</div>'+
        '<button type="button" class="btn" style="width:100%" data-act="place-img-pick">＋ 添加图片（最多 6 张）</button></div>'+
      '<div class="form-group"><label>没有照片时显示的图标</label><div class="ph-picker">'+phOpts+'</div></div>'+
      '<div class="form-group"><label>我的评语</label><textarea class="field" id="pf-review" rows="4" placeholder="哪道菜好吃、适合和谁去、要不要订位…">'+esc(f.review||'')+'</textarea></div>'+
      '<div class="form-group"><label>地图 / 点评链接（选填）</label><input class="field" id="pf-link" placeholder="https://…" value="'+esc(f.link||'')+'"></div>'+
      '<button type="button" class="btn-block" data-act="place-save" data-id="'+esc(f.id)+'">保存餐厅</button>'+
    '</div>';
}
function placeSetScore(dim, n){
  syncPlaceForm();
  var f = ui.placeForm; if(!f) return;
  if(!f.scores) f.scores = {};
  f.scores[dim] = (Number(f.scores[dim])===n) ? 0 : n;
  rerenderSheet(placeFormHTML());
}
function placeToggleTag(t){
  syncPlaceForm();
  var f = ui.placeForm; if(!f) return;
  if(!Array.isArray(f.tags)) f.tags = [];
  var i = f.tags.indexOf(t);
  if(i>-1) f.tags.splice(i,1); else f.tags.push(t);
  rerenderSheet(placeFormHTML());
}
function placeAddTag(){
  syncPlaceForm();
  var inp = document.getElementById('pf-newtag');
  var t = inp ? (inp.value||'').trim() : '';
  if(!t){ toast('先写个标签名'); return; }
  var list = placeTags();
  if(list.indexOf(t)<0){ list.push(t); save(); }
  if(ui.placeForm){
    if(!Array.isArray(ui.placeForm.tags)) ui.placeForm.tags=[];
    if(ui.placeForm.tags.indexOf(t)<0) ui.placeForm.tags.push(t);
  }
  rerenderSheet(placeFormHTML());
  toast('标签「'+t+'」已加上');
}
function pickPlaceImages(){
  syncPlaceForm();
  var inp = document.createElement('input');
  inp.type='file'; inp.accept='image/*'; inp.multiple=true;
  inp.onchange = function(){
    var files = Array.prototype.slice.call(inp.files||[]);
    if(!files.length || !ui.placeForm) return;
    if(!Array.isArray(ui.placeForm.images)) ui.placeForm.images=[];
    var left = 6 - ui.placeForm.images.length;
    if(left<=0){ toast('最多 6 张图'); return; }
    var pending = files.slice(0,left), n = 0;
    pending.forEach(function(file){
      compressImage(file, function(data){
        if(data && ui.placeForm) ui.placeForm.images.push({id:uid(), data:data});
        n++;
        if(n===pending.length){ rerenderSheet(placeFormHTML()); toast('图片已加入'); }
      });
    });
  };
  inp.click();
}
function savePlace(id){
  syncPlaceForm();
  var f = ui.placeForm; if(!f) return;
  var name = (f.name||'').trim();
  if(!name){ toast('先填餐厅名字'); return; }
  var now = Date.now(), p = id ? placeById(id) : null;
  var fields = {
    name:name, status:f.status==='want'?'want':'been', area:f.area||'', price:f.price||'', link:f.link||'',
    tags:f.tags||[], scores:f.scores||{}, images:f.images||[], review:f.review||'',
    coverMode:(f.coverMode==='pick'||f.coverMode==='random')?f.coverMode:'first',
    coverId:f.coverId||'', ph:f.ph||'🍽️', updatedAt:now
  };
  if(p){ for(var k in fields) if(fields.hasOwnProperty(k)) p[k]=fields[k]; }
  else { fields.id=uid(); fields.createdAt=now; state.places.push(fields); }
  if(save()){
    ui.placeForm = null; ui.placeRandom = {};
    closeSheet(); render();
    toast(p ? '已更新「'+name+'」' : '已收进「'+name+'」');
  }
}
function deletePlace(id){
  var p = placeById(id); if(!p) return;
  if(!confirm('删除「'+p.name+'」？照片和评语也会一起删掉。')) return;
  state.places = state.places.filter(function(x){ return x.id!==id; });
  save(); closeSheet(); render(); toast('已删除');
}

/* ---- 标签 / 评分维度词表管理 ---- */
function placeConfigSheetHTML(){
  var tab = ui.pcfgTab || 'tag';
  var list = tab==='tag' ? placeTags() : placeDims();
  var rows = list.map(function(name,i){
    return '<div class="pcfg-row"><input class="field pcfg-name" data-pcfg-i="'+i+'" value="'+esc(name)+'">'+
      '<button type="button" class="del" data-act="pcfg-del" data-i="'+i+'" aria-label="删除">×</button></div>';
  }).join('');
  return '<div class="sheet-top">'+
      '<button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
      '<span class="t">管理标签 / 评分维度</span><span style="min-width:44px"></span></div>'+
    '<div class="sheet-body">'+
      '<div class="cat-sheet-tabs">'+
        '<button type="button" data-act="pcfg-tab" data-v="tag" class="'+(tab==='tag'?'on':'')+'">餐厅标签</button>'+
        '<button type="button" data-act="pcfg-tab" data-v="dim" class="'+(tab==='dim'?'on':'')+'">评分维度</button></div>'+
      '<div class="hint tight">直接改名字后按回车或点别处即可保存；改名会自动同步到已收藏的餐厅。删掉的词也会从餐厅上移除。</div>'+
      '<div class="panel">'+rows+'</div>'+
      '<div class="field-row" style="margin-top:12px"><input class="field" id="pcfg-new" placeholder="'+(tab==='tag'?'新标签名':'新维度名，比如：摆盘')+'" autocomplete="off">'+
        '<button type="button" class="btn primary" style="flex:0 0 72px" data-act="pcfg-add">添加</button></div>'+
      '<div class="hint">标签用来分类（菜系、场合、氛围…），评分维度是你打分的不同方面。两边都能任意增减。</div>'+
    '</div>';
}
function pcfgAdd(){
  var inp = document.getElementById('pcfg-new');
  var v = inp ? (inp.value||'').trim() : '';
  if(!v){ toast('先写个名字'); return; }
  var list = ui.pcfgTab==='tag' ? placeTags() : placeDims();
  if(list.indexOf(v)>-1){ toast('已经有这个名字了'); return; }
  list.push(v); save();
  rerenderSheet(placeConfigSheetHTML()); toast('已添加「'+v+'」');
}
function pcfgDel(i){
  var isTag = ui.pcfgTab==='tag';
  var list = isTag ? placeTags() : placeDims();
  if(list.length<=1){ toast('至少留一个'); return; }
  var old = list[i]; if(old===undefined) return;
  list.splice(i,1);
  state.places.forEach(function(p){
    if(isTag) p.tags = (p.tags||[]).filter(function(t){ return t!==old; });
    else if(p.scores) delete p.scores[old];
  });
  save(); rerenderSheet(placeConfigSheetHTML()); toast('已删除「'+old+'」');
}
function pcfgRename(el){
  var i = Number(el.getAttribute('data-pcfg-i'));
  var isTag = ui.pcfgTab==='tag';
  var list = isTag ? placeTags() : placeDims();
  var old = list[i], nv = (el.value||'').trim();
  if(nv===old || !nv || list.indexOf(nv)>-1){
    rerenderSheet(placeConfigSheetHTML());
    if(nv && nv!==old) toast('名字重复了');
    return;
  }
  list[i] = nv;
  state.places.forEach(function(p){
    if(isTag) p.tags = (p.tags||[]).map(function(t){ return t===old ? nv : t; });
    else if(p.scores && p.scores[old]!==undefined){ p.scores[nv]=p.scores[old]; delete p.scores[old]; }
  });
  save(); rerenderSheet(placeConfigSheetHTML()); toast('已改成「'+nv+'」');
}
/* ================= /好吃餐厅 ================= */

function pickerListHTML(q){
  var arr = state.recipes.filter(function(r){ return !q || matchQuery(r,q); });
  if(!arr.length) return '<div class="empty slim"><p>没找到这道菜</p></div>';
  return arr.map(function(r){
    var c = iconFor(r);
    var pThumb = r.cover ? '<img class="thumb-img" src="'+esc(r.cover)+'" alt="">' : c.emoji;
    return '<div class="pick-row" data-act="picker-pick" data-id="'+esc(r.id)+'">'+
      '<span class="thumb'+(r.cover?' has-img':'')+'" style="background:'+c.bg+'">'+pThumb+'</span>'+
      '<span class="pick-body"><b>'+esc(r.title)+'</b><small>'+esc(methodText(r))+' · 基准 '+esc(r.baseServings||2)+' 人份</small></span>'+
      '<span class="pick-add">＋</span></div>';
  }).join('');
}
function pickerHTML(){
  return '<div class="sheet-top"><button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
    '<span class="t">选一道菜 · '+esc(fmtDay(ui.calDay))+'</span><span style="min-width:44px"></span></div>'+
    '<div class="sheet-body"><input class="search" id="pickerSearch" type="search" placeholder="搜菜名或分类" autocomplete="off">'+
    '<div id="pickerList">'+pickerListHTML('')+'</div></div>';
}
function rebuildLogItems(date){
  var prefix = date+'|';
  var kept = {};
  state.checklist = state.checklist.filter(function(x){
    if(x.logKey && x.logKey.indexOf(prefix)===0){
      if(x.done){ kept[x.name+'|'+(x.u||'')]=1; return true; }
      return false;
    }
    return true;
  });
  var f = profileFactor();
  var merged = {}, order = [];
  logDay(date).recipes.forEach(function(it){
    var r = recipeById(it.recipeId); if(!r) return;
    var ratio = it.servings/(r.baseServings||2);
    (r.ingredients||[]).forEach(function(ing){
      var k = ing.n+'|'+(ing.u||'');
      if(kept[k]) return;
      if(!merged[k]){ merged[k] = {name:ing.n, u:ing.u||'', q:null, t:ingType(ing)}; order.push(k); }
      var q = scaleForIng(ing, ratio, f);
      if(q!==null) merged[k].q = merged[k].q===null ? q : friendlySum(merged[k].q, q);
    });
  });
  var title = fmtDay(date)+' · 饮食记录';
  order.forEach(function(k){
    state.checklist.push({
      id:uid(), name:merged[k].name, q:merged[k].q, u:merged[k].u, t:merged[k].t,
      recipeId:'log', recipeTitle:title, logKey:date+'|auto', done:false
    });
  });
}
function addLogRecipe(date, rid){
  var r = recipeById(rid); if(!r) return false;
  var day = ensureLog(date);
  var key = date+'|'+rid;
  if(day.recipes.some(function(x){ return x.key===key; })) return false;
  day.recipes.push({key:key, recipeId:rid, title:r.title, servings:1});
  rebuildLogItems(date);
  save();
  return true;
}
function changeLogServings(date, key, delta){
  var day = logDay(date);
  day.recipes.forEach(function(it){ if(it.key===key) it.servings = Math.min(10, Math.max(1, it.servings+delta)); });
  rebuildLogItems(date); save();
}
function removeLogRecipe(date, key){
  var day = ensureLog(date);
  day.recipes = day.recipes.filter(function(x){ return x.key!==key; });
  rebuildLogItems(date);
  if(!day.recipes.length && !day.notes.length) delete state.log[date];
  save();
}
function addLogNote(date, text){
  if(!text) return;
  ensureLog(date).notes.push({id:uid(), text:text});
  save();
}
function removeLogNote(date, id){
  var day = ensureLog(date);
  day.notes = day.notes.filter(function(n){ return n.id!==id; });
  if(!day.recipes.length && !day.notes.length) delete state.log[date];
  save();
}

/* ================= 分类管理 ================= */
function catSheetHTML(){
  var tab = ui.catTab || 'food';
  var top = '<div class="sheet-top">'+
      '<button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
      '<span class="t">分类管理</span>'+
      '<button type="button" data-act="cat-reset">恢复默认</button></div>';
  var tabs = '<div class="cat-sheet-tabs">'+
      '<button type="button" data-act="cat-tab" data-v="food" class="'+(tab==='food'?'on':'')+'">食材分类</button>'+
      '<button type="button" data-act="cat-tab" data-v="method" class="'+(tab==='method'?'on':'')+'">制作方式</button></div>';
  return top + '<div class="sheet-body">' + tabs + (tab==='food'?catFoodHTML():catMethodHTML()) + '</div>';
}
function catFoodHTML(){
  var h = '<div class="hint">直接改名字就会同步更新已有菜谱上的分类标记；× 删除时对应标记也会一起清掉。每个大类里的细分可单独增减。</div>';
  foodTree().forEach(function(g,i){
    h += '<div class="cat-edit-group">'+
      '<div class="cat-edit-row">'+
        '<input class="field cat-emoji" data-cact="food-emoji" data-i="'+i+'" value="'+esc(g.emoji||'🍽️')+'" maxlength="4" aria-label="图标">'+
        '<input class="field" data-cact="food-name" data-i="'+i+'" value="'+esc(g.name)+'" aria-label="大类名称">'+
        '<button type="button" class="del" data-act="cat-del" data-v="food1:'+i+'">×</button>'+
      '</div><div class="cat-sub">'+
      (g.items||[]).map(function(it,j){
        return '<div class="cat-edit-row sub">'+
          '<input class="field" data-cact="food-sub" data-i="'+i+'" data-j="'+j+'" value="'+esc(it)+'" aria-label="细分名称">'+
          '<button type="button" class="del" data-act="cat-del" data-v="food2:'+i+':'+j+'">×</button></div>';
      }).join('')+
      '<div class="cat-add-row"><input class="field" id="catSub-'+i+'" placeholder="加一个细分，如 五花肉">'+
      '<button type="button" class="mini-add" data-act="cat-add" data-v="food2:'+i+'">+ 添加</button></div>'+
      '</div></div>';
  });
  h += '<div class="cat-add-row boxed"><input class="field" id="catBigNew" placeholder="新大类名称，如 羊肉">'+
       '<button type="button" class="mini-add" data-act="cat-add" data-v="food1">+ 新大类</button></div>';
  return h;
}
function catMethodHTML(){
  var h = '<div class="hint">制作方式用于筛选和标注，比如「电饭锅」「空气炸锅」。改名字会同步更新菜谱上的标记。</div>';
  h += methods().map(function(m,i){
    return '<div class="cat-edit-row">'+
      '<input class="field" data-cact="method-name" data-i="'+i+'" value="'+esc(m)+'" aria-label="做法名称">'+
      '<button type="button" class="del" data-act="cat-del" data-v="method:'+i+'">×</button></div>';
  }).join('');
  h += '<div class="cat-add-row boxed"><input class="field" id="catMethodNew" placeholder="新做法，如 砂锅">'+
       '<button type="button" class="mini-add" data-act="cat-add" data-v="method">+ 添加</button></div>';
  return h;
}
function catAdd(v){
  var p = v.split(':'), cats = catState(), val;
  if(p[0]==='food1'){
    val = (document.getElementById('catBigNew').value||'').trim();
    if(!val){ toast('先填大类名称'); return; }
    if(cats.foods.some(function(g){return g.name===val;})){ toast('已经有这个大类了'); return; }
    cats.foods.push({name:val, emoji:'🍽️', bg:'#E7E1D8', items:[]});
  }else if(p[0]==='food2'){
    var gi = Number(p[1]), g = cats.foods[gi];
    val = (document.getElementById('catSub-'+gi).value||'').trim();
    if(!val){ toast('先填细分名称'); return; }
    if(g.items.indexOf(val)>-1){ toast('已经有这个细分了'); return; }
    g.items.push(val);
  }else{
    val = (document.getElementById('catMethodNew').value||'').trim();
    if(!val){ toast('先填做法名称'); return; }
    if(cats.methods.indexOf(val)>-1){ toast('已经有这个做法了'); return; }
    cats.methods.push(val);
  }
  save(); render(); openSheet(catSheetHTML()); toast('已添加');
}
function catDelete(v){
  var p = v.split(':'), cats = catState();
  if(p[0]==='food1'){
    var i=Number(p[1]), g=cats.foods[i]; if(!g) return;
    if(cats.foods.length<=1){ toast('至少保留一个大类'); return; }
    if(!confirm('删除大类「'+g.name+'」？已有菜谱上的这个分类标记也会移除。')) return;
    state.recipes.forEach(function(r){ r.foods=(r.foods||[]).filter(function(f){ return f.split('/')[0]!==g.name; }); });
    cats.foods.splice(i,1);
    if(ui.food===g.name){ ui.food='全部'; ui.sub='全部'; }
  }else if(p[0]==='food2'){
    var gi=Number(p[1]), j=Number(p[2]), gg=cats.foods[gi]; if(!gg) return;
    var sub=gg.items[j]; if(sub===undefined) return;
    if(!confirm('删除细分「'+sub+'」？已有菜谱上的这个标记也会移除。')) return;
    state.recipes.forEach(function(r){ r.foods=(r.foods||[]).filter(function(f){ return f!==gg.name+'/'+sub; }); });
    gg.items.splice(j,1);
    if(ui.sub===sub) ui.sub='全部';
  }else{
    var k=Number(p[1]), m=cats.methods[k]; if(m===undefined) return;
    if(cats.methods.length<=1){ toast('至少保留一种做法'); return; }
    if(!confirm('删除做法「'+m+'」？已有菜谱上的这个标记也会移除。')) return;
    state.recipes.forEach(function(r){ r.methods=(r.methods||[]).filter(function(x){ return x!==m; }); });
    cats.methods.splice(k,1);
    if(ui.method===m) ui.method='全部';
  }
  save(); render(); openSheet(catSheetHTML()); toast('已删除');
}
function catRename(el){
  var kind = el.getAttribute('data-cact'), i = Number(el.getAttribute('data-i')), j = Number(el.getAttribute('data-j'));
  var val = (el.value||'').trim(), cats = catState(), old, dup = false;
  if(kind==='food-emoji'){ if(cats.foods[i]){ cats.foods[i].emoji = val||'🍽️'; save(); } return; }
  if(kind==='food-name'){ old=cats.foods[i].name; dup=cats.foods.some(function(g,k){return k!==i&&g.name===val;}); }
  else if(kind==='food-sub'){ old=cats.foods[i].items[j]; dup=cats.foods[i].items.some(function(x,k){return k!==j&&x===val;}); }
  else { old=cats.methods[i]; dup=cats.methods.some(function(x,k){return k!==i&&x===val;}); }
  if(!val || dup){ el.value = old; toast(dup?'已经有同名分类了':'名称不能为空'); return; }
  if(val===old) return;
  if(kind==='food-name'){
    cats.foods[i].name = val;
    state.recipes.forEach(function(r){ r.foods=(r.foods||[]).map(function(f){ var pp=f.split('/'); return pp[0]===old ? val+(pp[1]?'/'+pp[1]:'') : f; }); });
    if(ui.food===old) ui.food=val;
  }else if(kind==='food-sub'){
    cats.foods[i].items[j] = val;
    var big=cats.foods[i].name;
    state.recipes.forEach(function(r){ r.foods=(r.foods||[]).map(function(f){ return f===big+'/'+old ? big+'/'+val : f; }); });
    if(ui.sub===old) ui.sub=val;
  }else{
    cats.methods[i] = val;
    state.recipes.forEach(function(r){ r.methods=(r.methods||[]).map(function(m){ return m===old?val:m; }); });
    if(ui.method===old) ui.method=val;
  }
  save(); render(); toast('已改名，菜谱标记同步更新');
}
function catReset(){
  if(!confirm('恢复成默认分类？你自己加的大类、细分和做法都会被替换。')) return;
  state.categories = { foods: clone(DEFAULT_FOOD_TREE), methods: clone(DEFAULT_METHODS) };
  ui.food='全部'; ui.sub='全部'; ui.method='全部';
  save(); render(); openSheet(catSheetHTML()); toast('已恢复默认分类');
}

/* ================= 平台菜谱导入 ================= */
/* ================= 分享内容解析 v7 =================
   目标：覆盖小红书 / B站 / 抖音常见的分享文本写法
   - emoji / 括号 / 符号前缀的小标题
   - 小标题与内容同一行（【食材】番茄 2 个、鸡蛋 3 个）
   - 一行多食材（顿号、逗号分隔）
   - 1. / 1、/ ① / 1️⃣ / 一、/ Step 1 等步骤编号
   - 完全没有小标题时靠启发式分段
   纯逻辑，不依赖 DOM，可单独在 Node 里跑断言。
*/
var ING_WORDS = '食材准备|食材清单|材料清单|准备食材|所需材料|需要准备|用料清单|食材|用料|材料|配料|原料|备料|佐料|主料';
var STEP_WORDS = '做法步骤|制作步骤|制作方法|制作过程|操作步骤|做法流程|开始制作|烹饪步骤|做法|步骤|制作|教程|过程|烹饪|操作';
var ING_H_RE = new RegExp('^(?:' + ING_WORDS + ')\\s*(?:清单|列表|部分|准备|如下)?\\s*[:：]\\s*(.*)$');
var STEP_H_RE = new RegExp('^(?:' + STEP_WORDS + ')\\s*(?:清单|列表|部分|准备|如下)?\\s*[:：]\\s*(.*)$');
var ING_BARE_RE = new RegExp('^(?:' + ING_WORDS + ')\\s*(?:清单|列表|部分|准备|如下)?$');
var STEP_BARE_RE = new RegExp('^(?:' + STEP_WORDS + ')\\s*(?:清单|列表|部分|准备|如下)?$');
var NOTE_H_RE = /^(?:小贴士|小提示|备注|提示|注意|要点|诀窍|tips?)\s*[:：]?\s*(.*)$/i;

function isNoiseLine(l){
  var s = String(l || '').trim();
  if(!s) return true;
  if(/^https?:\/\/\S+$/.test(s)) return true;
  if(/^(?:[#＃][^\s#＃]+\s*)+$/.test(s)) return true;   // #家常菜 #减脂餐 这类话题行
  if(/^@\S+/.test(s)) return true;
  if(/(复制此链接|复制打开|打开.*App|打开.*小红书|发布了一篇|分享给你|长按复制|戳这里|点击链接|看看【|惊喜哦|口令)/.test(s) && s.length < 140) return true;
  if(/^(来自|发布于|编辑于|图片|视频|收藏|点赞|评论)/.test(s) && s.length < 24) return true;
  return false;
}
function cleanLine(l){
  var s = String(l || '').replace(/^[\s\u200b]+/, '');
  s = s.replace(/^\d+(?:\uFE0F)?\u20E3\s*/, '');            // 1️⃣ 2️⃣
  s = s.replace(/^[\(（]?\d+[\)）\.、:：]\s*/, '');          // 1. 1、1) （1）
  s = s.replace(/^[①②③④⑤⑥⑦⑧⑨⑩]\s*/, '');                // ①
  s = s.replace(/^第?[一二三四五六七八九十]+[、\.步]\s*/, ''); // 一、第一步
  s = s.replace(/^Step\s*\d+\s*[:：.]?\s*/i, '');
  s = s.replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '');          // 兜底：行首 emoji / 项目符号 / 括号
  s = s.replace(/[\]】）)]+$/, '');                            // 行尾括号
  return s.trim();
}
function isNumbered(l){
  return /^\s*(?:\d+[\.、\)）:：]|\d+\uFE0F?\u20E3|[①②③④⑤⑥⑦⑧⑨⑩]|第?[一二三四五六七八九十]+[、\.]|Step\s*\d+)/i.test(String(l || ''));
}
function looksLikeIng(s){
  if(isNumbered(s)) return false;
  var parts = String(s).split(/[、，,；;]/).filter(Boolean);
  if(parts.length >= 2){
    return parts.every(function(p){
      return p.length <= 16 && (/\d/.test(p) || /(适量|少许|若干|半)/.test(p));
    });
  }
  if(s.length > 26 || /[，。！？；;]/.test(s)) return false;
  return /\d/.test(s) || /(适量|少许|若干|一点点|半)/.test(s);
}
function cleanTitle(s){
  var t = cleanLine(String(s || ''))
    .replace(/(减脂期必做|真的绝了|巨好吃|超好吃|保姆级|天花板|必做|必学|绝了|太香了|巨简单|超简单|零失败|0失败|懒人版|快手|家常菜|教程|做法|来了|分享|笔记|这道)/g, '')
    .replace(/#[\u4e00-\u9fa5A-Za-z0-9_]+/g, '')
    .replace(/[|｜].*$/, '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u20E3]/gu, '')
    .replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '')
    .replace(/[，,。!！?？~～].*$/, '')
    .trim();
  return t.slice(0, 26) || '';
}
function extractTitle(lines, fullText){
  var i, m;
  for(i = 0; i < lines.length; i++){
    if((m = lines[i].match(/(?:菜名|名称|标题|食谱|菜谱)\s*[:：]\s*(.+)$/))){
      var tt = cleanTitle(m[1]); if(tt) return { title: tt, idx: i };
    }
  }
  for(i = 0; i < Math.min(lines.length, 6); i++){
    if((m = lines[i].match(/[【「《\[]([^】」》\]]{2,26})[】」》\]]/)) && !/(食材|做法|步骤|材料|教程|用料)/.test(m[1])){
      var bt = cleanTitle(m[1]); if(bt) return { title: bt, idx: i };
    }
  }
  if(lines.length){
    var ft = cleanTitle(lines[0]); if(ft) return { title: ft, idx: 0 };
  }
  if((m = String(fullText || '').match(/【([^】]{2,30})】/))){
    var lt = cleanTitle(m[1]); if(lt) return { title: lt, idx: -1 };
  }
  return { title: '导入的菜谱', idx: -1 };
}
function sectionOf(line){
  var raw = String(line || '').trim();
  var bracket = raw.match(/^[\[【]\s*([^\]】]{1,14})\s*[\]】]\s*(.*)$/);
  var body = bracket ? bracket[1].trim() : cleanLine(raw);
  var rest = bracket ? bracket[2].trim() : '';
  var s = body.replace(/[\[\]【】（）()]+$/g, '').trim();
  var m;
  // 小红书爱用 💡 / 📌 直接带一句提示，没有「小贴士」三个字
  if(!bracket && /^[💡📌⚠️✨🔔]/.test(raw)){
    var nt = cleanLine(raw);
    if(nt && !ING_BARE_RE.test(nt) && !STEP_BARE_RE.test(nt)) return { k: 'note', rest: nt };
  }
  if((m = s.match(NOTE_H_RE))) return { k: 'note', rest: (m[1] || '').trim() || rest };
  if((m = s.match(ING_H_RE)))  return { k: 'ing',  rest: (m[1] || '').trim() || rest };
  if((m = s.match(STEP_H_RE))) return { k: 'step', rest: (m[1] || '').trim() || rest };
  var bare = s.replace(/[:：]\s*$/, '').trim();
  if(ING_BARE_RE.test(bare))  return { k: 'ing',  rest: rest };
  if(STEP_BARE_RE.test(bare)) return { k: 'step', rest: rest };
  return null;
}
function splitIngLine(s){
  var parts = String(s).split(/[、，,；;]/).map(function(x){ return x.trim(); }).filter(Boolean);
  if(parts.length < 2) return [s];
  var allOk = parts.every(function(p){
    return p.length <= 18 && (/\d/.test(p) || /(适量|少许|若干|一点点|半)/.test(p));
  });
  return allOk ? parts : [s];
}
function splitStepLine(s){
  var parts = String(s).split(/\s+(?=\d+[\.、\)）]\s*\S)/).map(function(x){ return x.trim(); }).filter(Boolean);
  return parts.length > 1 ? parts : [s];
}
function parseImport(raw, urlOverride){
  var text = String(raw || '').replace(/\r/g, '');
  var urls = text.match(/https?:\/\/[^\s，,、"'<>）)\]】]+/g) || [];
  var url = (urlOverride || '').trim() || urls[0] || '';
  var platform = detectPlatform(url, text);
  var lines = text.split('\n').map(function(l){ return l.trim(); }).filter(function(l){ return !isNoiseLine(l); });
  var ti = extractTitle(lines, text);
  var title = ti.title || '导入的菜谱';
  if(ti.idx >= 0) lines.splice(ti.idx, 1);

  var ingLines = [], stepLines = [], noteLines = [], mode = '', seenStep = false;
  function pushIng(s){ splitIngLine(s).forEach(function(p){ var c = cleanLine(p); if(c) ingLines.push(c); }); }
  function pushStep(s){ splitStepLine(s).forEach(function(p){ var c = cleanLine(p); if(c) stepLines.push(c); }); }
  lines.forEach(function(l){
    var sec = sectionOf(l);
    if(sec){
      mode = sec.k;
      if(sec.k === 'step') seenStep = true;
      if(sec.rest){
        if(sec.k === 'ing') pushIng(sec.rest);
        else if(sec.k === 'step') pushStep(sec.rest);
        else noteLines.push(cleanLine(sec.rest));
      }
      return;
    }
    var s = cleanLine(l);
    if(!s) return;
    if(mode === 'ing'){ pushIng(s); return; }
    if(mode === 'step'){ pushStep(s); return; }
    if(mode === 'note'){ noteLines.push(s); return; }
    if(isNumbered(l)){ seenStep = true; pushStep(s); return; }
    if(seenStep){ pushStep(s); return; }
    if(looksLikeIng(s)){ pushIng(s); return; }
    pushStep(s);
  });
  ingLines = ingLines.filter(Boolean);
  stepLines = stepLines.filter(Boolean);
  var onlyLink = !!url && !ingLines.length && !stepLines.length;
  var warn = '';
  if(onlyLink) warn = '这段分享里只有链接和口令，没有帖子正文。请在 App 里长按复制正文，或把帖子截图发给我整理。';
  else if(!ingLines.length && !stepLines.length) warn = '没读到食材和做法，原文已保留，可以手填或让 AI 整理。';
  else if(!ingLines.length) warn = '只读到做法，食材请补一下，或用 AI 整理。';
  else if(!stepLines.length) warn = '只读到食材，做法请补一下，或用 AI 整理。';
  return {
    title: title, ings: ingLines.join('\n'), steps: stepLines.join('\n'), note: noteLines.join('\n'),
    url: url, platform: platform, raw: text, found: !!(ingLines.length || stepLines.length),
    nIng: ingLines.length, nStep: stepLines.length, onlyLink: onlyLink, warn: warn
  };
}
function parseIngLines(text){
  var UNIT = 'g|克|kg|千克|斤|两|ml|毫升|l|升|个|只|根|片|瓣|颗|块|条|袋|把|茶匙|汤匙|勺|杯|包|盒|罐|束|撮|滴|棵|头|尾|张';
  var numRe = new RegExp('^(.+?)\\s*(\\d+(?:\\.\\d+)?)\\s*(' + UNIT + ')?\\s*$', 'i');
  var cnRe = new RegExp('^(.+?)\\s*(半|两|一|二|三|四|五|六|七|八|九|十)\\s*(' + UNIT + ')\\s*$');
  var cnMap = { '半': 0.5, '两': 2, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10 };
  return String(text || '').split(/\n+/).map(function(line){
    var s = cleanLine(line);
    if(!s) return null;
    var q = null, u = '', n = s, mm;
    if((mm = s.match(numRe))){ n = mm[1].trim(); q = Number(mm[2]); u = mm[3] || ''; }
    else if((mm = s.match(cnRe))){ n = mm[1].trim(); q = cnMap[mm[2]]; u = mm[3] || ''; }
    else {
      var ma = s.match(/^(.+?)\s*(适量|少许|若干|一点点|按口味)\s*$/);
      if(ma) n = ma[1].trim();
    }
    n = n.replace(/^[\[\]【】（）()]+/, '').trim();
    if(!n) return null;
    return { n: n, q: q, u: u, t: guessSeasoning(n) ? 'se' : 'main' };
  }).filter(Boolean);
}
/* 从 AI 回复里抠出第一个完整 JSON（对象或数组），忽略解释文字与代码块 */
function findJSON(text){
  var s = String(text || '').trim();
  s = s.replace(/^```(?:json|JSON)?\s*/, '').replace(/```\s*$/, '').trim();
  try { var whole = JSON.parse(s); if(whole && typeof whole === 'object') return whole; } catch(e){}
  var pos = 0;
  while(true){
    var a = s.indexOf('{', pos), b = s.indexOf('[', pos);
    var start = (a < 0) ? b : (b < 0) ? a : Math.min(a, b);
    if(start < 0) return null;
    var open = s.charAt(start), close = open === '{' ? '}' : ']';
    var depth = 0, inStr = false, escaped = false, end = -1;
    for(var i = start; i < s.length; i++){
      var c = s.charAt(i);
      if(inStr){
        if(escaped) escaped = false;
        else if(c === '\\') escaped = true;
        else if(c === '"') inStr = false;
        continue;
      }
      if(c === '"'){ inStr = true; continue; }
      if(c === open) depth++;
      else if(c === close){ depth--; if(depth === 0){ end = i; break; } }
    }
    if(end > start){
      try { var v = JSON.parse(s.slice(start, end + 1)); if(v && typeof v === 'object') return v; } catch(e){}
    }
    pos = start + 1;
  }
}
/* 兼容 AI 常用的中文字段名 / 分组写法；分组时保留食材或调味料类型 */
function normAI(d){
  if(!d || typeof d !== 'object') return {};
  function pick(keys){
    for(var i = 0; i < keys.length; i++){
      var v = d[keys[i]];
      if(v !== undefined && v !== null && v !== '') return v;
    }
    return undefined;
  }
  function tag(x, t){
    if(typeof x === 'string') return { n:x, t:t };
    if(x && typeof x === 'object'){
      var tt = (x.t === 'se' || x.t === 'main') ? x.t : t;
      return { n:x.n || x.name || '', q:x.q, u:x.u || '', t:tt };
    }
    return null;
  }
  var o = {
    title: pick(['title', '菜名', '名称', '名字', 'recipe', 'name']),
    minutes: pick(['minutes', 'time', '耗时', '时间', '烹饪时间']),
    baseServings: pick(['baseServings', 'servings', 'serv', '份数', '人份', '份量']),
    note: pick(['note', 'tips', '小贴士', '备注', '提示']),
    tags: pick(['tags', '标签', '关键词']),
    foods: pick(['foods', '食材分类', '分类']),
    methods: pick(['methods', '做法分类', '方式', '烹饪方式']),
    sourceUrl: pick(['sourceUrl', 'url', '链接', '原帖']),
    sourcePlatform: pick(['sourcePlatform', 'platform', '平台', '来源']),
    images: pick(['images', '图片', '配图']),
    score: pick(['score', '评分', '推荐度'])
  };
  var ing = pick(['ingredients', '食材', '材料', '用料', '配料', '食材清单', '材料清单']);
  if(ing && !Array.isArray(ing) && typeof ing === 'object'){
    var arr = [];
    Object.keys(ing).forEach(function(k){
      if(!Array.isArray(ing[k])) return;
      var isSe = /调味|调料|佐料/.test(k);
      ing[k].forEach(function(x){ var z = tag(x, isSe ? 'se' : 'main'); if(z) arr.push(z); });
    });
    ing = arr;
  }
  if(!Array.isArray(ing)){
    var a = pick(['主料', '食材']) || [], b = pick(['调味料', '调料', '调味']) || [];
    ing = [];
    if(Array.isArray(a)) a.forEach(function(x){ var z = tag(x, 'main'); if(z) ing.push(z); });
    if(Array.isArray(b)) b.forEach(function(x){ var z = tag(x, 'se'); if(z) ing.push(z); });
  }
  if(typeof ing === 'string') ing = ing.split(/\n+|[、，,]/).map(function(x){ return x.trim(); }).filter(Boolean);
  o.ingredients = ing;
  var steps = pick(['steps', '做法', '步骤', '制作步骤', '流程', '做法步骤']);
  if(typeof steps === 'string') steps = steps.split(/\n+|\s+(?=\d+[\.、\)）])/).map(cleanLine).filter(Boolean);
  o.steps = steps;
  return o;
}
/* ================= 批量导入：选题雷达候选清单 ================= */
function ingFromAI(arr){
  var out = [];
  (arr || []).forEach(function(x){
    if(typeof x === 'string'){
      parseIngLines(x).forEach(function(i){ out.push(i); });
      return;
    }
    if(!x || typeof x !== 'object') return;
    var n = String(x.n || x.name || '').trim();
    if(!n) return;
    var q = (x.q === undefined || x.q === null || x.q === '') ? null : Number(x.q);
    if(!isFinite(q)) q = null;
    var u = String(x.u || '').trim();
    var t = (x.t === 'se' || x.t === 'main') ? x.t : (guessSeasoning(n) ? 'se' : 'main');
    out.push({ n:n, q:q, u:u, t:t });
  });
  return out;
}
function ingLinesFromAI(arr){
  return (arr || []).map(function(x){
    if(typeof x === 'string') return x;
    if(!x || typeof x !== 'object') return '';
    return [x.n || x.name || '', (x.q === undefined || x.q === null || x.q === '') ? '' : x.q, x.u || '']
      .filter(function(a){ return a !== ''; }).join(' ');
  }).filter(Boolean).join('\n');
}
function aiRecipes(txt){
  var v = findJSON(txt);
  if(!v) return null;
  var arr;
  if(Array.isArray(v)) arr = v;
  else {
    arr = v.recipes || v['菜谱'] || v.list || v.items || v.data;
    if(!Array.isArray(arr)) arr = [v];
  }
  var out = arr.map(normAI).filter(function(d){
    return d && (d.title || (Array.isArray(d.ingredients) && d.ingredients.length) || (Array.isArray(d.steps) && d.steps.length));
  });
  return out.length ? out : null;
}
function normTitle(s){
  return String(s || '').replace(/[\s\-—·（）()【】\[\]、,，。!！~]/g, '').toLowerCase();
}
function dupTitles(){
  var set = {};
  state.recipes.forEach(function(r){ set[normTitle(r.title)] = true; });
  return set;
}
function validFoods(arr){
  if(!Array.isArray(arr) || !arr.length) return null;
  var out = [];
  foodTree().forEach(function(g){
    (g.items || []).forEach(function(it){
      var full = g.name + '/' + it;
      if(arr.indexOf(full) > -1 || arr.indexOf(it) > -1){
        if(out.indexOf(full) < 0) out.push(full);
      }
    });
  });
  return out.length ? out : null;
}
function validMethods(arr){
  if(!Array.isArray(arr) || !arr.length) return null;
  var out = [], valid = methods();
  arr.forEach(function(m){
    if(valid.indexOf(m) > -1){ if(out.indexOf(m) < 0) out.push(m); return; }
    for(var i = 0; i < valid.length; i++){
      if(valid[i].indexOf(m) > -1 || m.indexOf(valid[i]) > -1){
        if(out.indexOf(valid[i]) < 0) out.push(valid[i]);
        break;
      }
    }
  });
  return out.length ? out : null;
}
function recipeFromAI(d, m){
  var title = String(d.title || '').trim();
  if(!title) return null;
  var ings = ingFromAI(d.ingredients);
  var steps = (Array.isArray(d.steps) ? d.steps : []).map(cleanLine).filter(Boolean);
  var url = String(d.sourceUrl || d.url || (m && m.url) || '').trim();
  var vf = validFoods(d.foods), vm = validMethods(d.methods);
  var rawImgs = d.images;
  if(typeof rawImgs === 'string') rawImgs = [rawImgs];
  var imgs = (Array.isArray(rawImgs) ? rawImgs : [])
    .filter(function(x){ return /^(https?:\/\/|data:image\/)/i.test(String(x)); })
    .slice(0, 6).map(function(x){ return { id:uid(), data:String(x) }; });
  return {
    id:uid(), title:title, minutes:Number(d.minutes) || 0,
    baseServings:Math.max(1, Number(d.baseServings) || 2),
    favorite:false, createdAt:Date.now(),
    foods:vf || inferFoods({ingredients:ings}),
    methods:vm || inferMethods({title:title, steps:steps, note:d.note || '', tags:[]}),
    tags:Array.isArray(d.tags) ? d.tags.filter(Boolean).slice(0, 8) : [],
    ingredients:ings, steps:steps, note:String(d.note || '').trim(),
    sourceUrl:url,
    sourcePlatform:String(d.sourcePlatform || '') || detectPlatform(url, (m && m.raw) || ''),
    sourceText:(m && m.raw) || '',
    images:imgs, cookCount:0, lastCooked:'', cookLog:[]
  };
}
function batchHTML(){
  var b = (ui.imp && ui.imp.batch) || [];
  if(!b.length) return '';
  var dup = dupTitles(), n = 0;
  var rows = b.map(function(x, i){
    var d = x.d, isDup = !!dup[normTitle(d.title)];
    var checked = x.picked && !isDup;
    if(checked) n++;
    var meta = [ (d.ingredients || []).length + ' 样食材', (d.steps || []).length + ' 个步骤' ];
    if(d.minutes) meta.push(d.minutes + ' 分钟');
    if(d.sourcePlatform) meta.push(d.sourcePlatform);
    return '<label class="batch-row' + (isDup ? ' dup' : '') + '">' +
      '<input type="checkbox" data-bact="pick" data-i="' + i + '"' + (checked ? ' checked' : '') + (isDup ? ' disabled' : '') + '>' +
      '<span class="batch-main"><b>' + esc(d.title || '（没写菜名）') + '</b>' +
      '<small>' + esc(meta.join(' · ')) + '</small></span>' +
      (isDup ? '<span class="batch-dup">已有</span>' : '') + '</label>';
  }).join('');
  return '<div class="batch-box">' +
    '<div class="batch-head">读到 ' + b.length + ' 道菜谱 · 勾选要收的</div>' +
    '<label class="batch-all"><input type="checkbox" data-bact="all" checked> 全选（自动跳过已有同名）</label>' +
    rows +
    '<button type="button" class="btn primary" data-act="batch-save">导入选中的 ' + n + ' 道</button>' +
    '<button type="button" class="btn ghost" data-act="batch-clear">清空候选</button>' +
    '<div class="hint tight">批量导入会按你的分类自动归好食材和做法；来源链接会保留在详情页。</div>' +
    '</div>';
}
function batchSetPicked(){
  var b = (ui.imp && ui.imp.batch) || [];
  Array.prototype.forEach.call(document.querySelectorAll('[data-bact="pick"]'), function(el){
    var i = Number(el.getAttribute('data-i'));
    if(b[i]) b[i].picked = el.checked;
  });
}
function batchUpdateCount(){
  var btn = document.querySelector('[data-act="batch-save"]');
  if(!btn) return;
  var n = ((ui.imp && ui.imp.batch) || []).filter(function(x){ return x.picked; }).length;
  btn.textContent = '导入选中的 ' + n + ' 道';
}
function batchAll(on){
  var b = (ui.imp && ui.imp.batch) || [], dup = dupTitles();
  b.forEach(function(x){ x.picked = !!on && !dup[normTitle(x.d.title)]; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-bact="pick"]'), function(el){
    if(!el.disabled) el.checked = !!on;
  });
  batchUpdateCount();
}
function batchSave(){
  syncImp();
  var m = ui.imp || {}, dup = dupTitles();
  var picked = (m.batch || []).filter(function(x){ return x.picked && !dup[normTitle(x.d.title)]; });
  if(!picked.length){ toast('先勾选至少一道菜'); return; }
  var made = [];
  picked.forEach(function(x){ var r = recipeFromAI(x.d, m); if(r) made.push(r); });
  if(!made.length){ toast('没有能导入的菜谱'); return; }
  var backup = state.recipes;
  state.recipes = made.concat(state.recipes);
  if(!save()){
    state.recipes = backup;
    toast('本地空间不足，少选几道再试');
    return;
  }
  ui.imp = null;
  closeSheet(); render();
  toast('已导入 ' + made.length + ' 道菜');
}
function syncImp(){
  if(!ui.imp) return;
  var map = {impRaw:'raw', impUrl:'url', impTitle:'title', impIngs:'ings', impSteps:'steps', impNote:'note', impAI:'ai'};
  Object.keys(map).forEach(function(k){ var e=document.getElementById(k); if(e) ui.imp[map[k]]=e.value; });
}
function detectPlatform(url, text){
  if(/xiaohongshu|xhslink|\bxhs\b/i.test(url)) return '小红书';
  if(/bilibili|b23\.tv|bili/i.test(url)) return 'B站';
  if(/douyin|iesdouyin/i.test(url)) return '抖音';
  if(/小红书/.test(text||'')) return '小红书';
  if(/bilibili|B站/i.test(text||'')) return 'B站';
  return url ? '网页' : '';
}
function impSheetHTML(){
  var m = ui.imp || {};
  var imgs = (m.images||[]).map(function(im,i){
    return '<div class="imp-img"><img src="'+esc(im.data)+'" alt="图片 '+(i+1)+'">'+
      '<button type="button" data-act="imp-img-del" data-i="'+i+'" aria-label="移除图片">×</button></div>';
  }).join('');
  return '<div class="sheet-top">'+
      '<button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
      '<span class="t">导入菜谱</span>'+
      '<button type="button" data-act="imp-save">保存</button></div>'+
    '<div class="sheet-body">'+
      '<div class="form-group"><label>① 粘贴分享内容</label>'+
        '<textarea class="field" id="impRaw" rows="6" placeholder="把小红书 / B站 的分享文字连链接一起复制进来…">'+esc(m.raw||'')+'</textarea>'+
        '<div class="field-row" style="margin-top:8px">'+
          '<input class="field" id="impUrl" placeholder="原帖链接（识别后自动填）" value="'+esc(m.url||'')+'">'+
          '<button type="button" class="btn primary" style="flex:0 0 84px" data-act="imp-parse">自动整理</button></div>'+
        (m.parseInfo ? '<div class="imp-result '+(m.parseInfo.onlyLink?'warn':'ok')+'">'+esc(m.parseInfo.text)+'</div>' : '')+
        '<div class="hint tight">小红书「分享 → 复制链接」常只给出口令和链接、没有正文；这时请长按复制笔记正文，或把帖子截图发到 WorkBuddy 对话里让我整理。整理结果都能在下面手动改。</div></div>'+
      '<div class="form-group"><label>② 整理结果（可以直接改）</label>'+
        '<input class="field" id="impTitle" placeholder="菜名" value="'+esc(m.title||'')+'" style="margin-bottom:4px">'+
        '<label class="mini-label">食材 · 一行一样，如「番茄 2 个」</label>'+
        '<textarea class="field" id="impIngs" rows="4" placeholder="番茄 2 个&#10;鸡蛋 3 个&#10;盐 适量">'+esc(m.ings||'')+'</textarea>'+
        '<label class="mini-label">做法 · 一行一步</label>'+
        '<textarea class="field" id="impSteps" rows="4" placeholder="番茄切块，鸡蛋打散&#10;热锅炒蛋盛出，再炒番茄出汁">'+esc(m.steps||'')+'</textarea>'+
        '<label class="mini-label">小贴士（选填）</label>'+
        '<textarea class="field" id="impNote" rows="2">'+esc(m.note||'')+'</textarea></div>'+
      '<div class="form-group"><label>③ 原帖图片</label>'+
        '<div class="imp-imgs">'+imgs+'</div>'+
        '<button type="button" class="btn" data-act="imp-pick-img">＋ 添加图片（可多选）</button>'+
        '<div class="hint tight">图片会压缩后存在本机浏览器里，每道菜最多 6 张；详情页点开可看大图。图片里的文字无法自动识别，需要文字版请用下面的 AI 整理。</div></div>'+
      '<div class="form-group"><label>④ AI 整理 / 批量导入</label>'+
        '<div class="imp-howto">把帖子文字、截图或「选题雷达」给你的候选 JSON 粘到下面 → 点「应用整理结果」。单道菜会填进 ②，多道菜会在下面列成清单让你勾选。也可以复制提示词发给其他 AI。</div>'+
        '<button type="button" class="btn" data-act="imp-copy-prompt">复制整理提示词</button>'+
        '<textarea class="field" id="impAI" rows="3" placeholder="把 AI 回复或候选 JSON 整段粘进来（单条、数组、代码块都行）" style="margin-top:8px">'+esc(m.ai||'')+'</textarea>'+
        '<button type="button" class="btn" style="margin-top:8px" data-act="imp-apply-ai">应用整理结果</button>'+
        batchHTML()+
        '<div class="hint tight">支持单条 JSON、数组、{recipes:[…]} 和中文字段名（菜名 / 食材 / 做法 / 小贴士），带解释文字或代码块也能识别。多道菜会列出候选，勾选后一次导入。全程不经过服务器。</div></div>'+
      '<button type="button" class="btn-block" data-act="imp-save">收进食谱盒子</button>'+
      '<div class="hint">导入后可以在「编辑」里补分类、份数和用量；原帖链接和原文会一直保留。</div>'+
    '</div>';
}
/* v9 专用批量导入页：一眼可见的独立入口对应的页面，不再藏在 ④ 区底部 */
function batchSheetHTML(){
  var m = ui.imp || {};
  return '<div class="sheet-top">'+
      '<button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
      '<span class="t">批量导入候选菜谱</span>'+
      '<span style="min-width:44px"></span></div>'+
    '<div class="sheet-body">'+
      '<div class="batch-intro">把「食谱选题雷达」生成的候选 JSON 整段贴进来，一次读到多道菜，勾选后批量收进食谱盒子。<br>支持数组、{recipes:[…]}、单条对象、代码块，带解释文字的整段回复也能识别。</div>'+
      '<div class="form-group"><label>① 粘贴候选 JSON</label>'+
        '<textarea class="field mono" id="impAI" rows="8" placeholder="把 菜谱候选/2026-11-11.json 的内容整段粘进来…">'+esc(m.ai||'')+'</textarea>'+
        '<div class="field-row" style="margin-top:8px">'+
          '<button type="button" class="btn" data-act="batch-file">从文件选择</button>'+
          '<button type="button" class="btn primary" data-act="imp-apply-ai">读取候选</button></div>'+
        (m.parseInfo ? '<div class="imp-result '+(m.parseInfo.onlyLink?'warn':'ok')+'">'+esc(m.parseInfo.text)+'</div>' : '')+
      '</div>'+
      batchHTML()+
      '<div class="hint">还没有候选文件？把想吃的关键词发给我（WorkBuddy），或把多篇帖子文字一起发来，我会返回可直接粘贴的 JSON 数组。导入时会按你的分类自动归好食材和做法，来源链接保留在详情页。</div>'+
    '</div>';
}
function fallbackCopy(text){
  var ta=document.createElement('textarea');
  ta.value=text; ta.style.position='fixed'; ta.style.left='-9999px';
  document.body.appendChild(ta); ta.select();
  try{ document.execCommand('copy'); toast('提示词已复制'); }catch(e){ toast('复制失败，请手动选中'); }
  document.body.removeChild(ta);
}
function impCopyPrompt(){
  syncImp();
  var raw = (ui.imp && ui.imp.raw) || '';
  var p = '请把下面这段菜谱分享内容整理成 JSON，只返回 JSON 本身，不要解释。\n'+
    '格式：{"title":"菜名","minutes":20,"baseServings":2,"ingredients":[{"n":"食材名","q":2,"u":"个"}],"steps":["第一步","第二步"],"note":"小贴士","tags":["快手"],"foods":["蔬菜/番茄"],"methods":["炒"]}\n'+
    '要求：1) 食材一行一样，数量用数字，单位单独写；没写数量就去掉 q/u。2) 调味料也列进 ingredients。3) 步骤去掉序号、一行一步。4) 归纳出简洁的菜名、小贴士和标签。5) 看不懂的地方留空数组，不要编造。6) 原文只有分享链接和口令、没有正文时，返回 {\"title\":\"\",\"ingredients\":[],\"steps\":[],\"note\":\"原文没有正文\"}。7) 原文包含多道菜时，返回对象数组而不是单个对象。\n\n原文：\n'+
    (raw || '（先把分享内容粘到导入框里再点复制，会一起带上）');
  var done = false;
  try{
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(p).then(
        function(){ toast('提示词已复制，直接发给 WorkBuddy 或任意 AI'); },
        function(){ fallbackCopy(p); }
      );
      done = true;
    }
  }catch(e){}
  if(!done) fallbackCopy(p);
}
function impApplyAI(){
  syncImp();
  var txt = ((ui.imp && ui.imp.ai) || '').trim();
  if(!txt){ toast(ui.imp && ui.imp.batchOnly ? '先把候选 JSON 粘进来' : '先把 AI 返回的 JSON 粘进来'); return; }
  var list = aiRecipes(txt);
  if(!list){ toast('没读到有效 JSON，把整段内容粘进来就行'); return; }
  if(ui.imp.batchOnly){
    ui.imp.batch = list.map(function(d){ return { d:d, picked:true }; });
    ui.imp.parseInfo = { nIng:0, nStep:0, onlyLink:false, text:'✓ 成功读到 '+list.length+' 道，下面勾选要收的' };
    openSheet(batchSheetHTML());
    toast('读到 '+list.length+' 道，勾选后批量导入');
    return;
  }
  if(list.length > 1){
    ui.imp.batch = list.map(function(d){ return { d:d, picked:true }; });
    ui.imp.parseInfo = {
      nIng:0, nStep:0, onlyLink:false,
      text:'读到 ' + list.length + ' 道菜谱，在下面勾选要收的'
    };
    openSheet(impSheetHTML());
    toast('读到 ' + list.length + ' 道，勾选后批量导入');
    return;
  }
  var d = list[0];
  ui.imp.batch = null;
  if(d.title) ui.imp.title = String(d.title);
  if(Array.isArray(d.ingredients)) ui.imp.ings = ingLinesFromAI(d.ingredients);
  if(Array.isArray(d.steps)) ui.imp.steps = d.steps.map(cleanLine).filter(Boolean).join('\n');
  if(d.note) ui.imp.note = String(d.note);
  if(d.sourceUrl) ui.imp.url = String(d.sourceUrl);
  ui.imp.aiFoods = validFoods(d.foods);
  ui.imp.aiMethods = validMethods(d.methods);
  ui.imp.aiTags = Array.isArray(d.tags) ? d.tags : null;
  ui.imp.aiMinutes = d.minutes;
  ui.imp.aiServ = d.baseServings;
  ui.imp.parseInfo = {
    nIng: Array.isArray(d.ingredients) ? d.ingredients.length : 0,
    nStep: Array.isArray(d.steps) ? d.steps.length : 0,
    onlyLink: false,
    text: 'AI 整理结果已填入，检查一下再保存'
  };
  openSheet(impSheetHTML()); toast('整理结果已填好，检查一下再保存');
}
function compressImage(file, cb){
  var reader = new FileReader();
  reader.onload = function(){
    var img = new Image();
    img.onload = function(){
      var max = 1000, w = img.width, h = img.height;
      var s = Math.min(1, max/Math.max(w,h));
      w = Math.max(1,Math.round(w*s)); h = Math.max(1,Math.round(h*s));
      var cv = document.createElement('canvas'); cv.width=w; cv.height=h;
      var ctx = cv.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0,0,w,h); ctx.drawImage(img,0,0,w,h);
      var data;
      try{ data = cv.toDataURL('image/jpeg',0.68); }catch(e){ data = reader.result; }
      cb(data);
    };
    img.onerror = function(){ cb(null); };
    img.src = reader.result;
  };
  reader.onerror = function(){ cb(null); };
  reader.readAsDataURL(file);
}
function saveImport(){
  syncImp();
  var m = ui.imp || {};
  var title = (m.title||'').trim();
  if(!title){ toast('先给这道菜起个名字'); return; }
  var ings = parseIngLines(m.ings);
  var steps = String(m.steps||'').split(/\n+/).map(cleanLine).filter(Boolean);
  var url = (m.url||'').trim();
  var r = {
    id:uid(), title:title, minutes:0, baseServings:2, favorite:false, createdAt:Date.now(),
    foods: inferFoods({ingredients:ings}),
    methods: inferMethods({title:title, steps:steps, note:m.note||'', tags:[]}),
    tags:[], ingredients:ings, steps:steps, note:(m.note||'').trim(),
    sourceUrl:url, sourcePlatform:detectPlatform(url, m.raw||''), sourceText:m.raw||'',
    images:(m.images||[]).slice(0,6), cookCount:0, lastCooked:'', cookLog:[]
  };
  if(m.aiFoods) r.foods = m.aiFoods;
  if(m.aiMethods) r.methods = m.aiMethods;
  if(m.aiTags) r.tags = m.aiTags;
  if(m.aiMinutes!==undefined) r.minutes = Number(m.aiMinutes)||0;
  if(m.aiServ!==undefined) r.baseServings = Math.max(1, Number(m.aiServ)||2);
  state.recipes.unshift(r);
  if(!save()){
    state.recipes.shift();
    toast('图片太多存不下，删掉几张再试');
    return;
  }
  ui.imp = null;
  closeSheet(); render(); toast('已导入「'+title+'」');
}

/* ================= 制作次数 / 大图查看 ================= */
/* 每次制作留一条记录，才能精确撤销、恢复上一次日期、逐条删除 */
function cookEntries(r){
  if(!Array.isArray(r.cookLog)){
    var out=[], n=Number(r.cookCount)||0, d=String(r.lastCooked||'');
    for(var i=0;i<n;i++) out.push({d:d, src:'legacy'});
    r.cookLog = out;
  }
  return r.cookLog;
}
function syncCookMeta(r){
  var list = cookEntries(r);
  r.cookCount = list.length;
  r.lastCooked = list.length ? (list[list.length-1].d || '') : '';
}
function cookOnce(){
  var r = recipeById(ui.detail && ui.detail.id); if(!r) return;
  cookEntries(r).push({d:todayKey(), src:'plus'});
  syncCookMeta(r);
  save(); rerenderDetail(); render();
  toast('第 '+r.cookCount+' 次做「'+r.title+'」');
}
function cookToday(){
  var r = recipeById(ui.detail && ui.detail.id); if(!r) return;
  var d = todayKey();
  var added = addLogRecipe(d, r.id);
  if(added){
    cookEntries(r).push({d:d, src:'today'});
    syncCookMeta(r);
    save();
  }
  rerenderDetail(); render();
  toast(added ? '已记到今天，清单同步更新' : '今天已经记过这道菜了');
}
/* 撤销第 idx 条（默认最后一条）。若来自「记到今天」，连带移除当天饮食记录并重建清单 */
function cookUndo(rid, idx){
  var r = recipeById(rid); if(!r){ toast('找不到这道菜'); return; }
  var list = cookEntries(r);
  if(!list.length){ toast('还没有制作记录'); return; }
  var at = (typeof idx==='number' && idx>=0 && idx<list.length) ? idx : list.length-1;
  var e = list.splice(at,1)[0];
  syncCookMeta(r);
  if(e && e.src==='today' && e.d){
    var day = state.log[e.d];
    if(day && (day.recipes||[]).some(function(x){ return x.recipeId===rid; })){
      removeLogRecipe(e.d, e.d+'|'+rid);
    }
  }
  save();
  if(ui.detail && ui.detail.id===rid) rerenderDetail();
  render();
  toast('已撤销 1 次记录，现在 '+r.cookCount+' 次');
}
function cookHistoryHTML(r){
  if(!ui.cookHist) return '';
  var list = cookEntries(r);
  if(!list.length) return '<div class="cook-hist-empty">还没有制作记录</div>';
  var rows = list.map(function(e,i){
    var when = e.d ? fmtDay(e.d) : '日期未记录';
    var src = e.src==='today' ? '记到今天' : (e.src==='legacy' ? '旧记录' : '手动记录');
    return '<div class="cook-hist-row">'+
      '<span class="ch-no">'+(i+1)+'</span>'+
      '<span class="ch-main">'+esc(when)+'<small>'+src+'</small></span>'+
      '<button type="button" class="ch-del" data-act="cook-del" data-id="'+esc(r.id)+'" data-i="'+i+'">删除</button>'+
    '</div>';
  }).join('');
  return '<div class="cook-hist">'+rows+'</div>';
}
function openLightbox(imgs, i){
  var lb = document.getElementById('lightbox'); if(!lb || !imgs.length) return;
  ui.lb = {imgs:imgs, i:i};
  lb.innerHTML = '<button type="button" class="lb-close" data-act="lb-close" aria-label="关闭">×</button>'+
    '<img src="'+esc(imgs[i].data)+'" alt="菜谱大图">'+
    (imgs.length>1 ? '<button type="button" class="lb-nav prev" data-act="lb-nav" data-v="-1">‹</button>'+
                     '<button type="button" class="lb-nav next" data-act="lb-nav" data-v="1">›</button>' : '')+
    '<div class="lb-count">'+(i+1)+' / '+imgs.length+'</div>';
  lb.classList.add('open');
  lb.setAttribute('aria-hidden','false');
}
function lbNav(d){
  if(!ui.lb) return;
  var n = ui.lb.imgs.length;
  ui.lb.i = (ui.lb.i + d + n) % n;
  openLightbox(ui.lb.imgs, ui.lb.i);
}
function closeLightbox(){
  var lb = document.getElementById('lightbox');
  if(lb){ lb.classList.remove('open'); lb.innerHTML=''; lb.setAttribute('aria-hidden','true'); }
  ui.lb = null;
}
/* 可折叠说明：标题可点开/收起，默认收起（v30）。key 存 ui.meNoteOpen */
function meNoteHTML(key, title, text){
  var open = !!(ui.meNoteOpen && ui.meNoteOpen[key]);
  return '<button type="button" class="section-title fold-head'+(open?' open':'')+'" data-act="me-note" data-v="'+key+'" aria-expanded="'+open+'">'+
      '<span>'+esc(title)+'</span><span class="fold-arrow">'+(open?'收起':'展开')+' ›</span></button>'+
    (open ? '<div class="note">'+text+'</div>' : '');
}
/* v34 折叠整个设置块：换肤 / 分类管理，默认收起 */
function meFoldPanelHTML(key, title, panelInner){
  var open = !!(ui.meNoteOpen && ui.meNoteOpen[key]);
  return '<button type="button" class="section-title fold-head'+(open?' open':'')+'" data-act="me-note" data-v="'+key+'" aria-expanded="'+open+'">'+
      '<span>'+esc(title)+'</span><span class="fold-arrow">'+(open?'收起':'展开')+' ›</span></button>'+
    (open ? '<div class="panel">'+panelInner+'</div>' : '');
}
function meHTML(){
  var fav = state.recipes.filter(function(r){return r.favorite;}).length;
  var left = state.checklist.filter(function(x){return !x.done;}).length;
  var p = state.profile;
  var f = profileFactor();
  return '<div class="stat"><div><b>'+state.recipes.length+'</b><span>道食谱</span></div>'+
    '<div><b>'+fav+'</b><span>已收藏</span></div>'+
    '<div><b>'+left+'</b><span>待购买</span></div></div>'+
    '<div class="section-title">我的 1 人份标准</div>'+
    '<div class="panel"><div class="profile-box">'+
      '<div class="field-row"><div><label>身高 cm</label><input class="field" id="p-height" type="number" inputmode="decimal" value="'+esc(p.height)+'"></div>'+
      '<div><label>体重 kg</label><input class="field" id="p-weight" type="number" inputmode="decimal" value="'+esc(p.weight)+'"></div></div>'+
      '<div class="factor-line">1 人份系数 <b id="factorVal">'+esc(fmt(f))+'</b><span>标准成人份的 '+Math.round(f*100)+'%</span></div>'+
      '<input type="range" id="f-factor" min="0.7" max="1.2" step="0.01" value="'+esc(f)+'">'+
      '<button type="button" class="btn" style="width:100%;margin-top:10px" data-act="factor-reset">按体型重算</button>'+
    '</div></div>'+
    '<div class="section-title">云同步 · GitHub</div>'+
    '<div class="panel">'+
      '<div class="cloud-head"><span class="cloud-dot '+(cloudReady()?'on':'')+'"></span><b>'+(cloudReady()?'已连接':'未连接')+'</b>'+
        '<span>'+(cloud.lastSyncAt? '上次同步 '+esc(fmtStamp(cloud.lastSyncAt)) : '还没同步过')+'</span></div>'+
      '<div class="cloud-btns">'+
        '<button type="button" class="btn primary" data-act="cloud-sync">⇅ 智能同步</button>'+
        '<button type="button" class="btn" data-act="cloud-up">↑ 上传</button>'+
        '<button type="button" class="btn" data-act="cloud-down">↓ 下载</button>'+
      '</div>'+
      '<div class="setting-row" data-act="cloud-setup"><div>连接 / 更换 GitHub<small>填 Token 自动建私有 Gist，其他设备填同一个 ID</small></div><span class="go">设置 ›</span></div>'+
      '<div class="setting-row" data-act="cloud-toggle-auto"><div>自动同步<small>改动后自动上传，打开时自动取最新</small></div><span class="go">'+(cloud.auto?'已开启 ›':'已关闭 ›')+'</span></div>'+
      '<div class="setting-row" data-act="cloud-share"><div>生成只读分享链接<small>发给朋友看，对方可一键存成自己的副本</small></div><span class="go">分享 ›</span></div>'+
    '</div>'+
    '<div class="section-title">数据备份</div>'+
    '<div class="panel">'+
      '<div class="setting-row" data-act="export"><div>导出为文件<small>下载 JSON 备份，换手机也能带走</small></div><span class="go">导出 ›</span></div>'+
      '<div class="setting-row" data-act="import"><div>从文件恢复<small>导入之前导出的备份，会覆盖现有数据</small></div><span class="go">导入 ›</span></div>'+
      '<div class="setting-row" data-act="restore"><div>补回示例食谱<small>补进新增的示例菜，不改动你自己的菜</small></div><span class="go">恢复 ›</span></div>'+
    '</div>'+
    meFoldPanelHTML('theme','外观',
      '<div class="setting-row" data-act="theme-open"><div>换肤<small>挑一套配色，一键切换整个 App 的外观</small></div><span class="go">'+(themeById(theme.id)||THEMES[0]).emoji+' '+(themeById(theme.id)||THEMES[0]).name+' ›</span></div>')+
    meFoldPanelHTML('catmgr','分类管理',
      '<div class="setting-row" data-act="cat-manage"><div>编辑食材分类与制作方式<small>大类、细分、做法都能自己增减和改名</small></div><span class="go">管理 ›</span></div>')+
    meNoteHTML('cat','分类说明','每道菜可以同时挂多个食材分类（大类 / 细分，如「猪肉 / 五花肉」）和多个制作方式（如「电饭锅」「煎炸」）。两个维度可叠加筛选。')+
    meNoteHTML('data','关于数据','默认只保存在当前设备的浏览器里。开启上面的 GitHub 云同步后，数据会存进你自己的私有 Gist，所有设备读写同一份；分享链接是只读的，拿到的人改不了你的数据。清理浏览器数据会清掉本机记录和 Token，建议偶尔导出一份备份。')+
    '<div class="section-title">危险操作</div>'+
    '<div class="panel"><div class="setting-row" data-act="wipe"><div style="color:var(--danger)">清空全部数据<small>食谱、清单和记录都会被删除</small></div><span class="go">清空 ›</span></div></div>';
}

/* 绘本主题滑块：已选叶绿色、未选浅蓝，按当前值绘制渐变填充 */
function paintFactorSlider(){
  var sl = document.getElementById('f-factor');
  if(!sl) return;
  var min = Number(sl.min||0), max = Number(sl.max||1), val = Number(sl.value);
  var pct = max>min ? Math.max(0,Math.min(100,(val-min)/(max-min)*100)) : 0;
  var on = theme.id==='night' ? '#91B87A' : '#91B87A';
  var off = theme.id==='night' ? '#3D4A54' : '#F0EADC';
  sl.style.background = 'linear-gradient(90deg,'+on+' 0%,'+on+' '+pct+'%,'+off+' '+pct+'%,'+off+' 100%)';
}
/* 「+」入口菜单：新增食谱 / 导入单篇 / 批量导入 */
function addMenuHTML(){
  return '<div class="sheet-top">'+
      '<button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
      '<span class="t">添加食谱</span>'+
    '</div><div class="sheet-body">'+
      '<div class="add-menu">'+
        '<button type="button" class="add-menu-item" data-act="add-new"><span class="ami-ico">✎</span><span class="ami-txt"><b>手动新增</b><small>自己填菜名、食材和做法</small></span><span class="ami-go">›</span></button>'+
        '<button type="button" class="add-menu-item" data-act="add-import"><span class="ami-ico">🔗</span><span class="ami-txt"><b>导入单篇菜谱</b><small>小红书 / B站 分享文字</small></span><span class="ami-go">›</span></button>'+
        '<button type="button" class="add-menu-item" data-act="add-batch"><span class="ami-ico">▦</span><span class="ami-txt"><b>批量导入</b><small>候选 JSON · 选题雷达</small></span><span class="ami-go">›</span></button>'+
      '</div>'+
    '</div>';
}

/* 清单交互反馈：新条目短暂高亮；删除先淡出收合再更新真实数据 */
function flashListRow(id, name){
  var rows = document.querySelectorAll('.check-row');
  for(var i=0;i<rows.length;i++){
    var row = rows[i];
    var hit = row.querySelector('[data-id="'+id+'"]') ||
              (name && row.querySelector('[data-v]') && row.innerText.indexOf(name)>-1 && row.querySelector('[data-v]').getAttribute('data-v').indexOf(name)===0);
    if(hit){ row.classList.add('row-new'); setTimeout(function(r){ return function(){ r.classList.remove('row-new'); }; }(row),650); break; }
  }
}
function removeRowAnimated(id, after, byV){
  var rows = document.querySelectorAll('.check-row');
  var target = null;
  for(var i=0;i<rows.length;i++){
    var q = byV ? ('[data-v="'+id+'"]') : ('[data-id="'+id+'"]');
    if(rows[i].querySelector(q)){ target=rows[i]; break; }
  }
  if(target && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    target.classList.add('row-removing');
    setTimeout(after, 200);
  }else{ after(); }
}
function themeSheetHTML(){
  var cards = THEMES.map(function(t){
    var on = t.id===theme.id;
    var v = t.vars;
    var dots = '<span class="th-dot" style="background:'+v['--bg']+';border-color:'+v['--line']+'"></span>'+
               '<span class="th-dot" style="background:'+v['--surface2']+';border-color:'+v['--line']+'"></span>'+
               '<span class="th-dot" style="background:'+v['--brand']+';border-color:'+v['--line']+'"></span>'+
               '<span class="th-dot" style="background:'+v['--ok']+';border-color:'+v['--line']+'"></span>';
    return '<button type="button" class="theme-card'+(on?' on':'')+'" data-act="theme-apply" data-v="'+esc(t.id)+'">'+
      '<span class="th-emoji">'+t.emoji+'</span>'+
      '<span class="th-info"><b>'+esc(t.name)+'</b><small>'+esc(t.note)+'</small><span class="th-dots">'+dots+'</span></span>'+
      '<span class="th-check">'+(on?'✓':'')+'</span></button>';
  }).join('');
  return '<div class="sheet-top">'+
      '<button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
      '<span class="t">换肤</span>'+
    '</div><div class="sheet-body">'+
      '<div class="hint" style="margin:12px 2px">选一套喜欢的配色，点一下立即生效，之后会记住你的选择。</div>'+
      '<div class="theme-list">'+cards+'</div>'+
      '<div class="hint" style="margin:18px 2px">想加更多皮肤？把新 UI 画面的配色发给我，我下次更新时加进来。</div>'+
    '</div>';
}

/* v35: silent 参数保留兼容但不再需要（默认无整页动画）。
   pageIn=true 仅用于切换底部 tab 时的一次轻微淡入，无位移。 */
function render(silent, pageIn){
  var tb = document.getElementById('tabbar'), fb = document.getElementById('fab'); /* fb 保留兼容：元素已移除时为 null */
  if(ui.share){
    document.getElementById('topbar').innerHTML = '<h1>朋友分享的食谱盒子</h1><div class="sub">只读浏览 · 不会改动对方的任何数据</div>';
    document.getElementById('view').innerHTML = shareHTML();
    if(tb) tb.classList.add('hide');
    if(fb) fb.classList.add('hide');
    return;
  }
  if(tb) tb.classList.remove('hide');
  document.getElementById('topbar').innerHTML = topbarHTML();
  var v = document.getElementById('view');
  v.classList.toggle('ui-page-in', !!pageIn);
  v.innerHTML = ui.tab==='recipes' ? recipesHTML() :
                ui.tab==='list' ? listHTML() :
                ui.tab==='record' ? recordHTML() :
                ui.tab==='knowledge' ? knowledgeHTML() : meHTML();
  if(ui.tab==='recipes') updateRecipeList();
  if(ui.tab==='me') paintFactorSlider();
  var tbs = document.querySelectorAll('.tabbar button');
  for(var i=0;i<tbs.length;i++) tbs[i].classList.toggle('on', tbs[i].getAttribute('data-tab')===ui.tab);
  if(fb) fb.classList.toggle('hide', ui.tab!=='recipes');
}

function openSheet(html){
  var s = document.getElementById('sheet');
  s.innerHTML = html;
  s.classList.add('open');
  s.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
  var b = s.querySelector('.sheet-body'); if(b) b.scrollTop = 0;
}
/* sheet 已打开时的就地重绘：保留 .sheet-body 滚动位置，
   避免每点一次评分星星/标签/图片就跳回顶部（v30 修复） */
function rerenderSheet(html){
  var s = document.getElementById('sheet');
  var b = s.querySelector('.sheet-body');
  var top = b ? b.scrollTop : 0;
  s.innerHTML = html;
  b = s.querySelector('.sheet-body');
  if(b) b.scrollTop = top;
}
function closeSheet(){
  var s = document.getElementById('sheet');
  s.classList.remove('open');
  s.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
  ui.detail = null;
  setTimeout(function(){ if(!s.classList.contains('open')) s.innerHTML=''; }, 260);
}
/* v32 返回层级：只有二级/三级界面才有"返回上一级"，一级 tab 页不需要。
   可返回的层：sheet 覆盖层(二/三级) > 大图 lightbox(三级) > 只读分享页(二级) > 记录页餐厅子视图(二级)。
   一级 tab 之间不做返回，因此移除了旧的 tabHistory 回退分支。 */
function canBack(){
  var s = document.getElementById('sheet');
  if(s && s.classList.contains('open')) return true;                 /* 二级/三级 sheet */
  if(ui.lb) return true;                                             /* 三级 大图 */
  if(ui.share) return true;                                          /* 二级 只读分享 */
  if(ui.tab==='record' && ui.recSub==='places') return true;         /* 二级 好吃餐厅 */
  return false;
}
function navBack(){
  var s = document.getElementById('sheet');
  /* 1. sheet 打开着 —— 关闭它 */
  if(s && s.classList.contains('open')){ closeAllSwipes(); closeSheet(); return true; }
  /* 2. 大图 lightbox —— 关闭 */
  if(ui.lb){ closeLightbox(); return true; }
  /* 3. 只读分享页 —— 返回我的盒子 */
  if(ui.share){ shareLeave(); return true; }
  /* 4. 记录页在"好吃餐厅"子视图 —— 回饮食日历 */
  if(ui.tab==='record' && ui.recSub==='places'){ ui.recSub='cal'; window.scrollTo(0,0); render(); return true; }
  /* 一级 tab 页：不返回 */
  return false;
}

function detailBodyHTML(){
  var r = recipeById(ui.detail.id);
  if(!r) return '';
  var c = iconFor(r);
  var ratio = ui.detail.servings / (r.baseServings||2);
  var f = profileFactor();
  var tags = tagLabels(r).map(function(t){return '<span class="tag">'+esc(t)+'</span>';}).join('');
  var groups = splitIngs(r);
  var cc = cookEntries(r).length;
  var cookBox = '<div class="cook-box">'+
    '<div class="cook-num"><b>'+cc+'</b> 次'+
      '<span>'+(r.lastCooked ? '上次 '+fmtDay(r.lastCooked) : '还没记录过')+'</span></div>'+
    '<div class="cook-btns">'+
      '<button type="button" class="btn primary" data-act="cook-plus">✓ 又做了一次</button>'+
      '<button type="button" class="btn" data-act="cook-today">记到今天</button>'+
    '</div></div>'+
    '<div class="cook-tools">'+
      '<button type="button" data-act="cook-hist">'+(ui.cookHist?'收起明细 ↑':'记录明细 ›')+'</button>'+
    '</div>'+
    cookHistoryHTML(r);
  var srcBlock = '';
  if(r.sourceUrl || (r.images||[]).length || r.sourceText){
    var srcImgs = (r.images||[]).map(function(im,i){
      return '<button type="button" class="src-img" data-act="img-open" data-id="'+esc(r.id)+'" data-i="'+i+'"><img src="'+esc(im.data)+'" alt="图片 '+(i+1)+'"></button>';
    }).join('');
    srcBlock = '<div class="section-title">来源与图片</div><div class="panel src-panel">'+
      (r.sourceUrl ? '<a class="src-link" href="'+esc(r.sourceUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(r.sourcePlatform||'网页')+' · 打开原帖 ↗</a>' : '')+
      (srcImgs ? '<div class="img-grid">'+srcImgs+'</div>' : '')+
      (r.sourceText ? '<details class="raw-details"><summary>查看导入原文</summary><pre>'+esc(r.sourceText)+'</pre></details>' : '')+
      '</div>';
  }
  var ingRows = function(list){
    return list.map(function(o){
      var x = o.x, i = o.i, done = ui.detail.ingDone[i];
      return '<div class="check-row '+(done?'done':'')+'" data-act="ing-toggle" data-i="'+i+'">'+
        '<span class="check-box">✓</span><span class="check-main">'+esc(x.n)+'</span>'+
        '<span class="check-side">'+esc(qtyText(x,ratio,f))+'</span></div>';
    }).join('');
  };
  var steps = (r.steps||[]).map(function(s,i){
    return '<li class="'+(ui.detail.stepDone[i]?'done':'')+'" data-act="step-toggle" data-i="'+i+'">'+
      '<span class="step-no">'+(i+1)+'</span><span class="step-txt">'+esc(s)+'</span></li>';
  }).join('');
  var cats = '<div class="section-title">分类</div><div class="cat-panel">'+
    '<div class="cat-line"><span>食材</span><div>'+((r.foods||[]).length ? r.foods.map(function(fp){ return '<span class="cat-pill">'+esc(fp.replace('/',' › '))+'</span>'; }).join('') : '<span class="hint tight">未标注</span>')+'</div></div>'+
    '<div class="cat-line"><span>做法</span><div>'+((r.methods||[]).length ? r.methods.map(function(m){ return '<span class="cat-pill alt">'+esc(m)+'</span>'; }).join('') : '<span class="hint tight">未标注</span>')+'</div></div></div>';
  var ntags = recipeNutritionTags(r);
  var nutriBlock = '<div class="section-title">营养亮点 <span class="note-count">按食材定性判断</span></div>'+
    (ntags.length
      ? '<div class="nutri-panel">'+ntags.map(function(t){
          return '<div class="nutri-chip n-'+t.key+'"><span class="nutri-ico">'+t.emoji+'</span>'+
            '<span class="nutri-name">'+esc(t.label)+'</span>'+
            '<span class="nutri-src">'+esc(t.foods.slice(0,3).join('、'))+'</span></div>';
        }).join('')+'</div>'
      : '<div class="hint tight" style="margin:-2px 0 6px">这道菜的主料暂未匹配到营养标签——不是所有食材都有对应条目，属正常情况。</div>');
  var heroPic = r.cover
    ? '<div class="emoji has-img"><img class="hero-img" src="'+esc(r.cover)+'" alt=""></div>'
    : '<div class="emoji" style="background:'+c.bg+'">'+c.emoji+'</div>';
  return '<div class="hero">'+heroPic+
      '<h2>'+esc(r.title)+'</h2><div class="meta">'+esc(r.minutes||'—')+' 分钟 · '+esc(methodText(r))+' · '+groups.main.length+' 种食材 / '+groups.se.length+' 种调味料</div>'+
      '<div class="tags">'+tags+'</div></div>'+
    '<div class="serv"><div class="lab">做几人份<small>食材用量会跟着变</small></div>'+
      '<div class="stepper"><button type="button" data-act="serv-minus">−</button>'+
      '<span class="n">'+ui.detail.servings+' 人份</span>'+
      '<button type="button" data-act="serv-plus">+</button></div></div>'+
    '<div class="portion-note"><span>1 人份 = 你的份量标准（'+esc(state.profile.height)+'cm / '+esc(state.profile.weight)+'kg · 系数 '+esc(fmt(f))+'）</span><button type="button" data-act="go-profile">调整 ›</button></div>'+
    cats+
    nutriBlock+
    cookBox+
    '<div class="section-title">食材 · '+groups.main.length+' 样 <button type="button" class="link" data-act="add-all">全部加入清单 ›</button></div>'+
    '<div class="panel">'+(groups.main.length ? ingRows(groups.main) : '<div class="check-row"><span class="check-main" style="color:var(--muted)">还没有标注食材</span></div>')+'</div>'+
    (groups.se.length ? '<div class="section-title sub">调味料 · '+groups.se.length+' 样 <span class="note-count">家里常备的可以跳过</span></div>'+
      '<div class="panel">'+ingRows(groups.se)+'</div>' : '')+
    '<div class="section-title">做法</div><div class="panel"><ol class="step-list">'+steps+'</ol></div>'+
    (r.note ? '<div class="section-title">小贴士</div><div class="note">'+esc(r.note)+'</div>' : '')+
    srcBlock+
    '<button type="button" class="btn ghost-danger" style="width:100%;margin-top:24px" data-act="del-recipe" data-id="'+esc(r.id)+'">删除这道食谱</button>';
}
function detailHTML(){
  var r = recipeById(ui.detail.id);
  return '<div class="sheet-top">'+
      '<button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
      '<span class="t">食谱详情</span>'+
      '<button type="button" data-act="fav" data-id="'+esc(r?r.id:'')+'">'+(r&&r.favorite?'♥':'♡')+'</button>'+
      '<button type="button" data-act="edit" data-id="'+esc(r?r.id:'')+'">编辑</button>'+
    '</div><div class="sheet-body">'+detailBodyHTML()+'</div>';
}
function rerenderDetail(){
  var b = document.querySelector('#sheet .sheet-body');
  if(!b) return;
  var top = b.scrollTop;
  b.innerHTML = detailBodyHTML();
  b.scrollTop = top;
  var f = document.querySelector('#sheet .sheet-top [data-act="fav"]');
  var r = recipeById(ui.detail.id);
  if(f && r) f.textContent = r.favorite?'♥':'♡';
}
function openDetail(id){
  var r = recipeById(id); if(!r) return;
  ui.cookHist = false;
  ui.detail = { id:id, servings:1, ingDone:{}, stepDone:{} };
  openSheet(detailHTML());
}

function ingRowHTML(x){
  x = x || {n:'',q:'',u:''};
  var t = ingType(x);
  return '<div class="ing-row" data-t="'+t+'" data-auto="'+(x.n?'0':'1')+'">'+
    '<input class="field n" placeholder="名称" value="'+esc(x.n)+'">'+
    '<input class="field q" placeholder="数量" inputmode="decimal" value="'+esc(x.q===null?'':x.q)+'">'+
    '<input class="field u" placeholder="单位" value="'+esc(x.u||'')+'">'+
    '<button type="button" class="ing-kind '+(t==='se'?'se':'')+'" data-act="form-ing-kind">'+(t==='se'?'调味':'食材')+'</button>'+
    '<button type="button" class="icon-del" data-act="form-ing-del" aria-label="删除">×</button></div>';
}
function setRowKind(row, t){
  row.setAttribute('data-t', t);
  var b = row.querySelector('.ing-kind');
  if(b){ b.textContent = t==='se'?'调味':'食材'; b.className = 'ing-kind '+(t==='se'?'se':''); }
}
function stepRowHTML(s){
  return '<div class="step-row"><textarea class="field" placeholder="这一步怎么做" rows="2">'+esc(s||'')+'</textarea>'+
    '<button type="button" class="icon-del" data-act="form-step-del" aria-label="删除">×</button></div>';
}
function hiddenArr(id){ return (document.getElementById(id).value||'').split(',').filter(Boolean); }
function setHidden(id, arr){ document.getElementById(id).value = arr.join(','); }
function drawFoodChips(){
  var arr = hiddenArr('f-foods');
  var box = document.getElementById('foodChips');
  if(!box) return;
  box.innerHTML = arr.length ? arr.map(function(v){
    return '<button type="button" class="pick-chip" data-act="form-food-del" data-v="'+esc(v)+'">'+esc(v.replace('/',' › '))+' ×</button>';
  }).join('') : '<span class="hint tight">还没选，在下面挑好点「添加」</span>';
}
function drawMethodChips(){
  var sel = hiddenArr('f-methods');
  var box = document.getElementById('methodChips');
  if(!box) return;
  box.innerHTML = methods().map(function(m){
    return '<button type="button" class="pick-chip '+(sel.indexOf(m)>-1?'on':'')+'" data-act="form-method-toggle" data-v="'+esc(m)+'">'+esc(m)+'</button>';
  }).join('');
}
function fillFood2(){
  var big = document.getElementById('f-food1').value;
  var g = foodGroup(big);
  document.getElementById('f-food2').innerHTML = '<option value="">不细分</option>' + g.items.map(function(it){
    return '<option value="'+esc(it)+'">'+esc(it)+'</option>';
  }).join('');
}
/* v34 封面预览：有照片显示照片，否则显示分类默认图标 */
function formCoverPreview(r){
  var c = iconFor(r || {});
  return r && r.cover
    ? '<img class="cover-preview-img" src="'+esc(r.cover)+'" alt="封面预览">'
    : '<span class="cover-preview-ph" style="background:'+c.bg+'">'+c.emoji+'</span>';
}
function formHTML(r){
  var isEdit = !!r;
  r = r || {title:'',minutes:'',baseServings:2,tags:[],note:'',foods:[],methods:[],ingredients:[{n:'',q:'',u:''}],steps:['']};
  var opts1 = foodTree().map(function(g){ return '<option value="'+esc(g.name)+'">'+esc(g.name)+'</option>'; }).join('');
  var opts2 = (foodTree()[0] ? foodTree()[0].items : []).map(function(it){ return '<option value="'+esc(it)+'">'+esc(it)+'</option>'; }).join('');
  var ings = (r.ingredients||[]).map(ingRowHTML).join('');
  var steps = (r.steps||[]).map(stepRowHTML).join('');
  var foodChips = (r.foods||[]).map(function(v){
    return '<button type="button" class="pick-chip" data-act="form-food-del" data-v="'+esc(v)+'">'+esc(v.replace('/',' › '))+' ×</button>';
  }).join('') || '<span class="hint tight">还没选，在下面挑好点「添加」</span>';
  var methodChips = methods().map(function(m){
    return '<button type="button" class="pick-chip '+((r.methods||[]).indexOf(m)>-1?'on':'')+'" data-act="form-method-toggle" data-v="'+esc(m)+'">'+esc(m)+'</button>';
  }).join('');
  return '<div class="sheet-top">'+
      '<button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
      '<span class="t">'+(isEdit?'编辑食谱':'新增食谱')+'</span>'+
      '<button type="button" data-act="form-save" data-id="'+esc(isEdit?r.id:'')+'">保存</button>'+
    '</div><div class="sheet-body">'+
      '<div class="form-group"><label>菜名</label><input class="field" id="f-title" placeholder="比如：番茄炒蛋" value="'+esc(r.title)+'"></div>'+
      '<div class="form-group"><label>封面图片 <span style="font-weight:400">· 默认图标，也可上传自己的照片</span></label>'+
        '<div class="cover-pick">'+
          '<div class="cover-preview" id="coverPreview">'+formCoverPreview(r)+'</div>'+
          '<div class="cover-actions">'+
            '<button type="button" class="btn" data-act="form-cover-pick">📷 上传照片</button>'+
            (r.cover ? '<button type="button" class="btn" data-act="form-cover-clear">用默认图标</button>' : '')+
          '</div>'+
        '</div>'+
        '<input type="hidden" id="f-cover" value="'+esc(r.cover||'')+'">'+
      '</div>'+
      '<div class="form-group field-row"><div><label>耗时（分钟）</label><input class="field" id="f-min" type="number" inputmode="numeric" min="0" value="'+esc(r.minutes)+'"></div>'+
        '<div><label>基准份数（标准成人）</label><input class="field" id="f-serv" type="number" inputmode="numeric" min="1" value="'+esc(r.baseServings||2)+'"></div></div>'+
      '<div class="form-group"><label>食材分类（可多选，选到细分）</label>'+
        '<div class="pick-chips" id="foodChips">'+foodChips+'</div>'+
        '<div class="field-row" style="margin-bottom:6px"><select class="field" id="f-food1">'+opts1+'</select>'+
        '<select class="field" id="f-food2"><option value="">不细分</option>'+opts2+'</select></div>'+
        '<button type="button" class="mini-add" data-act="form-food-add">+ 添加这个分类</button>'+
        '<input type="hidden" id="f-foods" value="'+esc((r.foods||[]).join(','))+'"></div>'+
      '<div class="form-group"><label>制作方式（可多选）</label>'+
        '<div class="pick-chips" id="methodChips">'+methodChips+'</div>'+
        '<input type="hidden" id="f-methods" value="'+esc((r.methods||[]).join(','))+'"></div>'+
      '<div class="form-group"><label>自由标签（用逗号分开，选填）</label><input class="field" id="f-tags" placeholder="快手, 下饭" value="'+esc((r.tags||[]).join(', '))+'"></div>'+
      '<div class="form-group"><label>食材与调味料 <span style="font-weight:400">· 数量留空表示「适量」</span></label><div id="ingRows">'+ings+'</div>'+
        '<button type="button" class="mini-add" data-act="form-ing-add">+ 添加一行</button>'+
        '<div class="hint tight">右侧按钮切换「食材 / 调味」；葱姜蒜、油盐酱醋会自动归到调味料。</div></div>'+
      '<div class="form-group"><label>做法步骤</label><div id="stepRows">'+steps+'</div>'+
        '<button type="button" class="mini-add" data-act="form-step-add">+ 添加一步</button></div>'+
      '<div class="form-group"><label>小贴士（选填）</label><textarea class="field" id="f-note" placeholder="火候、替换食材、保存方法…">'+esc(r.note||'')+'</textarea></div>'+
      '<button type="button" class="btn-block" data-act="form-save" data-id="'+esc(isEdit?r.id:'')+'">保存食谱</button>'+
      '<div class="hint">填写的是标准成人份用量，实际做几人份时会在详情里按你的份量标准换算。</div>'+
    '</div>';
}
function openForm(id){ openSheet(formHTML(id?recipeById(id):null)); }
/* v34 表单里上传封面：不重绘整张表单，避免丢失已填字段 */
function pickFormCover(){
  var inp = document.createElement('input');
  inp.type='file'; inp.accept='image/*';
  inp.onchange = function(){
    var f = inp.files && inp.files[0];
    if(!f) return;
    compressImage(f, function(data){
      if(!data){ toast('图片读取失败'); return; }
      var hid = document.getElementById('f-cover');
      if(hid) hid.value = data;
      var prev = document.getElementById('coverPreview');
      if(prev) prev.innerHTML = '<img class="cover-preview-img" src="'+esc(data)+'" alt="封面预览">';
      var acts = prev ? prev.parentNode.querySelector('.cover-actions') : null;
      if(acts && !acts.querySelector('[data-act="form-cover-clear"]')){
        acts.insertAdjacentHTML('beforeend','<button type="button" class="btn" data-act="form-cover-clear">用默认图标</button>');
      }
      toast('封面照片已选好');
    });
  };
  inp.click();
}
function clearFormCover(){
  var hid = document.getElementById('f-cover');
  if(hid) hid.value = '';
  var prev = document.getElementById('coverPreview');
  if(prev) prev.innerHTML = formCoverPreview({});
  var clearBtn = document.querySelector('[data-act="form-cover-clear"]');
  if(clearBtn) clearBtn.remove();
  toast('已改用默认图标');
}
function collectForm(id){
  var title = (document.getElementById('f-title').value||'').trim();
  if(!title){ toast('先给这道菜起个名字'); document.getElementById('f-title').focus(); return; }
  var ingredients = [];
  var rows = document.querySelectorAll('#ingRows .ing-row');
  for(var i=0;i<rows.length;i++){
    var n = rows[i].querySelector('.n').value.trim();
    var q = rows[i].querySelector('.q').value.trim();
    var u = rows[i].querySelector('.u').value.trim();
    if(n) ingredients.push({ n:n, q:q===''?null:Number(q), u:u, t:rows[i].getAttribute('data-t')==='se'?'se':'main' });
  }
  var steps = [];
  var srows = document.querySelectorAll('#stepRows .step-row textarea');
  for(var j=0;j<srows.length;j++){ var s = srows[j].value.trim(); if(s) steps.push(s); }
  if(!ingredients.length && !steps.length){ toast('至少填一样食材或一步做法'); return; }
  var tags = (document.getElementById('f-tags').value||'').split(/[,，]/).map(function(t){return t.trim();}).filter(Boolean);
  var coverEl = document.getElementById('f-cover');
  var data = {
    title:title,
    cover:coverEl ? (coverEl.value||'') : '',
    minutes:Number(document.getElementById('f-min').value)||0,
    baseServings:Math.max(1, Number(document.getElementById('f-serv').value)||2),
    foods:hiddenArr('f-foods'),
    methods:hiddenArr('f-methods'),
    tags:tags,
    note:(document.getElementById('f-note').value||'').trim(),
    ingredients:ingredients,
    steps:steps
  };
  if(id){
    var r = recipeById(id);
    if(r){ for(var k in data) r[k]=data[k]; }
    rebuildAllLogs();
    toast('已更新「'+title+'」');
  }else{
    data.id = uid(); data.favorite = false; data.createdAt = Date.now();
    state.recipes.unshift(data);
    toast('已收好「'+title+'」');
  }
  save(); closeSheet(); render();
}
function rebuildAllLogs(){ Object.keys(state.log).forEach(rebuildLogItems); }

function addToList(r, servings){
  var ratio = servings / (r.baseServings||2);
  var f = profileFactor();
  (r.ingredients||[]).forEach(function(ing){
    var q = scaleForIng(ing, ratio, f);
    var found = null;
    for(var i=0;i<state.checklist.length;i++){
      var x = state.checklist[i];
      if(!x.done && !x.logKey && x.recipeId===r.id && x.name===ing.n && x.u===(ing.u||'')){ found=x; break; }
    }
    if(found){
      if(found.q!==null && q!==null) found.q = friendlySum(found.q, q);
    }else{
      state.checklist.push({ id:uid(), name:ing.n, q:q, u:ing.u||'', t:ingType(ing), recipeId:r.id, recipeTitle:r.title, done:false });
    }
  });
  save();
  toast('已按 '+servings+' 人份加入清单');
}
/* ================= v14 GitHub 云同步 =================
   业务数据 state -> localStorage(recipe-box-v1)
   云配置 cloud   -> localStorage(recipe-box-cloud-v1)  独立存放
   Token 绝不进入 state / 导出备份 / 云端 envelope / 分享链接
   云端 envelope: {app,version,updatedAt,device,data:snapshot()}
   只读分享: 当前页面 URL + #view=<secret gist 的 raw 地址>
======================================================== */
function defaultCloud(){
  return { token:'', gistId:'', owner:'', auto:false, lastSyncAt:'', lastRev:'', dirty:false, device:'' };
}
function loadCloud(){
  try{
    var raw = localStorage.getItem(CKEY);
    if(raw){
      var c = JSON.parse(raw), d = defaultCloud();
      if(c && typeof c==='object') Object.keys(d).forEach(function(k){ if(c[k]!==undefined) d[k]=c[k]; });
      return d;
    }
  }catch(e){}
  return defaultCloud();
}
function saveCloud(){ try{ localStorage.setItem(CKEY, JSON.stringify(cloud)); }catch(e){} }
function cloudReady(){ return !!(cloud && cloud.token && cloud.gistId); }
function cloudDevice(){
  if(cloud.device) return cloud.device;
  var ua = navigator.userAgent || '';
  cloud.device = /iPhone|iPad/.test(ua) ? 'iPhone / iPad' :
                 /Android/.test(ua) ? 'Android 手机' :
                 /Mac/.test(ua) ? 'Mac 电脑' :
                 /Windows/.test(ua) ? 'Windows 电脑' : '一台设备';
  saveCloud(); return cloud.device;
}
function markDirty(){
  if(!booted || !cloudReady()) return;
  cloud.dirty = true; saveCloud();
  if(cloud.auto){ clearTimeout(cloudTimer); cloudTimer = setTimeout(function(){ cloudSync('auto', true); }, 2500); }
}
function snapshot(){
  return { recipes:state.recipes, checklist:state.checklist, log:state.log, profile:state.profile,
           categories:state.categories, places:state.places, placeConfig:state.placeConfig };
}
function envelope(){
  return { app:'食谱盒子', version:9, updatedAt:new Date().toISOString(), device:cloudDevice(), data:snapshot() };
}
function applySnapshot(d){
  if(!d || !Array.isArray(d.recipes)) throw new Error('bad snapshot');
  state.recipes = d.recipes.map(function(r){ if(!r.id) r.id=uid(); if(!r.createdAt) r.createdAt=Date.now(); return r; });
  state.checklist = Array.isArray(d.checklist) ? d.checklist : [];
  state.log = (d.log && typeof d.log==='object') ? d.log : {};
  state.profile = (d.profile && typeof d.profile==='object') ? d.profile : {height:163,weight:45,factor:calcFactor(163,45,30)};
  state.categories = (d.categories && typeof d.categories==='object') ? d.categories : null;
  state.places = Array.isArray(d.places) ? d.places : [];
  state.placeConfig = (d.placeConfig && typeof d.placeConfig==='object') ? d.placeConfig : null;
  var was = booted; booted = false;
  migrate(); catState(); save();
  booted = was;
}
function ghHeaders(){
  return { 'Accept':'application/vnd.github+json', 'Authorization':'Bearer '+cloud.token,
           'Content-Type':'application/json', 'X-GitHub-Api-Version':'2022-11-28' };
}
function ghFetch(url, opt){
  return fetch(url, opt).then(function(res){
    if(!res.ok){ var e = new Error('HTTP '+res.status); e.status = res.status; throw e; }
    return res.json();
  });
}
function ghErr(e){
  if(e && e.message==='nofile') return '云端 Gist 里还没有数据文件，先点「↑ 上传」';
  if(e && (e.status===401 || e.status===403)) return 'GitHub 拒绝访问：Token 无效、过期，或没勾 Gist 权限';
  if(e && e.status===404) return '找不到这个 Gist，检查 Gist ID 或重新建一个';
  if(e && e.status===408) return '下载超时：网络较慢，请换用稳定网络后重试';
  if(e && e.status===422) return 'GitHub 存不下（图片太多导致数据过大）';
  if(e && String(e.message||'').indexOf('格式错误')>-1) return '云端数据读取异常，请重试；仍不行就用「↑ 上传」覆盖';
  return '连不上 GitHub，检查网络后重试';
}
function cloudGetRemote(){
  return ghFetch(GH_API+'/gists/'+encodeURIComponent(cloud.gistId), { headers:ghHeaders() }).then(function(g){
    var f = g && g.files && g.files[CFN];
    if(!f){ var nf = new Error('nofile'); throw nf; }
    var owner = (g.owner && g.owner.login) || cloud.owner || '';
    if(owner && owner!==cloud.owner){ cloud.owner = owner; saveCloud(); }
    var raw = f.raw_url || cloudRawUrl();
    /* 大文件（含图片）拉取较慢，加超时保护，避免一直挂起像"没反应" */
    var ctrl = (typeof AbortController!=='undefined') ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function(){ ctrl.abort(); }, 60000) : null;
    var done = function(){ if(timer) clearTimeout(timer); };
    return fetch(raw, ctrl ? {signal:ctrl.signal} : undefined).then(function(r){
      if(!r.ok){ var e = new Error('HTTP '+r.status); e.status=r.status; throw e; }
      return r.text().then(function(txt){ done(); try{ return JSON.parse(txt); }catch(pe){ var pe2=new Error('云端数据格式错误'); throw pe2; } });
    }).catch(function(e){
      done();
      /* API content 对大文件会截断，回退会得到不完整 JSON —— 明确报错，不静默 */
      if(e && e.name==='AbortError'){ var te=new Error('下载超时'); te.status=408; throw te; }
      throw e;
    });
  });
}
function cloudPut(env){
  var body = { description:'食谱盒子 · 个人数据（自动生成，请勿手动编辑）', files:{} };
  body.files[CFN] = { content: JSON.stringify(env, null, 2) };
  return ghFetch(GH_API+'/gists/'+encodeURIComponent(cloud.gistId), {
    method:'PATCH', headers:ghHeaders(), body:JSON.stringify(body)
  }).then(function(){
    cloud.lastSyncAt = new Date().toISOString();
    cloud.lastRev = env.updatedAt;
    cloud.dirty = false;
    saveCloud();
    return env;
  });
}
function cloudCreate(){
  var env = envelope(), body = { description:'食谱盒子 · 个人数据（Secret Gist）', public:false, files:{} };
  body.files[CFN] = { content: JSON.stringify(env, null, 2) };
  return ghFetch(GH_API+'/gists', { method:'POST', headers:ghHeaders(), body:JSON.stringify(body) }).then(function(g){
    if(!g || !g.id) throw new Error('no id');
    cloud.gistId = g.id;
    cloud.owner = (g.owner && g.owner.login) || '';
    cloud.lastSyncAt = new Date().toISOString();
    cloud.lastRev = env.updatedAt;
    cloud.dirty = false;
    saveCloud();
    return g;
  });
}
function cloudConnect(){
  var tEl = document.getElementById('cf-token'), gEl = document.getElementById('cf-gist');
  var t = ((tEl && tEl.value) || '').trim(), g = ((gEl && gEl.value) || '').trim();
  if(!t){ toast('先粘贴 GitHub Token'); return; }
  if(cloudBusy) return;
  cloud.token = t; cloud.owner = '';
  cloud.gistId = g ? g.replace(/^https?:\/\/gist\.github\.com\/[^/]+\//,'').replace(/\/.*$/,'').trim() : '';
  saveCloud();
  cloudBusy = true; toast('正在连接 GitHub…');
  var p = cloud.gistId
    ? ghFetch(GH_API+'/gists/'+encodeURIComponent(cloud.gistId), { headers:ghHeaders() }).then(function(gh){
        cloud.owner = (gh.owner && gh.owner.login) || ''; saveCloud(); return null;
      })
    : cloudCreate();
  p.then(function(){
    cloudBusy = false;
    closeSheet(); render();
    toast(cloud.auto ? '已连接，自动同步已开启' : '已连接 GitHub');
    if(!cloud.lastRev && confirm('连接成功。要用云端数据覆盖这台设备现有的 '+state.recipes.length+' 道菜吗？\n\n第一次在新手机 / 电脑上配置选「确定」；这台设备已有不想丢的数据就选「取消」，再点「↑ 上传」。')){
      cloudSync('down', true);
    }
  }).catch(function(e){ cloudBusy = false; toast(ghErr(e)); });
}
function cloudDisconnect(){
  if(!confirm('解除连接？本机保存的 Token 和 Gist ID 会清掉，食谱和餐厅数据保留；GitHub 上的 Gist 不会被删除。')) return;
  cloud = defaultCloud(); saveCloud(); closeSheet(); render(); toast('已解除连接');
}
function cloudSync(mode, silent){
  if(!cloudReady()){ toast('先在「云同步」里填 Token 并连接'); return; }
  if(cloudBusy){ if(!silent) toast('正在同步中，请稍候…'); return; }
  cloudBusy = true;
  /* 云端数据含图片较大，下载可能十几秒；用不消失的提示避免误以为"没反应" */
  if(!silent) toastWait(mode==='up' ? '正在上传云端…' : '正在读取云端数据，含图片请稍候…');
  var fail = function(e){ cloudBusy = false; toast(ghErr(e)); };
  if(mode==='force'){
    return cloudPut(envelope()).then(function(){
      cloudBusy = false; render(); toast('已用这台设备覆盖云端'); return true;
    }).catch(fail);
  }
  return cloudGetRemote().then(function(remote){
    var rev = (remote && remote.updatedAt) ? String(remote.updatedAt) : '';
    var d = (remote && remote.data && Array.isArray(remote.data.recipes)) ? remote.data :
            (remote && Array.isArray(remote.recipes) ? remote : null);
    var remoteChanged = !!rev && rev !== cloud.lastRev;
    var localChanged = !!cloud.dirty;

    if(mode==='down'){
      if(!d) throw new Error('nofile');
      if(localChanged && !silent && !confirm('本地还有未上传的改动，下载会覆盖它们。确定继续吗？')){ cloudBusy = false; return false; }
      applySnapshot(d);
      cloud.lastSyncAt = new Date().toISOString(); cloud.lastRev = rev || cloud.lastRev;
      cloud.dirty = false; saveCloud();
      render(); toast('已下载：'+state.recipes.length+' 道菜 / '+state.places.length+' 家餐厅');
      cloudBusy = false; return true;
    }
    if(remoteChanged && localChanged){
      if(silent){ cloudBusy = false; toast('两端都改过，去「云同步」点智能同步选一下'); return false; }
      cloudPending = { remote:d, rev:rev };
      cloudBusy = false; openSheet(cloudConflictHTML(remote, rev)); return false;
    }
    if(remoteChanged && !localChanged && d){
      applySnapshot(d); cloud.lastRev = rev; cloud.dirty = false; saveCloud(); render();
      cloudBusy = false; toast(mode==='up' ? '云端有更新，已先取回最新数据' : '已同步云端最新数据'); return true;
    }
    if(mode==='auto' && !remoteChanged && !localChanged){
      cloudBusy = false; if(!silent) toast('已经是最新的了'); return true;
    }
    return cloudPut(envelope()).then(function(){
      cloudBusy = false; render(); if(!silent) toast('已上传到 GitHub'); return true;
    });
  }).catch(fail);
}
function cloudConflictHTML(remote, rev){
  var rd = (remote && remote.data) || {}, n = (rd.recipes||[]).length, np = (rd.places||[]).length;
  var when = fmtStamp(rev) || '未知时间';
  var last = fmtStamp(cloud.lastSyncAt) || '从未同步';
  var top = '<div class="sheet-top"><button type="button" class="back" data-act="cloud-conflict-cancel" aria-label="返回">‹</button>'+
            '<span class="t">两边都改过了</span><span style="min-width:44px"></span></div>';
  return top + '<div class="sheet-body">'+
    '<div class="note">上次同步之后，云端和这台设备都改过。先选一个方向，避免把记录覆盖掉。</div>'+
    '<div class="cloud-compare">'+
      '<div class="cloud-cmp"><b>☁ 云端</b><span>'+n+' 道菜 / '+np+' 家餐厅</span><small>更新于 '+esc(when)+'<br>'+esc((remote && remote.device) || '另一台设备')+'</small></div>'+
      '<div class="cloud-cmp"><b>📱 这台设备</b><span>'+state.recipes.length+' 道菜 / '+state.places.length+' 家餐厅</span><small>上次同步 '+esc(last)+'<br>'+esc(cloudDevice())+'</small></div>'+
    '</div>'+
    '<button type="button" class="btn-block" data-act="cloud-resolve" data-v="remote">用云端覆盖这台设备</button>'+
    '<button type="button" class="btn" style="width:100%;margin-top:10px" data-act="cloud-resolve" data-v="local">用这台设备覆盖云端</button>'+
    '<div class="hint">拿不准就先两边各导出一份 JSON 备份再选。选错了可以再用备份导入找回。</div>'+
  '</div>';
}
function cloudResolve(v){
  var p = cloudPending; cloudPending = null;
  if(v==='cancel'){ closeSheet(); toast('已取消，数据没有改动'); return; }
  if(!p){ closeSheet(); return; }
  if(v==='remote'){
    try{ applySnapshot(p.remote); }catch(e){ toast('云端数据读不出来'); return; }
    cloud.lastRev = p.rev || cloud.lastRev; cloud.dirty = false; saveCloud();
    closeSheet(); render(); toast('已用云端数据覆盖本地'); return;
  }
  closeSheet(); cloudSync('force', true);
}
function cloudRawUrl(){
  return 'https://gist.githubusercontent.com/'+(cloud.owner || 'raw')+'/'+encodeURIComponent(cloud.gistId)+'/raw/'+CFN;
}
function cloudShareLink(){
  return location.href.split('#')[0] + '#view=' + encodeURIComponent(cloudRawUrl());
}
function cloudSetupHTML(){
  var top = '<div class="sheet-top"><button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
            '<span class="t">GitHub 云同步设置</span><span style="min-width:44px"></span></div>';
  return top + '<div class="sheet-body">'+
    '<div class="note">把食谱、清单、饮食记录、餐厅都存在你自己 GitHub 账号的 <b>Secret Gist</b> 里。电脑、手机、在线版、离线版填同一份配置，就能读写同一份数据。</div>'+
    '<div class="section-title">① GitHub Token</div>'+
    '<input class="field mono" id="cf-token" type="password" autocomplete="off" spellcheck="false" placeholder="ghp_… 或 github_pat_…" value="'+esc(cloud.token)+'">'+
    '<label class="cloud-check"><input type="checkbox" id="cf-show"> 显示 Token</label>'+
    '<div class="hint">GitHub → Settings → Developer settings → Personal access tokens → <b>Tokens (classic)</b> → Generate new token，只勾 <b>gist</b> 一项即可。Token 只保存在这台设备的浏览器里，不会写进导出文件，也不会出现在分享链接里。</div>'+
    '<div class="section-title">② Gist ID（换设备时填）</div>'+
    '<input class="field mono" id="cf-gist" autocomplete="off" spellcheck="false" placeholder="留空 = 用这台设备的数据新建私有 Gist" value="'+esc(cloud.gistId)+'">'+
    (cloud.gistId ? '<div class="cloud-id">当前 Gist ID：<b>'+esc(cloud.gistId)+'</b><button type="button" data-act="cloud-copy-id">复制</button></div>' : '')+
    '<button type="button" class="btn-block" data-act="cloud-connect">'+(cloud.gistId ? '保存并连接' : '创建私有 Gist 并连接')+'</button>'+
    (cloudReady() ? '<button type="button" class="btn ghost-danger" style="width:100%;margin-top:10px" data-act="cloud-disconnect">解除连接（只清本机配置，不删云端）</button>' : '')+
    '<div class="section-title">其他设备怎么接</div>'+
    '<div class="note">1. 手机打开同一个在线链接 →「我的 → 云同步」<br>2. 粘贴同一个 Token 和上面的 Gist ID →「保存并连接」<br>3. 连接时选「用云端覆盖这台设备」，或点「↓ 下载」<br>4. 两端都打开「自动同步」，之后改动就会互相追上</div>'+
    '<div class="hint">离线单文件版也能云同步（联网时可用），但要先从在线版拿到完整链接；单文件版生成的分享链接别人打不开。</div>'+
  '</div>';
}
function cloudShareHTML(){
  var link = cloudShareLink();
  var warn = location.protocol==='file:'
    ? '<div class="note" style="margin-top:12px;color:var(--danger)">你现在打开的是离线单文件版，这个链接别人打不开。请从在线版里进入本页面再复制。</div>' : '';
  var top = '<div class="sheet-top"><button type="button" class="back" data-act="back" aria-label="返回">‹</button>'+
            '<span class="t">只读分享给朋友</span><span style="min-width:44px"></span></div>';
  return top + '<div class="sheet-body">'+
    '<div class="note">这个链接是<b>只读</b>的：朋友打开能看到你的食谱和餐厅，但改不了你的数据，也不需要你的 GitHub Token。页面底部有「存成我的副本」，朋友可以一键复制一份到自己设备里，之后各存各的。</div>'+
    warn+
    '<div class="section-title">分享链接</div>'+
    '<textarea class="field mono" id="shareLink" rows="4" readonly>'+esc(link)+'</textarea>'+
    '<button type="button" class="btn-block" data-act="cloud-copy-link">复制分享链接</button>'+
    '<div class="hint">链接里带的是 Secret Gist 的只读地址：拿到链接的人都能看到内容，别发到公开的地方。你之后上传新内容，朋友刷新页面就能看到最新的。想停止分享，去 GitHub 删除这个 Gist，或在设置里新建一个。</div>'+
    '<div class="hint">朋友打开时如果链接打不开，让他先能正常打开这个在线应用，再把链接完整发给他（不要漏掉 <b>#view=</b> 后面那一串）。</div>'+
  '</div>';
}
function copyText(t){
  var ok = function(){ toast('已复制'); };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(t).then(ok, function(){ legacyCopyText(t, ok); });
  }else legacyCopyText(t, ok);
}
function legacyCopyText(t, ok){
  var ta = document.createElement('textarea');
  ta.value = t; ta.style.position='fixed'; ta.style.opacity='0';
  document.body.appendChild(ta); ta.select();
  var done = false; try{ done = document.execCommand('copy'); }catch(e){}
  document.body.removeChild(ta);
  if(done) ok(); else toast('复制失败，请长按上面的内容手动复制');
}

/* ---------- 只读分享浏览页 ---------- */
function boot(){
  booted = true;
  var m = /(?:^#|&)view=([^&]+)/.exec(location.hash || '');
  if(m){
    var raw; try{ raw = decodeURIComponent(m[1]); }catch(e){ raw = m[1]; }
    enterShare(raw);
  }else{
    render();
    if(cloudReady() && cloud.auto) cloudSync('auto', true);
  }
}
function enterShare(raw){
  ui.share = { loading:true, raw:raw, data:null, error:'', device:'', updatedAt:'' };
  render();
  fetch(raw).then(function(r){
    if(!r.ok){ var e = new Error('HTTP '+r.status); e.status=r.status; throw e; }
    return r.json();
  }).then(function(j){
    var d = (j && j.data && Array.isArray(j.data.recipes)) ? j.data : (j && Array.isArray(j.recipes) ? j : null);
    if(!d) throw new Error('bad');
    ui.share = { loading:false, raw:raw, data:d, error:'', device:j.device||'', updatedAt:j.updatedAt||'' };
    render();
  }).catch(function(){
    ui.share = { loading:false, raw:raw, data:null,
      error:'链接里的内容暂时读不出来。可能是网络问题，或对方已经删除 / 重建了这份分享。', device:'', updatedAt:'' };
    render();
  });
}
function shareIngLine(list){
  return (list||[]).map(function(x){
    return esc(x.n || x.name) + (x.q!==null && x.q!==undefined && x.q!=='' ? ' '+esc(fmt(x.q))+esc(x.u||'') : ' 适量');
  }).join('、') || '—';
}
function shareHTML(){
  var s = ui.share;
  if(s.loading) return '<div class="share-empty"><div class="emoji">⏳</div><p>正在读取分享内容…</p></div>';
  if(s.error) return '<div class="share-empty"><div class="emoji">🔗</div><p>'+esc(s.error)+'</p>'+
    '<button type="button" class="btn" style="max-width:220px;margin:18px auto 0" data-act="share-back">返回我的食谱盒子</button></div>';
  var d = s.data, rs = d.recipes||[], ps = d.places||[];
  var when = fmtStamp(s.updatedAt);
  var hero = '<div class="share-hero"><div class="emoji">🎁</div><h2>食谱盒子</h2>'+
    '<div class="sub">来自 '+esc(s.device||'朋友')+' 的分享'+(when?' · 更新于 '+esc(when):'')+'</div>'+
    '<div class="sub">'+rs.length+' 道菜 · '+ps.length+' 家餐厅</div>'+
    '<span class="share-badge">只读浏览</span></div>';
  var rhtml = rs.map(function(r){
    var g = splitIngs(r);
    var body = '<div class="share-line"><b>食材</b><span>'+shareIngLine(g.main.map(function(o){return o.x;}))+'</span></div>'+
      '<div class="share-line"><b>调味料</b><span>'+shareIngLine(g.se.map(function(o){return o.x;}))+'</span></div>'+
      '<div class="share-line"><b>做法</b><span>'+esc(methodText(r))+' · '+esc(r.minutes||'—')+' 分钟</span></div>'+
      ((r.steps||[]).length ? '<ol class="share-steps">'+r.steps.map(function(st){ return '<li>'+esc(st)+'</li>'; }).join('')+'</ol>' : '')+
      (r.note ? '<div class="hint">小记：'+esc(r.note)+'</div>' : '')+
      ((r.foods||[]).length ? '<div class="hint">分类：'+esc(r.foods.join(' / ').replace(/\//g,' › '))+'</div>' : '');
    return '<details class="share-item"><summary><span>'+esc(iconFor(r).emoji)+'</span>'+esc(r.title)+'</summary>'+
      '<div class="share-body">'+body+'</div></details>';
  }).join('') || '<div class="hint">这份分享里还没有菜谱。</div>';
  var phtml = ps.map(function(p){
    var sc = Object.keys(p.scores||{}).filter(function(k){ return Number(p.scores[k])>0; })
      .map(function(k){ return esc(k)+' '+esc(p.scores[k])+'★'; }).join(' · ');
    var imgs = p.images||[];
    return '<details class="share-item"><summary><span>'+esc(p.ph||'🍽️')+'</span>'+esc(p.name)+
      '<span class="share-badge">'+(p.status==='want'?'想去':'吃过')+'</span></summary>'+
      '<div class="share-body">'+
        (p.area||p.price ? '<div class="share-line"><b>位置</b><span>'+esc(p.area||'')+(p.price?' · 人均 '+esc(p.price):'')+'</span></div>' : '')+
        (sc ? '<div class="share-line"><b>评分</b><span>'+sc+'</span></div>' : '')+
        ((p.tags||[]).length ? '<div class="share-line"><b>标签</b><span>'+esc(p.tags.join('、'))+'</span></div>' : '')+
        (p.review ? '<div class="share-line"><b>评语</b><span>'+esc(p.review)+'</span></div>' : '')+
        (p.link ? '<div class="share-line"><b>链接</b><span>'+esc(p.link)+'</span></div>' : '')+
        (imgs[0] ? '<img class="share-photo" src="'+esc(imgs[0].data)+'" alt="'+esc(p.name)+'">' : '')+
      '</div></details>';
  }).join('') || '<div class="hint">这份分享里还没有餐厅。</div>';
  return hero+
    '<div class="section-title">食谱 <span class="share-count">'+rs.length+'</span></div>'+rhtml+
    '<div class="section-title">好吃餐厅 <span class="share-count">'+ps.length+'</span></div>'+phtml+
    '<div class="share-actions">'+
      '<button type="button" class="btn-block" data-act="share-copy">＋ 存成我的副本</button>'+
      '<button type="button" class="btn" data-act="share-back">返回我的食谱盒子</button>'+
      '<div class="hint">存副本会覆盖这台设备现有的食谱和餐厅，之后就是你自己独立的一份，不会连接到对方的云，也改不了对方的数据。</div>'+
    '</div>';
}
function shareLeave(){
  ui.share = null;
  try{ history.replaceState(null, '', location.pathname + location.search); }catch(e){ location.hash = ''; }
  render();
  if(cloudReady() && cloud.auto) cloudSync('auto', true);
}

function exportData(){
  var blob = new Blob([JSON.stringify({app:'食谱盒子',version:9,exportedAt:new Date().toISOString(),data:snapshot()},null,2)],{type:'application/json'});  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = '食谱盒子-'+new Date().toISOString().slice(0,10)+'.json';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
  toast('备份已下载');
}
function importData(file){
  var reader = new FileReader();
  reader.onload = function(){
    try{
      var j = JSON.parse(reader.result);
      var d = (j && j.data && Array.isArray(j.data.recipes)) ? j.data : j;
      if(!d || !Array.isArray(d.recipes)) throw new Error('bad');
      if(!confirm('导入会覆盖当前的 '+state.recipes.length+' 道食谱、清单和记录，确定继续吗？')) return;
      applySnapshot(d); markDirty(); render();
      toast('已导入 '+state.recipes.length+' 道食谱、'+state.places.length+' 家餐厅');
    }catch(e){ toast('文件读不出来，请选之前导出的 JSON'); }
  };
  reader.readAsText(file);
}

/* ============ v22 食谱卡片右滑删除 + v23 边缘右滑返回 ============ */
var SWIPE_W = 82;           /* 删除按钮露出的宽度，和 CSS .swipe-del 宽一致 */
var swipeState = null;      /* 删除手势 {wrap, card, x0, y0, locked, openStart, moved} */
var backState = null;       /* 返回手势 {x0, y0, locked, moved} */
var openSwipeWrap = null;   /* 当前处于展开态的 wrap，保证同时只有一个 */
function closeSwipe(wrap){
  if(!wrap) return;
  var card = wrap.querySelector('.card');
  if(card){ card.style.transform=''; card.classList.remove('swiped'); }
  wrap.classList.remove('swiped');
  if(openSwipeWrap===wrap) openSwipeWrap=null;
}
function closeAllSwipes(){
  Array.prototype.forEach.call(document.querySelectorAll('.swipe-wrap'), closeSwipe);
}
function resetViewDrag(){
  var v = document.getElementById('view');
  if(v){ v.style.transform=''; v.style.opacity=''; }
}
function initSwipe(){
  document.addEventListener('touchstart', function(e){
    if(e.touches.length!==1) return;
    var t = e.touches[0];
    var sheetOpen = document.getElementById('sheet').classList.contains('open');
    /* A) 左边缘起手 → 候选「返回」手势；仅二级/三级界面可返回（v32）
       一级 tab 页不启动返回手势，避免整页跟着手指滑动 */
    if(t.clientX < 30){
      if(canBack()){
        backState = { x0:t.clientX, y0:t.clientY, locked:null, moved:false };
        swipeState = null;
      }
      return;
    }
    if(sheetOpen) return;           /* sheet 内除边缘外不处理卡片删除 */
    /* B) 食谱卡片 → 候选「删除」手势（手指向左） */
    if(ui.tab==='recipes'){
      var wrap = e.target.closest ? e.target.closest('.swipe-wrap') : null;
      if(wrap){
        var card = wrap.querySelector('.card');
        if(card){
          var alreadyOpen = (openSwipeWrap===wrap);
          if(openSwipeWrap && openSwipeWrap!==wrap){ closeSwipe(openSwipeWrap); }
          swipeState = { wrap:wrap, card:card, x0:t.clientX, y0:t.clientY,
                         locked:null, openStart:alreadyOpen ? -SWIPE_W : 0, moved:false };
        }
      }
    }
  }, {passive:true});

  document.addEventListener('touchmove', function(e){
    if(e.touches.length!==1) return;
    var t = e.touches[0];
    /* ---- 返回手势 ---- */
    if(backState){
      var bdx = t.clientX - backState.x0, bdy = t.clientY - backState.y0;
      if(!backState.locked){
        if(Math.abs(bdx)<8 && Math.abs(bdy)<8) return;
        backState.locked = (bdx>0 && Math.abs(bdx)>Math.abs(bdy)*1.2) ? 'back' : 'other';
      }
      if(backState.locked!=='back') return;
      if(e.cancelable) e.preventDefault();
      var shift = Math.max(0, Math.min(window.innerWidth*0.7, bdx));
      var v = document.getElementById('view');
      if(v){ v.style.transform='translateX('+shift+'px)'; v.style.opacity=String(Math.max(.55, 1-shift/600)); }
      backState.moved = true;
      return;
    }
    /* ---- 删除手势 ---- */
    if(!swipeState) return;
    var dx = t.clientX - swipeState.x0, dy = t.clientY - swipeState.y0;
    if(!swipeState.locked){
      if(Math.abs(dx)<8 && Math.abs(dy)<8) return;
      swipeState.locked = Math.abs(dx)>Math.abs(dy)*1.2 ? 'x' : 'y';
      if(swipeState.locked==='x') swipeState.card.style.transition='none';
    }
    if(swipeState.locked!=='x') return;
    if(e.cancelable) e.preventDefault();
    var x = swipeState.openStart + dx;
    if(x>0) x=0;
    if(x< -SWIPE_W*1.3) x= -SWIPE_W*1.3;
    swipeState.card.style.transform='translateX('+x+'px)';
    swipeState.moved = true;
  }, {passive:false});

  document.addEventListener('touchend', function(e){
    /* ---- 返回手势收尾 ---- */
    if(backState){
      var b = backState; backState = null;
      var v = document.getElementById('view');
      if(v){ v.style.transition='transform .2s ease, opacity .2s ease'; }
      var finalShift = 0;
      if(v){ var mm=/translateX\(([-\d.]+)px\)/.exec(v.style.transform||''); if(mm) finalShift=Number(mm[1]); }
      var doBack = b.locked==='back' && finalShift>60;
      resetViewDrag();
      if(v){ setTimeout(function(){ v.style.transition=''; }, 220); }
      if(doBack){ if(e.cancelable) e.preventDefault(); navBack(); }
      return;
    }
    /* ---- 删除手势收尾 ---- */
    if(!swipeState) return;
    var s = swipeState; swipeState = null;
    if(s.locked!=='x') return;
    s.card.style.transition='';
    var finalX = 0;
    var m = /translateX\(([-\d.]+)px\)/.exec(s.card.style.transform||'');
    if(m) finalX = Number(m[1]);
    var shouldOpen = finalX < -SWIPE_W/2;
    if(shouldOpen && openSwipeWrap && openSwipeWrap!==s.wrap) closeSwipe(openSwipeWrap);
    s.card.style.transform = shouldOpen ? ('translateX(-'+SWIPE_W+'px)') : '';
    s.card.classList.toggle('swiped', shouldOpen);
    s.wrap.classList.toggle('swiped', shouldOpen);
    openSwipeWrap = shouldOpen ? s.wrap : null;
    if(s.moved){ e.preventDefault(); }
  }, {passive:false});
}
initSwipe();

document.addEventListener('click', function(e){
  var el = e.target.closest('[data-act]');
  if(!el) return;
  var act = el.getAttribute('data-act');
  var id = el.getAttribute('data-id');
  var idx = el.getAttribute('data-i');
  var v = el.getAttribute('data-v');

  /* 右滑删除：点展开卡片本体（非删除按钮）先收起，不触发打开/收藏 */
  if(openSwipeWrap && act!=='swipe-del'){
    var inOpen = el.closest ? el.closest('.swipe-wrap') : null;
    if(inOpen===openSwipeWrap && openSwipeWrap.contains(e.target)){
      if(act==='open' || act==='fav'){ closeSwipe(openSwipeWrap); return; }
    } else if(inOpen!==openSwipeWrap){ closeSwipe(openSwipeWrap); }
  }

  if(act==='tab'){
    var to = el.getAttribute('data-tab');
    if(to!==ui.tab){
      if(!ui.tabHistory) ui.tabHistory=['recipes'];
      if(ui.tabHistory[ui.tabHistory.length-1]!==to) ui.tabHistory.push(to);
      if(ui.tabHistory.length>20) ui.tabHistory.shift();
    }
    ui.tab = to; window.scrollTo(0,0); render(false, true); return;
  }
  /* ---- v12 好吃餐厅 ---- */
  if(act==='rec-sub'){ ui.recSub = v; if(v==='places') ui.placeRandom={}; window.scrollTo(0,0); render(); return; }
  if(act==='kb-tab'){ ui.kbKey=v; render(); window.scrollTo(0,0); return; }
  if(act==='kb-view'){ ui.kbView=v; ui.spiceOpen=null; ui.washOpen=null; render(); window.scrollTo(0,0); return; }
  if(act==='spice-toggle'){ ui.spiceOpen = (ui.spiceOpen===v?null:v); render(true); return; }
  if(act==='wash-toggle'){ ui.washOpen = (ui.washOpen===v?null:v); render(true); return; }
  if(act==='place-open'){ openPlaceDetail(id); return; }
  if(act==='place-add'){ openPlaceForm(null); return; }
  if(act==='place-edit'){ openPlaceForm(id); return; }
  if(act==='place-save'){ savePlace(id); return; }
  if(act==='place-del'){ deletePlace(id); return; }
  if(act==='place-status-f'){ ui.placeStatus=v; render(); return; }
  if(act==='place-tag-f'){ ui.placeTag=v; render(); return; }
  if(act==='place-form-status'){ syncPlaceForm(); if(ui.placeForm){ ui.placeForm.status=v; rerenderSheet(placeFormHTML()); } return; }
  if(act==='place-star'){ placeSetScore(el.getAttribute('data-dim'), Number(v)); return; }
  if(act==='place-tag-toggle'){ placeToggleTag(v); return; }
  if(act==='place-tag-new'){ placeAddTag(); return; }
  if(act==='place-img-pick'){ pickPlaceImages(); return; }
  if(act==='place-img-del'){
    syncPlaceForm();
    if(ui.placeForm && Array.isArray(ui.placeForm.images)){
      var gone = ui.placeForm.images.splice(Number(idx),1)[0];
      if(gone && gone.id===ui.placeForm.coverId){ ui.placeForm.coverId=''; ui.placeForm.coverMode='first'; }
    }
    rerenderSheet(placeFormHTML()); return;
  }
  if(act==='place-cover-mode'){ syncPlaceForm(); if(ui.placeForm){ ui.placeForm.coverMode=v; rerenderSheet(placeFormHTML()); } return; }
  if(act==='place-cover-pick'){
    syncPlaceForm();
    if(ui.placeForm){
      var cim=(ui.placeForm.images||[])[Number(idx)];
      if(cim){ ui.placeForm.coverMode='pick'; ui.placeForm.coverId=cim.id; }
      rerenderSheet(placeFormHTML());
    }
    return;
  }
  if(act==='place-ph'){ syncPlaceForm(); if(ui.placeForm){ ui.placeForm.ph=v; rerenderSheet(placeFormHTML()); } return; }
  if(act==='place-reroll'){
    if(!ui.placeRandom) ui.placeRandom={};
    var rp=placeById(id), n=rp?(rp.images||[]).length:0;
    if(n>1){
      var old=ui.placeRandom[id], k=Math.floor(Math.random()*(n-1));
      if(typeof old==='number' && k>=old) k++;
      ui.placeRandom[id]=k;
      updatePlaceList();
    }
    return;
  }
  if(act==='place-img-open'){ var pp=placeById(id); if(pp && (pp.images||[])[Number(idx)]) openLightbox(pp.images, Number(idx)); return; }
  if(act==='place-config'){ if(document.getElementById('pf-name')) syncPlaceForm(); else ui.placeForm=null; ui.pcfgTab='tag'; openSheet(placeConfigSheetHTML()); return; }
  if(act==='pcfg-tab'){ ui.pcfgTab=v; rerenderSheet(placeConfigSheetHTML()); return; }
  if(act==='pcfg-add'){ pcfgAdd(); return; }
  if(act==='pcfg-del'){ pcfgDel(Number(idx)); return; }

  if(act==='add'){ openSheet(addMenuHTML()); return; }
  if(act==='add-new'){ openForm(null); return; }
  if(act==='add-import'){
    ui.imp={raw:'',url:'',platform:'',title:'',ings:'',steps:'',note:'',ai:'',images:[],parseInfo:null,batch:null,batchOnly:false};
    openSheet(impSheetHTML()); return;
  }
  if(act==='add-batch'){
    ui.imp={raw:'',url:'',platform:'',title:'',ings:'',steps:'',note:'',ai:'',images:[],parseInfo:null,batch:null,batchOnly:true};
    openSheet(batchSheetHTML()); return;
  }
  if(act==='import-open'){ ui.imp={raw:'',url:'',platform:'',title:'',ings:'',steps:'',note:'',ai:'',images:[],parseInfo:null,batch:null,batchOnly:false}; openSheet(impSheetHTML()); return; }
  if(act==='batch-open'){ ui.imp={raw:'',url:'',platform:'',title:'',ings:'',steps:'',note:'',ai:'',images:[],parseInfo:null,batch:null,batchOnly:true}; openSheet(batchSheetHTML()); return; }
  if(act==='batch-file'){
    syncImp();
    var bf=document.createElement('input');
    bf.type='file'; bf.accept='application/json,.json,.txt,text/plain';
    bf.onchange=function(){
      var f=bf.files && bf.files[0]; if(!f || !ui.imp || !ui.imp.batchOnly) return;
      var br=new FileReader();
      br.onload=function(){
        if(!ui.imp || !ui.imp.batchOnly) return;
        var t=String(br.result||''), ta=document.getElementById('impAI');
        if(ta) ta.value=t;
        ui.imp.ai=t;
        impApplyAI();
      };
      br.readAsText(f);
    };
    bf.click(); return;
  }
  if(act==='imp-parse'){
    syncImp();
    var pd = parseImport(ui.imp.raw, ui.imp.url);
    ui.imp.title=pd.title; ui.imp.ings=pd.ings; ui.imp.steps=pd.steps; ui.imp.note=pd.note;
    ui.imp.url=pd.url; ui.imp.platform=pd.platform;
    ui.imp.parseInfo = {
      nIng:pd.nIng, nStep:pd.nStep, onlyLink:pd.onlyLink,
      text: pd.warn || ('已整理出 '+pd.nIng+' 样食材、'+pd.nStep+' 个步骤，下面可以直接改')
    };
    openSheet(impSheetHTML());
    toast(pd.found ? '整理好了，检查一下再保存' : '没读到正文，看上方提示');
    return;
  }
  if(act==='imp-pick-img'){ syncImp(); document.getElementById('imageFile').click(); return; }
  if(act==='imp-img-del'){ syncImp(); ui.imp.images.splice(Number(idx),1); openSheet(impSheetHTML()); return; }
  if(act==='imp-copy-prompt'){ impCopyPrompt(); return; }
  if(act==='imp-apply-ai'){ impApplyAI(); return; }
  if(act==='imp-save'){ saveImport(); return; }
  if(act==='batch-save'){ batchSave(); return; }
  if(act==='batch-clear'){ syncImp(); ui.imp.batch=null; ui.imp.parseInfo=null; openSheet(ui.imp.batchOnly?batchSheetHTML():impSheetHTML()); return; }
  if(act==='img-open'){
    var ir = recipeById(id);
    if(ir && (ir.images||[])[Number(idx)]) openLightbox(ir.images, Number(idx));
    return;
  }
  if(act==='lb-close'){ closeLightbox(); return; }
  if(act==='lb-nav'){ lbNav(Number(v)); return; }
  if(act==='cook-plus'){ cookOnce(); return; }
  if(act==='cook-today'){ cookToday(); return; }
  if(act==='cook-undo'){ cookUndo(id || (ui.detail && ui.detail.id)); return; }
  if(act==='cook-del'){ cookUndo(id || (ui.detail && ui.detail.id), Number(idx)); return; }
  if(act==='cook-hist'){ ui.cookHist=!ui.cookHist; rerenderDetail(); return; }
  if(act==='cat-manage'){ ui.catTab='food'; openSheet(catSheetHTML()); return; }
  if(act==='cat-tab'){ ui.catTab=v; openSheet(catSheetHTML()); return; }
  if(act==='cat-add'){ catAdd(v); return; }
  if(act==='cat-del'){ catDelete(v); return; }
  if(act==='cat-reset'){ catReset(); return; }
  if(act==='back'){ navBack(); return; }
  if(act==='open'){ openDetail(id); return; }
  if(act==='edit'){ openForm(id); return; }
  if(act==='go-profile'){ closeSheet(); ui.tab='me'; window.scrollTo(0,0); render(); return; }
  if(act==='fav'){
    var r = recipeById(id); if(!r) return;
    r.favorite = !r.favorite; save(); render();
    if(ui.detail && ui.detail.id===id){ var fv=document.querySelector('#sheet .sheet-top [data-act="fav"]'); if(fv) fv.textContent=r.favorite?'♥':'♡'; }
    toast(r.favorite?'已收藏':'已取消收藏'); return;
  }
  if(act==='food1'){ ui.food = v; ui.sub = '全部'; render(); return; }
  if(act==='food2'){ ui.sub = (v==='全部细分' ? '全部' : v); render(); return; }
  if(act==='method'){ ui.method = v; render(); return; }
  if(act==='favchip'){ ui.onlyFav = !ui.onlyFav; render(); return; }
  if(act==='serv-minus'){ if(ui.detail){ ui.detail.servings = Math.max(1, ui.detail.servings-1); rerenderDetail(); } return; }
  if(act==='serv-plus'){ if(ui.detail){ ui.detail.servings = Math.min(20, ui.detail.servings+1); rerenderDetail(); } return; }
  if(act==='ing-toggle'){ if(ui.detail){ ui.detail.ingDone[idx] = !ui.detail.ingDone[idx]; rerenderDetail(); } return; }
  if(act==='step-toggle'){ if(ui.detail){ ui.detail.stepDone[idx] = !ui.detail.stepDone[idx]; rerenderDetail(); } return; }
  if(act==='add-all'){ var rd=recipeById(ui.detail.id); if(rd) addToList(rd, ui.detail.servings); return; }
  if(act==='del-recipe'){
    var rdel = recipeById(id); if(!rdel) return;
    if(confirm('删除「'+rdel.title+'」？这一步不能撤销。')){
      state.recipes = state.recipes.filter(function(x){return x.id!==id;});
      save(); closeSheet(); render(); toast('已删除');
    }
    return;
  }
  if(act==='swipe-del'){
    var rsd = recipeById(id); if(!rsd) return;
    state.recipes = state.recipes.filter(function(x){return x.id!==id;});
    save(); render(); toast('已删除「'+rsd.title+'」');
    return;
  }
  if(act==='form-ing-add'){ document.getElementById('ingRows').insertAdjacentHTML('beforeend', ingRowHTML()); return; }
  if(act==='form-ing-kind'){
    var krow = el.closest('.ing-row');
    if(krow){ krow.setAttribute('data-auto','0'); setRowKind(krow, krow.getAttribute('data-t')==='se'?'main':'se'); }
    return;
  }
  if(act==='form-step-add'){ document.getElementById('stepRows').insertAdjacentHTML('beforeend', stepRowHTML('')); return; }
  if(act==='form-ing-del'){ el.closest('.ing-row').remove(); return; }
  if(act==='form-step-del'){ el.closest('.step-row').remove(); return; }
  if(act==='form-food-add'){
    var big = document.getElementById('f-food1').value;
    var sub = document.getElementById('f-food2').value;
    var val = sub ? big+'/'+sub : big;
    var arr = hiddenArr('f-foods');
    if(arr.indexOf(val)<0){ arr.push(val); setHidden('f-foods', arr); drawFoodChips(); }
    else toast('这个分类已经加过了');
    return;
  }
  if(act==='form-food-del'){
    setHidden('f-foods', hiddenArr('f-foods').filter(function(x){ return x!==v; })); drawFoodChips(); return;
  }
  if(act==='form-method-toggle'){
    var ms = hiddenArr('f-methods');
    var at = ms.indexOf(v);
    if(at>-1) ms.splice(at,1); else ms.push(v);
    setHidden('f-methods', ms); drawMethodChips(); return;
  }
  if(act==='form-cover-pick'){ pickFormCover(); return; }
  if(act==='form-cover-clear'){ clearFormCover(); return; }
  if(act==='form-save'){ collectForm(id||null); return; }

  if(act==='cal-prev' || act==='cal-next'){
    ui.calMonth = shiftMonth(ui.calMonth, act==='cal-prev'?-1:1);
    ui.calDay = ui.calMonth+'-01'; render(); return;
  }
  if(act==='cal-today'){ ui.calDay = todayKey(); ui.calMonth = ui.calDay.slice(0,7); render(); return; }
  if(act==='cal-day'){ ui.calDay = v; render(); return; }
  if(act==='cal-add-recipe'){ openSheet(pickerHTML()); return; }
  if(act==='picker-pick'){
    var added = addLogRecipe(ui.calDay, id);
    closeSheet(); render();
    toast(added ? '已记下，食材同步进清单' : '这天已经记过这道菜了');
    return;
  }
  if(act==='log-serv-minus'){ changeLogServings(ui.calDay, v, -1); render(); return; }
  if(act==='log-serv-plus'){ changeLogServings(ui.calDay, v, 1); render(); return; }
  if(act==='log-recipe-del'){ removeLogRecipe(ui.calDay, v); render(); toast('已移除，清单同步更新'); return; }
  if(act==='log-note-add'){
    var ni = document.getElementById('logNote');
    var nt = (ni && ni.value || '').trim();
    if(!nt){ toast('先写点什么'); return; }
    addLogNote(ui.calDay, nt); render(); toast('记下了'); return;
  }
  if(act==='log-note-del'){ removeLogNote(ui.calDay, v); render(); return; }
  if(act==='factor-reset'){
    state.profile.factor = suggestFactor();
    var sl = document.getElementById('f-factor'); if(sl) sl.value = state.profile.factor;
    var fv2 = document.getElementById('factorVal'); if(fv2){ fv2.textContent = fmt(state.profile.factor); fv2.classList.remove('val-pulse'); void fv2.offsetWidth; fv2.classList.add('val-pulse'); }
    paintFactorSlider();
    save(); toast('已按体型重算为 '+fmt(state.profile.factor)); return;
  }

  if(act==='list-mode'){ ui.listMode = v; render(); return; }
  if(act==='list-toggle-group'){
    var hit = state.checklist.filter(function(x){ return itemKey(x)===v; });
    var allDone = hit.length>0 && hit.every(function(x){ return x.done; });
    hit.forEach(function(x){ x.done = !allDone; });
    save(); render(); return;
  }
  if(act==='list-del-group'){
    removeRowAnimated(v, function(){
      state.checklist = state.checklist.filter(function(x){ return itemKey(x)!==v; });
      save(); render(); toast('已移除这一样');
    }, true);
    return;
  }
  if(act==='list-add'){
    var inp = document.getElementById('newItem');
    var nv = (inp&&inp.value||'').trim();
    if(!nv){ toast('先写点什么'); return; }
    var newId = uid();
    state.checklist.push({id:newId,name:nv,q:null,u:'',t:guessSeasoning(nv)?'se':'main',recipeId:'manual',recipeTitle:'手动添加',done:false});
    save(); render(); flashListRow(newId, nv); toast('已加进清单'); return;
  }
  if(act==='list-toggle'){
    for(var a=0;a<state.checklist.length;a++) if(state.checklist[a].id===id){ state.checklist[a].done=!state.checklist[a].done; break; }
    save(); render(); return;
  }
  if(act==='list-del'){
    removeRowAnimated(id, function(){
      state.checklist = state.checklist.filter(function(x){return x.id!==id;});
      save(); render();
    });
    return;
  }
  if(act==='clear-done'){
    state.checklist = state.checklist.filter(function(x){return !x.done;});
    save(); render(); toast('已清掉买好的'); return;
  }
  if(act==='clear-all'){
    if(confirm('清空整个购物清单？')){ state.checklist=[]; save(); render(); toast('清单已清空'); }
    return;
  }
  /* ---- v30 我的页说明折叠 ---- */
  if(act==='me-note'){
    if(!ui.meNoteOpen) ui.meNoteOpen = {};
    ui.meNoteOpen[v] = !ui.meNoteOpen[v]; render(); return;
  }
  /* ---- v25 换肤 ---- */
  if(act==='theme-open'){ openSheet(themeSheetHTML()); return; }
  if(act==='theme-apply'){
    var t = themeById(v);
    if(!t){ return; }
    theme.id = v; saveTheme(); applyTheme();
    openSheet(themeSheetHTML()); render();
    toast('已换成「'+t.name+'」'); return;
  }
  /* ---- v14 云同步 / 只读分享 ---- */
  if(act==='cloud-setup'){ openSheet(cloudSetupHTML()); return; }
  if(act==='cloud-connect'){ cloudConnect(); return; }
  if(act==='cloud-disconnect'){ cloudDisconnect(); return; }
  if(act==='cloud-copy-id'){ copyText(cloud.gistId); return; }
  if(act==='cloud-copy-link'){
    var sl = document.getElementById('shareLink');
    if(sl) copyText(sl.value);
    return;
  }
  if(act==='cloud-toggle-auto'){
    if(!cloudReady()){ toast('先连接 GitHub 云同步'); return; }
    cloud.auto = !cloud.auto; saveCloud(); render();
    toast(cloud.auto ? '自动同步已开启' : '自动同步已关闭');
    if(cloud.auto) cloudSync('auto', true);
    return;
  }
  if(act==='cloud-up'){ cloudSync('up'); return; }
  if(act==='cloud-down'){ cloudSync('down'); return; }
  if(act==='cloud-sync'){ cloudSync('auto'); return; }
  if(act==='cloud-conflict-cancel'){ cloudResolve('cancel'); return; }
  if(act==='cloud-resolve'){ cloudResolve(v); return; }
  if(act==='cloud-share'){
    if(!cloudReady()){ toast('先连接 GitHub 云同步'); return; }
    openSheet(cloudShareHTML()); return;
  }
  if(act==='share-back'){ shareLeave(); return; }
  if(act==='share-copy'){
    if(!ui.share || !ui.share.data) return;
    if(!confirm('把这份内容存成你自己的副本？\n\n会覆盖这台设备现有的食谱和餐厅，之后就是你自己的独立数据，不会连到对方的云。')) return;
    applySnapshot(ui.share.data); markDirty(); shareLeave();
    toast('已存成你的副本，之后各存各的');
    return;
  }
  if(act==='export'){ exportData(); return; }
  if(act==='import'){ document.getElementById('importFile').click(); return; }
  if(act==='restore'){
    var have = {}; state.recipes.forEach(function(r2){ have[r2.title]=1; });
    var n=0;
    SAMPLES.forEach(function(s,i){ if(!have[s.title]){ var c=clone(s); c.id='sample-'+i+'-'+uid(); c.createdAt=Date.now(); state.recipes.push(c); n++; } });
    save(); render(); toast(n?('补回了 '+n+' 道示例食谱'):'示例食谱都在'); return;
  }
  if(act==='wipe'){
    if(confirm('会删除全部食谱、清单和饮食记录，且无法恢复。建议先导出备份。确定清空吗？')){
      state = {recipes:[],checklist:[],log:{},profile:state.profile}; save(); render(); toast('已清空');
    }
    return;
  }
});

document.addEventListener('input', function(e){
  if(!e.target) return;
  if(e.target.id==='search'){ ui.q = e.target.value; updateRecipeList(); }
  else if(e.target.id==='placeSearch'){ ui.placeQ = e.target.value; updatePlaceList(); }
  else if(e.target.id==='pickerSearch'){
    var box = document.getElementById('pickerList');
    if(box) box.innerHTML = pickerListHTML(e.target.value);
  }
  else if(e.target.id==='f-factor'){
    state.profile.factor = Number(e.target.value);
    var lab = document.getElementById('factorVal');
    if(lab) lab.textContent = fmt(state.profile.factor);
    paintFactorSlider();
    save();
  }
  else if(e.target.classList && e.target.classList.contains('n')){
    var arow = e.target.closest('.ing-row');
    if(arow && arow.getAttribute('data-auto')==='1'){
      setRowKind(arow, guessSeasoning(e.target.value) ? 'se' : 'main');
    }
  }
});
document.addEventListener('change', function(e){
  if(!e.target) return;
  if(e.target.hasAttribute && e.target.hasAttribute('data-bact')){
    var bk=e.target.getAttribute('data-bact');
    if(bk==='all') batchAll(e.target.checked);
    else { batchSetPicked(); batchUpdateCount(); }
  }
  else if(e.target.id==='f-food1') fillFood2();
  else if(e.target.hasAttribute && e.target.hasAttribute('data-cact')){ catRename(e.target); }
  else if(e.target.hasAttribute && e.target.hasAttribute('data-pcfg-i')){ pcfgRename(e.target); }
  else if(e.target.id==='placeSortSel'){ ui.placeSort = e.target.value || 'score'; render(); }
  else if(e.target.id==='cf-show'){
    var ct = document.getElementById('cf-token');
    if(ct) ct.type = e.target.checked ? 'text' : 'password';
  }
  else if(e.target.id==='p-height' || e.target.id==='p-weight'){
    state.profile[e.target.id==='p-height'?'height':'weight'] = Number(e.target.value)|| (e.target.id==='p-height'?163:45);
    save(); toast('体型数据已保存，可点「按体型重算」');
  }
});
document.addEventListener('keydown', function(e){
  if(e.key==='Enter' && e.target && (e.target.id==='newItem' || e.target.id==='logNote')){
    e.preventDefault();
    var act = e.target.id==='newItem' ? 'list-add' : 'log-note-add';
    var btn = document.querySelector('[data-act="'+act+'"]');
    if(btn) btn.click();
  }
});
document.getElementById('importFile').addEventListener('change', function(e){
  var f = e.target.files && e.target.files[0];
  if(f) importData(f);
  e.target.value = '';
});
document.getElementById('imageFile').addEventListener('change', function(e){
  var files = Array.prototype.slice.call(e.target.files||[]);
  e.target.value = '';
  if(!files.length || !ui.imp) return;
  syncImp();
  var left = 6 - ui.imp.images.length;
  if(left<=0){ toast('每道菜最多 6 张图'); return; }
  var pending = files.slice(0,left), n = 0;
  pending.forEach(function(f){
    compressImage(f, function(data){
      if(data && ui.imp) ui.imp.images.push({id:uid(), data:data});
      n++;
      if(n===pending.length){ openSheet(impSheetHTML()); toast('图片已加入'); }
    });
  });
});

boot();
})();
