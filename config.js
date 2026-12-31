// 《为你亮起的星轨》｜只编辑这一份文件。请保留英文引号、逗号和方括号。
// 文案换行用 \n。下面的六段经历均为虚构示例，请按自己的记忆替换。
window.STAR_CONFIG = {
  receiverName: "接收者名字", // 终点用星尘拼出的字，建议 2～8 字
  signature: "署名",       // 信末落款
  title: "为你亮起的星轨",     // 片名，也是浏览器标签标题
  openingText: "别急着跨年，先陪我把2026走完。",
  trainDirection: "left-to-right", // 从左向右。反向填 "right-to-left"
  locomotivePreset: 1, // 1 午夜蓝·蒸汽，2 翡翠·飞翼，3 酒红·王冠，4 霜白·月帆
  audioEnabled: false, // 放好 MP3 后改成 true。单站不配音，把对应 audio 填成 ""
  finalLetter: "有些小事，当时只觉得寻常。\n走到年末才发现，原来我一直记得。\n\n新的一年，愿你有时间做喜欢的事，\n也有人听你慢慢讲完。",

  // 固定六站。name 是站名，date 是展示日期，不影响本地跨年时刻。
  // event 是当天的大事，doing 是我当时在做什么，mood 是心情，blessing 是祝福。
  // scene 任选 frost 雪山 / bloom 花桥 / tide 灯塔 / harvest 风车 / lantern 灯河 / midnight 钟楼。
  // carriage 是车厢上的纪念物。可用以下任一种格式，示例和模型尺寸见 README。
  // { type: "toon", shape: "cabin" } 可选 cabin、tree、boat、mill、lantern、clock
  // { type: "particles", shape: "heart", color: "#ffb493" } 可选 heart、star、moon、flower、文字
  // { type: "voxel", voxels: [[0,0,0,"#edac67"],[0,1,0,"#ffe0a8"]] } 每块为 x,y,z,颜色
  // { type: "gltf", path: "models/gift.glb", yaw: 0, fallback: "star" } 旋转角度为度数
  stations: [
    {
      name: "初雪来信", date: "2026.01.18",
      event: "你搬进了有朝南窗户的新家。",
      doing: "收到照片时，我正在等末班车。",
      mood: "看见窗台上那盏灯，忽然觉得很安心。",
      blessing: "愿每个晚归的夜里，都有一盏灯等你。",
      carriage: { type: "toon", shape: "cabin" },
      scene: "frost", audio: "audio/station1.mp3"
    },
    {
      name: "花开有时", date: "2026.04.06",
      event: "你养了两年的小树，第一次开了花。",
      doing: "我把那张照片放大，数了两遍花瓣。",
      mood: "原来等了很久的事，真的会有回音。",
      blessing: "愿你也照着自己的时节，慢慢开花。",
      carriage: { type: "toon", shape: "tree" },
      scene: "bloom", audio: "audio/station2.mp3"
    },
    {
      name: "潮汐邮局", date: "2026.07.12",
      event: "我们终于去了念叨很久的那片海。",
      doing: "你在岸边捡贝壳，我蹲在一旁录浪声。",
      mood: "那天很快乐，连鞋里进了沙也没在意。",
      blessing: "愿你忙起来的时候，也记得去吹吹风。",
      carriage: { type: "toon", shape: "boat" },
      scene: "tide", audio: "audio/station3.mp3"
    },
    {
      name: "风过麦田", date: "2026.09.25",
      event: "你收到了那封等了很久的录取信。",
      doing: "我刚洗完米，擦干手又读了一遍消息。",
      mood: "替你高兴，也替那些晚睡的日子松了口气。",
      blessing: "愿往后的努力，都有值得等的收获。",
      carriage: { type: "toon", shape: "mill" },
      scene: "harvest", audio: "audio/station4.mp3"
    },
    {
      name: "灯火归途", date: "2026.11.21",
      event: "我们隔了好几个月，又坐在一起吃饭。",
      doing: "你讲着路上的事，我往锅里添了两次水。",
      mood: "很久没这样不看时间了。",
      blessing: "愿我们再忙，也能常坐下来吃顿热饭。",
      carriage: { type: "toon", shape: "lantern" },
      scene: "lantern", audio: "audio/station5.mp3"
    },
    {
      name: "零点钟楼", date: "2027.01.01",
      event: "我们一起走到了新一年的门口。",
      doing: "我把这一年的六段记忆，装上了这趟车。",
      mood: "有点舍不得，又很期待明天。",
      blessing: "愿新的一年，你常常有理由笑。",
      carriage: { type: "toon", shape: "clock" },
      scene: "midnight", audio: "audio/station6.mp3"
    }
  ],

  // 其余界面短句也可以改。{name} 指下一站站名。
  words: {
    brand: "星轨特快", english: "STARLIGHT EXPRESS",
    first: "点亮第一站", next: "前往 · {name}", riding: "正在驶向 · {name}",
    mouse: "移动鼠标，铺就星轨", tap: "轻触亮星，前往下一站", click: "点击亮星或按", key: "空格", go: "出发",
    play: "重播语音", waiting: "距离 2027 年还有", ready: "一起迎接 2027", skip: "预演零点",
    welcome: "新年快乐", again: "再坐一程", ticket: "我的车票", route: "星轨纪念车票",
    full: "切换全屏", hide: "隐藏文字", show: "显示文字", close: "关闭", day: "天",
    preset: "切换车头", presetNames: ["午夜蓝", "翡翠", "酒红", "霜白"]
  }
};
