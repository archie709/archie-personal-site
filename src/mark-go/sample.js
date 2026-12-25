// Same response shape as the hackathon API, for the static portfolio.
const plans = {
  travel: ['港迪一日行动清单', '查看出行攻略', '确认入园预约和往返交通', '上午沿小镇大街走到城堡拍照', '下午按排队时间安排项目，傍晚回城堡看演出'],
  food: ['下班探店计划', '查看探店笔记', '查看收藏的水牛奶皇后糖水铺', '核对门店营业时间与等位情况', '试试视频里推荐的原味双皮奶'],
  life: ['周末甜品计划', '查看复刻教程', '对照材料清单，勾选家里已有的食材', '将果肉切丁，按包装说明调制奶冻', '倒入模具，冷藏至凝固'],
  growth: ['睡前五分钟复习', '查看谈薪技巧', '先确认职责、绩效口径和薪资构成', '准备一个合理的期望区间', '用一个项目案例说明自己能解决的问题'],
};

export function sampleResponse(key, context) {
  const [title, button_text, ...items] = plans[key];
  const result = { trigger: true, intent_key: key, action_plan: { title, button_text, items } };
  if (key !== 'travel') return result;
  const departure = context.location_status.trim().slice(0, 12) || '深圳';
  return {
    ...result,
    card_copy: '你码过的港迪攻略已打包完毕',
    travel_overview: {
      destination: '香港迪士尼乐园', destination_city: '香港', departure_city: departure,
      trip_type: '一日游', days: 1, style: '轻松打卡',
      subline: '把你收藏的城堡机位、穿搭和入园路线串成了一日行程，出发前一起看看？',
      route_stops: [
        { name: '美国小镇大街', highlight: '入园后沿街拍照' },
        { name: '奇妙梦想城堡', highlight: '上午拍城堡全景' },
        { name: '幻想世界', highlight: '按排队时间选择项目' },
      ],
      checklist: ['确认门票及入园预约', '核对往返车次', '保存城堡机位', '备好雨具和充电宝'],
    },
    travel_detail: {
      transport: { outbound_options: [{ path: [departure, '香港西九龙', '欣澳', '迪士尼'], pros: ['高铁转港铁'], tips: ['出发前核对当天班次'] }] },
      styling: {
        outfits: [{ name: '轻便游园装', items: ['浅色上衣', '运动鞋'] }],
        makeup: { theme: '清透日常妆', steps: ['轻薄底妆', '定妆'] },
        accessories: ['遮阳帽', '轻便背包', '雨具'],
      },
    },
  };
}
